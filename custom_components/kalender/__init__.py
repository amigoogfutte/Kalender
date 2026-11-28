"""Kalender: viser Home Assistants kalendere som en dagsliste i fuld skærm.

Appen henter selv aftalerne fra Home Assistants egen kalender-API (/api/calendars) med
brugerens eget login. Her gemmes kun hver brugers valg (hvilke kalendere der vises og
deres farver), så Scriptable-widgetten på hjemmeskærmen viser det samme som appen.
"""

from __future__ import annotations

import json
import logging
import os
import re
from datetime import date, datetime, timedelta
from pathlib import Path

from aiohttp import web

from homeassistant.components import frontend
from homeassistant.components.http import HomeAssistantView, StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .const import APP_URL, DOMAIN, PANEL_URL_PATH, STORAGE_DIR

_LOGGER = logging.getLogger(__name__)
WWW = Path(__file__).parent / "www"
_USER_RE = re.compile(r"^[A-Za-z0-9]{8,64}$")
_FARVE_RE = re.compile(r"^#[0-9A-Fa-f]{6}$")
_ENT_RE = re.compile(r"^calendar\.[a-z0-9_]{1,120}$")


def _rens(d: dict) -> dict:
    """Behold kun kendte felter med fornuftige værdier."""
    ud: dict = {}
    til = d.get("til")
    if isinstance(til, dict):
        ud["til"] = {k: bool(v) for k, v in til.items() if isinstance(k, str) and _ENT_RE.match(k)}
    farve = d.get("farve")
    if isinstance(farve, dict):
        ud["farve"] = {k: v for k, v in farve.items() if isinstance(k, str) and _ENT_RE.match(k) and isinstance(v, str) and _FARVE_RE.match(v)}
    if isinstance(d.get("dage"), int) and 1 <= d["dage"] <= 90:
        ud["dage"] = d["dage"]
    for k in ("tommeDage", "lys", "vaagen", "visKalNavn"):
        if isinstance(d.get(k), bool):
            ud[k] = d[k]
    if isinstance(d.get("opdateret"), (int, float)):
        ud["opdateret"] = int(d["opdateret"])
    return ud


class Store:
    """Én fil pr. Home Assistant-bruger: /config/kalender/<bruger-id>.json."""

    def __init__(self, root: str) -> None:
        self.root = Path(root)

    def ensure(self) -> None:
        self.root.mkdir(parents=True, exist_ok=True)

    def laes(self, uid: str) -> dict:
        if not _USER_RE.match(uid):
            return {}
        f = self.root / f"{uid}.json"
        try:
            d = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
        except (OSError, ValueError):
            d = {}
        return d if isinstance(d, dict) else {}

    def skriv(self, uid: str, d: dict) -> None:
        if not _USER_RE.match(uid):
            return
        f = self.root / f"{uid}.json"
        tmp = f.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, f)


# ---- Aftaler fra JCF Timer (timeregistrering) ----
TIMER_ID = "calendar.jcf_timer_aftaler"
TIMER_NAVN = "Aftaler (JCF Timer)"


def _minutter(t) -> int | None:
    m = re.match(r"^(\d{1,2}):(\d{2})", t or "") if isinstance(t, str) else None
    return int(m.group(1)) * 60 + int(m.group(2)) if m else None


def _timer_aftaler(rod: Path, uid: str, start: datetime, slut: datetime) -> list[dict]:
    """Læs (kun læse) brugerens aftaler fra JCF Timer – samme regler som Timers kalenderabonnement."""
    if not _USER_RE.match(uid):
        return []
    f = rod / f"{uid}.json"
    try:
        data = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
    except (OSError, ValueError):
        return []
    if not isinstance(data, dict):
        return []
    tz = dt_util.get_default_time_zone()
    ud: list[dict] = []
    for r in data.values():
        if not isinstance(r, dict) or r.get("deleted") or r.get("kind") != "sag":
            continue
        a = r.get("aftale")
        if not isinstance(a, dict) or not a.get("dato"):
            continue
        try:
            dag = datetime.strptime(a["dato"], "%Y-%m-%d").replace(tzinfo=tz)
        except (ValueError, TypeError):
            continue
        t0 = _minutter(a.get("tid"))
        t0 = 7 * 60 if t0 is None else t0
        t1 = _minutter(a.get("slut"))
        varighed = t1 - t0 if t1 is not None and t1 > t0 else 60
        s0 = dag + timedelta(minutes=t0)
        s1 = s0 + timedelta(minutes=varighed)
        if s1 <= start or s0 >= slut:
            continue
        titel = ((str(r.get("bf")) + " ") if r.get("bf") else "") + "Sag " + str(r.get("nr", "")) + " – " + str(r.get("adresse", ""))
        besk = "\n".join(str(x) for x in (r.get("overskrift"), r.get("besk")) if x)
        ud.append({"summary": titel.strip(), "start": s0.isoformat(), "end": s1.isoformat(),
                   "location": str(r.get("adresse") or ""), "description": besk})
    return ud


