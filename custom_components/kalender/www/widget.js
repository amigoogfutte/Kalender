// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: calendar-alt;

// Kalender – widget til hjemmeskærmen (fra Kalender-appen i Home Assistant).
// Viser de kalendere og farver, du har valgt i appens ⚙️.
// Tryk på widgetten åbner hele kalenderen. Scriptables ✕ sender dig til hjemmeskærmen via genvejen "Til hjemmeskærm".
// Baggrunden følger højtider, fødselsdage og årstider. Home Assistant vælger billedet, så nye billeder kommer af sig selv.
// Parameter på widgetten: tom = side 1 (med dato), 2 = fortsætter listen (til at fylde hele siden).

const STANDARD_URL = "__HA_URL__";
const SCRIPT_V = 2; // skal følge WIDGET_VERSION i const.py. Home Assistant siger til, når der er en nyere.
const N_TOKEN = "kalender_ha_token";
const N_URL = "kalender_ha_url";
const GENVEJ = "Til hjemmeskærm"; // Genvej i Genveje-appen med handlingen "Gå til hjemmeskærm"
const DAGE = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];
const MDR = ["jan.", "feb.", "mar.", "apr.", "maj", "jun.", "jul.", "aug.", "sep.", "okt.", "nov.", "dec."];
const MDR_LANG = ["januar", "februar", "marts", "april", "maj", "juni", "juli", "august", "september", "oktober", "november", "december"];

function stort(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function hhmm(d) { return String(d.getHours()).padStart(2, "0") + "." + String(d.getMinutes()).padStart(2, "0"); }
function startAfDag(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function plusDage(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function ugenr(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const n = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - n);
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y) / 86400000 + 1) / 7);
}

async function opsaet(tvungen) {
  let url = Keychain.contains(N_URL) ? Keychain.get(N_URL) : (STANDARD_URL.startsWith("http") ? STANDARD_URL : "");
  let token = Keychain.contains(N_TOKEN) ? Keychain.get(N_TOKEN) : "";
  if (url && token && !tvungen) return { url, token, ny: false };
  if (config.runsInWidget) return null;
  const a = new Alert();
  a.title = "Kalender";
  a.message = "Sæt dit langtidsadgangstoken fra Home Assistant ind (dit navn → Sikkerhed → Langtidsadgangstokens).";
  a.addTextField("https://din-home-assistant", url);
  a.addSecureTextField("Token", token);
  a.addAction("Gem");
  a.addCancelAction("Annuller");
  if (await a.present() === -1) return null;
  url = a.textFieldValue(0).trim().replace(/\/+$/, "");
  token = a.textFieldValue(1).trim();
  if (!url || !token) return null;
  Keychain.set(N_URL, url);
  Keychain.set(N_TOKEN, token);
  return { url, token, ny: true };
}

const fm = FileManager.local();
const cacheFil = fm.joinPath(fm.cacheDirectory(), "kalender-widget.json");

async function hent(cfg) {
  const r = new Request(cfg.url + "/api/kalender/widget");
  r.headers = { Authorization: "Bearer " + cfg.token };
  r.timeoutInterval = 20;
  const j = await r.loadJSON();
  const kode = r.response && r.response.statusCode;
  if (kode === 401) throw new Error("Token virker ikke");
  if (kode !== 200) throw new Error("Fejl " + kode);
  j.hentet = Date.now();
  fm.writeString(cacheFil, JSON.stringify(j));
  return j;
}

function fraCache() {
  try { return fm.fileExists(cacheFil) ? JSON.parse(fm.readString(cacheFil)) : null; } catch (e) { return null; }
}