class EkstraView(HomeAssistantView):
    """Kalendere der ikke er Home Assistant-kalendere – lige nu aftalerne fra JCF Timer."""

    url = "/api/kalender/ekstra"
    name = "api:kalender:ekstra"
    requires_auth = True

    def __init__(self, hass: HomeAssistant, timer_rod: Path) -> None:
        self.hass, self.timer_rod = hass, timer_rod

    async def get(self, request: web.Request) -> web.Response:
        if not self.timer_rod.is_dir():
            return self.json({"kalendere": [], "aftaler": {}})
        nu = dt_util.now()
        start = dt_util.parse_datetime(request.query.get("start", "")) or dt_util.start_of_local_day(nu)
        slut = dt_util.parse_datetime(request.query.get("end", "")) or start + timedelta(days=30)
        liste = await self.hass.async_add_executor_job(_timer_aftaler, self.timer_rod, request["hass_user"].id, start, slut)
        return self.json({"kalendere": [{"entity_id": TIMER_ID, "name": TIMER_NAVN}], "aftaler": {TIMER_ID: liste}})


class IndstillingerView(HomeAssistantView):
    """Brugerens valg af kalendere og farver."""

    url = "/api/kalender/indstillinger"
    name = "api:kalender:indstillinger"
    requires_auth = True

    def __init__(self, hass: HomeAssistant, store: Store) -> None:
        self.hass, self.store = hass, store

    async def get(self, request: web.Request) -> web.Response:
        uid = request["hass_user"].id
        return self.json(await self.hass.async_add_executor_job(self.store.laes, uid))

    async def post(self, request: web.Request) -> web.Response:
        uid = request["hass_user"].id
        if request.content_length and request.content_length > 256 * 1024:
            return self.json_message("For stor", 413)
        try:
            d = await request.json()
        except ValueError:
            return self.json_message("Ugyldig JSON", 400)
        if not isinstance(d, dict):
            return self.json_message("Ugyldig", 400)
        ny = _rens(d)
        await self.hass.async_add_executor_job(self.store.skriv, uid, ny)
        return self.json(ny)


def _tid(x) -> tuple[datetime, bool] | None:
    """Kalendertid (dato eller dato+tid) → (lokal datetime, hele dagen)."""
    if isinstance(x, datetime):
        return dt_util.as_local(x if x.tzinfo else x.replace(tzinfo=dt_util.get_default_time_zone())), False
    if isinstance(x, date):
        return datetime(x.year, x.month, x.day, tzinfo=dt_util.get_default_time_zone()), True
    if isinstance(x, str):
        if len(x) == 10:
            try:
                d = date.fromisoformat(x)
            except ValueError:
                return None
            return datetime(d.year, d.month, d.day, tzinfo=dt_util.get_default_time_zone()), True
        p = dt_util.parse_datetime(x)
        if p is None:
            return None
        return _tid(p)
    return None