// Dagens baggrund. Billedet gemmes på telefonen, så det kun hentes, når temaet skifter.
async function hentBaggrund(cfg, data) {
  const b = data && data.baggrund;
  const fam = config.widgetFamily || "large";
  if (!cfg || !b || !b.navn || fam.startsWith("accessory")) return null;
  const form = fam === "medium" || (fam === "extraLarge" && Device.isPad()) ? "bred" : fam === "large" || fam === "small" ? "stor" : "xl";
  const billede = b.navn + "-" + form + "-" + (data.lys ? "lys" : "moerk") + ".jpg";
  const mappe = fm.cacheDirectory(), start = "kalender-bg-" + b.v + "-";
  const fil = fm.joinPath(mappe, start + billede);
  try {
    if (fm.fileExists(fil)) { const gemt = fm.readImage(fil); if (gemt) return gemt; }
    const r = new Request(cfg.url + b.adresse + billede + "?v=" + b.v);
    r.timeoutInterval = 15;
    const d = await r.load();
    if (!r.response || r.response.statusCode !== 200) return null;
    const img = Image.fromData(d);
    if (!img) return null;
    fm.write(fil, d);
    // Ryd op efter tidligere temaer.
    for (const f of fm.listContents(mappe)) if (f.startsWith("kalender-bg-") && !f.startsWith(start + b.navn + "-")) fm.remove(fm.joinPath(mappe, f));
    return img;
  } catch (e) { return null; } // uden billede bruges den almindelige baggrund
}

// Er der en nyere udgave af scriptet i Home Assistant, så gem den oven i denne. Den bruges fra næste opdatering.
async function opdaterScript(cfg, data) {
  try {
    if (!cfg || !data || !(data.script > SCRIPT_V)) return;
    const r = new Request(cfg.url + "/kalender-app/widget.js?v=" + Date.now());
    r.timeoutInterval = 15;
    // Læses som UTF-8, for ellers kan æ, ø og å blive ødelagt undervejs.
    const ny = (await r.load()).toRawString() || "";
    // Kun et helt script med det rigtige nummer og hele danske bogstaver må erstatte det gamle.
    if (!ny.includes('"søndag"') || !r.response || r.response.statusCode !== 200 || !ny.includes("const SCRIPT_V = " + data.script + ";") || !ny.trim().endsWith("await main();")) return;
    const sti = module.filename;
    let f = FileManager.local();
    try { if (f.isFileStoredIniCloud(sti)) f = FileManager.iCloud(); } catch (e) {}
    f.writeString(sti, ny.replace("__HA_URL__", cfg.url));
  } catch (e) {} // går det galt, bliver det gamle script bare ved med at køre
}

// Lav listen af linjer: dag-overskrifter og aftaler.
function linjer(data) {
  const nu = new Date(), idag = startAfDag(nu);
  const ud = [];
  const aft = (data.aftaler || []).map(a => ({
    ...a, s: new Date(a.start), e: a.slut ? new Date(a.slut) : null,
  }));
  for (let i = 0; i < (data.dage || 14); i++) {
    const d0 = plusDage(idag, i), d1 = plusDage(idag, i + 1);
    const dagens = aft.filter(a => {
      const slut = a.e || new Date(a.s.getTime() + (a.heldag ? 86400000 : 1));
      if (!(a.s < d1 && slut > d0)) return false;
      if (i === 0 && !a.heldag && slut <= nu) return false; // overståede i dag vises ikke
      return true;
    }).sort((a, b) => (b.heldag - a.heldag) || (a.s - b.s));
    if (!dagens.length && i > 0) continue;
    const titel = i === 0 ? "I dag" : i === 1 ? "I morgen" : stort(DAGE[d0.getDay()]) + " " + d0.getDate() + ". " + MDR[d0.getMonth()];
    ud.push({ type: "dag", tekst: titel });
    if (!dagens.length) ud.push({ type: "tom", tekst: "Ingen flere aftaler" });
    for (const a of dagens) {
      let tid;
      if (a.heldag) tid = "Hele dagen";
      else tid = a.s < d0 ? "←" : hhmm(a.s);
      const igang = !a.heldag && a.s <= nu && (a.e || a.s) > nu;
      ud.push({ type: "aft", tid, titel: a.titel, farver: a.farver || ["#5DA9F6"], heldag: a.heldag, igang });
    }
  }
  return ud;
}