class WidgetView(HomeAssistantView):
    """Aftaler samlet til widgetten, efter brugerens valg (virker også med langtids-token)."""

    url = "/api/kalender/widget"
    name = "api:kalender:widget"
    requires_auth = True

    def __init__(self, hass: HomeAssistant, store: Store) -> None:
        self.hass, self.store = hass, store

    async def get(self, request: web.Request) -> web.Response:
        uid = request["hass_user"].id
        ind = await self.hass.async_add_executor_job(self.store.laes, uid)
        try:
            dage = max(1, min(60, int(request.query.get("dage", ind.get("dage", 14)))))
        except ValueError:
            dage = 14
        til = ind.get("til", {})
        farver = ind.get("farve", {})
        alle = sorted(self.hass.states.async_entity_ids("calendar"))
        valgte = [e for e in alle if til.get(e, True)]
        timer_rod = Path(self.hass.config.path("timeregistrering"))
        nu = dt_util.now()
        start = dt_util.start_of_local_day(nu)
        slut = start + timedelta(days=dage)
        aftaler: dict[str, dict] = {}
        fejl: list[str] = []
        ekstra: dict[str, list] = {}
        if til.get(TIMER_ID, True) and timer_rod.is_dir():
            ekstra[TIMER_ID] = await self.hass.async_add_executor_job(_timer_aftaler, timer_rod, uid, start, slut)
        for ent in valgte + list(ekstra):
            if ent in ekstra:
                svar = {ent: {"events": ekstra[ent]}}
                navn = TIMER_NAVN
            else:
                try:
                    svar = await self.hass.services.async_call(
                        "calendar", "get_events",
                        {"entity_id": ent, "start_date_time": start, "end_date_time": slut},
                        blocking=True, return_response=True,
                    )
                except Exception:  # noqa: BLE001 – en kalender der ikke svarer må ikke vælte resten
                    fejl.append(ent)
                    continue
                st = self.hass.states.get(ent)
                navn = (st.attributes.get("friendly_name") if st else None) or ent
            for a in (svar or {}).get(ent, {}).get("events", []):
                s = _tid(a.get("start"))
                e = _tid(a.get("end"))
                if not s:
                    continue
                titel = (a.get("summary") or "(uden titel)").strip()
                noegle = f"{titel.lower()}|{s[0].isoformat()}|{e[0].isoformat() if e else ''}"
                cur = aftaler.get(noegle)
                farve = farver.get(ent, "#5DA9F6")
                if cur:
                    if farve not in cur["farver"]:
                        cur["farver"].append(farve)
                    if navn not in cur["kalendere"]:
                        cur["kalendere"].append(navn)
                    continue
                aftaler[noegle] = {
                    "titel": titel,
                    "start": s[0].isoformat(),
                    "slut": e[0].isoformat() if e else None,
                    "heldag": s[1],
                    "sted": (a.get("location") or "").split("\n")[0],
                    "farver": [farve],
                    "kalendere": [navn],
                }
        liste = sorted(aftaler.values(), key=lambda a: (a["start"][:10], not a["heldag"], a["start"], a["titel"]))
        return self.json({"nu": nu.isoformat(), "dage": dage, "aftaler": liste, "fejl": fejl, "lys": bool(ind.get("lys"))})


class AppRedirectView(HomeAssistantView):
    """Kort adresse: /kalender-start → appen."""

    url = "/kalender-start"
    name = "kalender:start"
    requires_auth = False

    async def get(self, request: web.Request) -> web.Response:
        raise web.HTTPFound(f"{APP_URL}/index.html")


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Sæt integrationen op."""
    store = Store(hass.config.path(STORAGE_DIR))
    await hass.async_add_executor_job(store.ensure)

    data = hass.data.setdefault(DOMAIN, {})
    if not data.get("http_registered"):
        # HTTP-ruter kan ikke fjernes igen, så de registreres kun én gang pr. opstart.
        await hass.http.async_register_static_paths([StaticPathConfig(APP_URL, str(WWW), False)])
        timer_rod = Path(hass.config.path("timeregistrering"))
        for view in (IndstillingerView(hass, store), WidgetView(hass, store), EkstraView(hass, timer_rod), AppRedirectView()):
            hass.http.register_view(view)
        data["http_registered"] = True

    frontend.async_register_built_in_panel(
        hass,
        component_name="iframe",
        sidebar_title="Kalender",
        sidebar_icon="mdi:calendar-month-outline",
        frontend_url_path=PANEL_URL_PATH,
        config={"url": f"{APP_URL}/index.html"},
        require_admin=False,
        update=True,
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Fjern sidepanelet."""
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    return True