function farver(lys, billede) {
  // Oven på et billede er teksten tydeligere og får en svag skygge.
  if (billede) return lys
    ? { bg1: "#FFFFFF", bg2: "#EEF2F7", ink: "#0E1824", muted: "#2C3745", accent: "#0B4F94", nu: "#7A4500", skygge: "#FFFFFF" }
    : { bg1: "#13233A", bg2: "#0B1626", ink: "#FFFFFF", muted: "#E3EAF3", accent: "#A5D6FF", nu: "#FFD27A", skygge: "#000000" };
  return lys
    ? { bg1: "#FFFFFF", bg2: "#EEF2F7", ink: "#14202E", muted: "#5B6878", accent: "#1F6FC2", nu: "#A86300" }
    : { bg1: "#13233A", bg2: "#0B1626", ink: "#F2F5F9", muted: "#9FB0C4", accent: "#5DA9F6", nu: "#F2B84B" };
}

function byg(data, fejl, billede) {
  const side = Math.max(1, parseInt(args.widgetParameter, 10) || 1);
  const fam = config.widgetFamily || "large";
  const c = farver(data && data.lys, billede);
  const w = new ListWidget();
  const skyg = t => { if (c.skygge) { t.shadowColor = new Color(c.skygge, 0.75); t.shadowRadius = 2; t.shadowOffset = new Point(0, 0.5); } };
  // Kun én af dem: Scriptable tegner farveforløbet oven på billedet, hvis begge er sat.
  if (billede) w.backgroundImage = billede;
  else {
    const g = new LinearGradient();
    g.colors = [new Color(c.bg1), new Color(c.bg2)];
    g.locations = [0, 1];
    w.backgroundGradient = g;
  }
  w.setPadding(14, 16, 10, 16);
  w.url = "scriptable:///run/" + encodeURIComponent(Script.name());
  w.refreshAfterDate = new Date(Date.now() + 15 * 60000);

  const nu = new Date();
  // Antal linjer der kan være: side 1 har dato øverst.
  // De høje widgets (fx den der fylder en hel side) har plads til langt flere linjer end en almindelig stor.
  const pr = { small: [5, 8], medium: [4, 7], large: [12, 16] }[fam] || [25, 28];
  if (side === 1) {
    const top = w.addStack();
    top.centerAlignContent();
    const t = top.addText(stort(DAGE[nu.getDay()]) + " " + nu.getDate() + ". " + MDR_LANG[nu.getMonth()]);
    t.font = Font.boldSystemFont(fam === "small" ? 14 : 18);
    t.textColor = new Color(c.ink);
    t.lineLimit = 1;
    skyg(t);
    top.addSpacer();
    if (fam !== "small") {
      const u = top.addText("Uge " + ugenr(nu));
      u.font = Font.mediumSystemFont(13);
      u.textColor = new Color(c.muted);
      skyg(u);
    }
    w.addSpacer(6);
  }

  if (!data) {
    const t = w.addText(fejl || "Ingen data endnu – tryk for at åbne");
    t.font = Font.systemFont(13);
    t.textColor = new Color(c.muted);
    skyg(t);
    w.addSpacer();
    return w;
  }

  const alle = linjer(data);
  let fra = side === 1 ? 0 : pr[0] + (side - 2) * pr[1];
  let antal = side === 1 ? pr[0] : pr[1];
  let vis = alle.slice(fra, fra + antal);
  // Fortsætter siden midt i en dag, så gentag dagens overskrift.
  if (side > 1 && vis.length && vis[0].type !== "dag") {
    for (let i = fra - 1; i >= 0; i--) if (alle[i].type === "dag") { vis = [{ ...alle[i], forts: i < fra - 1 }, ...alle.slice(fra, fra + antal - 1)]; break; }
  }
  // Slut ikke med en dag-overskrift uden aftaler under.
  if (vis.length && vis[vis.length - 1].type === "dag") vis.pop();

  if (!vis.length) {
    const t = w.addText(side === 1 ? "Ingen aftaler de næste " + data.dage + " dage" : "");
    t.font = Font.systemFont(13);
    t.textColor = new Color(c.muted);
    skyg(t);
  }
  let første = true;
  for (const l of vis) {
    if (l.type === "dag") {
      if (!første) w.addSpacer(5);
      const t = w.addText(l.tekst.toUpperCase() + (l.forts ? " (FORTS.)" : ""));
      t.font = Font.semiboldSystemFont(11);
      t.textColor = new Color(l.tekst === "I dag" ? c.accent : c.muted);
      skyg(t);
      w.addSpacer(2);
    } else if (l.type === "tom") {
      const t = w.addText(l.tekst);
      t.font = Font.systemFont(13);
      t.textColor = new Color(c.muted);
      skyg(t);
    } else {
      const r = w.addStack();
      r.centerAlignContent();
      r.spacing = 6;
      const bar = r.addStack();
      bar.layoutVertically();
      bar.size = new Size(4, 15);
      bar.cornerRadius = 2;
      for (const f of l.farver.slice(0, 3)) {
        const del = bar.addStack();
        del.size = new Size(4, 15 / Math.min(3, l.farver.length));
        del.backgroundColor = new Color(f);
      }
      const ts = r.addStack();
      ts.size = new Size(fam === "small" ? 34 : 74, 0);
      const tid = ts.addText(l.heldag && fam === "small" ? "Hel" : l.tid);
      tid.font = l.heldag ? Font.mediumSystemFont(11) : Font.semiboldMonospacedSystemFont(12);
      tid.textColor = new Color(l.igang ? c.nu : (l.heldag ? c.muted : c.ink));
      tid.lineLimit = 1;
      skyg(tid);
      ts.addSpacer();
      const ti = r.addText(l.titel);
      ti.font = Font.mediumSystemFont(13);
      ti.textColor = new Color(c.ink);
      ti.lineLimit = 1;
      skyg(ti);
      r.addSpacer();
    }
    første = false;
    w.addSpacer(3);
  }
  w.addSpacer();
  const bund = w.addStack();
  bund.addSpacer();
  const fejlTekst = fejl ? "⚠︎ " + fejl + " · " : "";
  const b = bund.addText(fejlTekst + "kl. " + hhmm(new Date(data.hentet || Date.now())) + " · " + fam);
  b.font = Font.systemFont(9);
  b.textColor = new Color(c.muted);
  skyg(b);
  return w;
}

async function main() {
  const q = args.queryParameters || {};
  if (q.luk) { Script.complete(); return; } // ✕ i kalenderen: lukker den åbne kalender

  const cfg = await opsaet(!!q.opsaet);

  if (config.runsInWidget || !config.runsInApp) {
    let data = null, fejl = null;
    if (cfg) {
      try { data = await hent(cfg); } catch (e) { fejl = e.message === "Token virker ikke" ? e.message : "Ingen forbindelse"; data = fraCache(); }
    } else fejl = "Tryk for at sætte op";
    Script.setWidget(byg(data, fejl, await hentBaggrund(cfg, data)));
    if (!fejl) await opdaterScript(cfg, data);
    Script.complete();
    return;
  }

  if (!cfg) { Script.complete(); return; }

  if (cfg.ny) {
    // Første gang: tjek tokenet og vis hvordan widgetten ser ud.
    try {
      const data = await hent(cfg);
      await byg(data, null, await hentBaggrund(cfg, data)).presentLarge();
    } catch (e) {
      const a = new Alert();
      a.title = "Det virkede ikke";
      a.message = e.message + ". Tjek adressen og tokenet og tryk ▶︎ igen.";
      a.addAction("OK");
      await a.present();
      Keychain.remove(N_TOKEN);
    }
    Script.complete();
    return;
  }

  // Tryk på widgetten: vis hele kalenderen i fuld skærm.
  const wv = new WebView();
  wv.shouldAllowRequest = req => {
    if ((req.url || "").startsWith("https://luk.kalender.invalid")) {
      // Scriptable kan ikke lukke sig selv – genvejen sender iPhonen til hjemmeskærmen.
      Safari.open("shortcuts://run-shortcut?name=" + encodeURIComponent(GENVEJ));
      return false;
    }
    return true;
  };
  // v= gør adressen ny hver gang, så telefonen aldrig viser en gammel, gemt udgave af appen.
  await wv.loadURL(cfg.url + "/kalender-app/index.html?indlejret=1&v=" + Date.now() + "#token=" + encodeURIComponent(cfg.token));
  await wv.present(true);
  // Scriptables eget ✕ er trykket: gå til hjemmeskærmen via genvejen.
  Safari.open("shortcuts://run-shortcut?name=" + encodeURIComponent(GENVEJ));
  Script.complete();
}

await main();
