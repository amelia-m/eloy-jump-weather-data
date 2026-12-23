// Built by dirt-dive's scripts/collectorBundle.ts for Skydive Arizona. Do not edit here: rebuild there.

// <define:__DZ_CONFIG__>
var define_DZ_CONFIG_default = { schema: 1, site: { name: "Skydive Arizona", shortName: "SDAZ", town: "Eloy, AZ", timeZone: "America/Phoenix", referencePoint: { lat: 32.80482, lon: -111.57939, elevation: { ft: 1508, source: "USGS Elevation Point Query Service (epqs.nationalmap.gov), from 1 m data acquired 2021-11-06", date: "2026-12-01" }, source: "this page's maintainer: the middle of the three landing areas, a point for reading data and not a landing area", date: "2026-11-30" }, landingAreas: [{ name: "North Landing Area", lat: 32.80612, lon: -111.58155, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under NORTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "South Landing Area", lat: 32.80328, lon: -111.58002, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under SOUTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "Tunnel Landing Area", lat: 32.80505, lon: -111.57661, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters this under TUNNEL in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }] }, stations: { reporting: { id: "KP08", name: "Coolidge Municipal Airport", lat: 32.936, lon: -111.4265, elevationFt: 1553, feeds: [{ feed: "iem", id: "P08", network: "AZ_ASOS" }, { feed: "nws", id: "KP08", source: "api.weather.gov, asked for the station by name", date: "2026-12-02" }], reportInterval: { minutes: 20, source: "IEM's routine reports over the two days to 2026-12-02: 144, at :00, :20 and :40 of every hour", date: "2026-12-02" }, source: "IEM's AZ_ASOS network list for the position and the elevation; api.weather.gov for the name", date: "2026-12-02" }, nearby: { iemNetwork: "AZ_ASOS", stations: [{ id: "KP08", iemId: "P08", name: "Coolidge" }, { id: "KCGZ", iemId: "CGZ", name: "Casa Grande" }], source: "IEM's AZ_ASOS network list", date: "2026-12-02" }, taf: { stations: [{ id: "KIWA", name: "Phoenix-Mesa Gateway Airport", lat: 33.3078, lon: -111.6555, nwsProductLocation: "IWA" }, { id: "KPHX", name: "Phoenix Sky Harbor International Airport", lat: 33.4343, lon: -112.0116, nwsProductLocation: "PHX" }, { id: "KSDL", name: "Scottsdale Airport", lat: 33.6229, lon: -111.9105, nwsProductLocation: "SDL" }], source: "The nearest three stations with a TAF issued by the NWS; positions from IEM's AZ_ASOS network list, names from api.weather.gov", date: "2026-12-02" }, radar: { id: "KIWA", name: "Phoenix", lat: 33.28916, lon: -111.66999, source: "api.weather.gov: the radar it names for the reference point, and that radar's own entry for the name and position", date: "2026-12-02" }, sounding: { id: "KTUS", name: "Tucson", lat: 32.12, lon: -110.9, launchHoursUtc: [0, 18], igra: { id: "USM00072274", lastSounding: "2026-01-26T00:00Z", source: "NOAA NCEI's IGRA 2 station list for the identifier; its year-to-date file for Tucson for the last sounding (51 in January 2026, none after)", date: "2026-12-16" }, compare: { igraId: "USM00072376", name: "Flagstaff", lat: 35.23, lon: -111.8216, elevationFt: 7149, source: "NOAA NCEI's IGRA 2 station list (igra2-station-list.txt) for the identifier, the position, and the elevation, 2,179.0 m; the year-to-date file for its launches, about 60 a month at 00Z and 18Z, some 12Z, through 2026-12-13", date: "2026-12-18" }, source: "IEM's RAOB network list for the identifier and position; the launch hours from IEM's archive, which holds 00Z soundings throughout and 18Z from 2024", date: "2026-12-04" } }, jumping: { exitAltitudes: { highest: { ftAgl: 13e3, source: "Skydive Arizona's tandem skydiving page, which gives the figure as above ground level", date: "2026-12-02", url: "https://www.skydiveaz.com/tandem-skydiving/" } }, aircraft: [{ type: "Twin Otter", jumpRunAirspeed: { lowKt: 80, source: "DiverDriver, DHC-6 Twin Otter page", date: "2026-12-04", url: "https://diverdriver.com/dehavilland-twin-otter/" }, source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Skyvan", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "DC-3", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Beech-18", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Huey", source: "Skydive Arizona's Christmas Boogie event page", date: "2026-12-02", url: "https://www.skydiveaz.com/event/christmas-boogie/" }], source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, limits: { noneFound: { source: "a search of Skydive Arizona's website made for this page", date: "2026-12-01" } }, hazards: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/known-landing-hazards.pdf", documentDate: "2014-01-14", cases: [{ heading: "All wind conditions" }, { heading: "With light or calm winds, or direct cross wind in the North Landing Area" }, { heading: "With winds from the south or southwest in the North and South Landing Areas" }, { heading: "With winds from the north in the North Landing Area" }, { heading: "With winds from the northeast or east in the North and South Landing Areas" }], source: "Skydive Arizona: Known Landing Hazards", date: "2026-12-02" }, links: [{ label: "Facilities", url: "https://www.skydiveaz.com/facilities/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Lodging", url: "https://www.skydiveaz.com/lodging/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Local business partners", url: "https://www.skydiveaz.com/business-partners/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Swoop pond requirements card", url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/Swoop-Pond-Requirements.pdf", source: "this page's maintainer", date: "2026-12-04" }, { label: "Bent Prop Saloon", url: "https://www.skydiveaz.com/bent-prop-saloon/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Bent Prop Saloon menu", url: "https://www.skydiveaz.com/BentProp%20Main%20Menu%20PROOF.pdf", source: "this page's maintainer", date: "2026-11-30" }, { label: "Gear store", url: "https://www.skydiveaz.com/gear-store/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Live Manifest", url: "https://arizona.reservations.dizio.app/loadcall", show: "dashboard", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS tools", url: "https://axis.tools/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Online waiver", url: "https://app.cleverwaiver.com/render/templateByRefId/609001cb6af1a8f33f130036", source: "this page's maintainer", date: "2026-11-30" }, { label: "Upcoming events", url: "https://www.skydiveaz.com/events/", source: "this page's maintainer", date: "2026-11-30" }, { label: "SkyVenture Arizona (wind tunnel)", url: "https://skyventureaz.com/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: experienced flyers", url: "https://skyventureaz.com/experienced-flyers/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: coaching", url: "https://skyventureaz.com/coaching/", source: "this page's maintainer", date: "2026-12-04" }, { label: "AXIS Flight School", url: "https://www.axisflightschool.com/", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS Pathfinder badge criteria", url: "https://www.axisflightschool.com/documents/AXIS%20Pathfinder%20Badge%20Earning%20Criteria.pdf", source: "this page's maintainer", date: "2026-11-30" }], nearby: [{ label: "Rccm Foodtown IGA Market", url: "https://www.iga.com/find-a-store", lat: 32.749554, lon: -111.54872, road: { mi: 5.4, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "IGA's store list (iga.com/find-a-store), read 2026-12-04", date: "2026-12-04" }, { label: "Sun Life Health, Eloy: pharmacy", url: "https://www.sunlifehealth.org/location/eloy/", lat: 32.751034, lon: -111.552043, road: { mi: 5.2, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Sun Life Health's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Exceptional Community Hospital, Eloy", url: "https://ehc24.com/eloy/", lat: 32.7363575, lon: -111.5487491, road: { mi: 6.1, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Exceptional Community Hospital's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Banner Casa Grande Medical Center", url: "https://www.bannerhealth.com/locations/casa-grande/banner-casa-grande-medical-center", lat: 32.879641, lon: -111.710022, road: { mi: 14.6, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Banner Health's Casa Grande page, its address read there in a browser 2026-12-04", date: "2026-12-04" }], page: { title: "Eloy Jump Weather (unofficial)", heading: "Eloy Jump Weather (unofficial)", disclaimerNames: "Skydive Arizona", beta: "In beta: this page is new and still being built and checked. Expect changes, and gaps.", statement: "Unofficial: not run by, affiliated with or approved by Skydive Arizona. Their staff, briefings and posted rules always come first.", url: "https://amelia-m.github.io/eloy-jump-weather/", qrRows: ["111111100010110011011001001111111", "100000100100011101000010001000001", "101110101011110111100110101011101", "101110101001101010010001101011101", "101110101011010100100111101011101", "100000101000111110000100101000001", "111111101010101010101010101111111", "000000001111101100010111100000000", "101111100010111101000000101111100", "010111000100101010111001001101111", "110000101011000110100010110010110", "011000001000101110001110010011101", "101001101110100100101011010111001", "100011010101011110011011001001111", "010101101000010001101110011011110", "101111001011100010100110011001100", "110010110011000001101010110110001", "110110000000010011111101001101101", "111011111000001111001000000110110", "111000010011111011100100010111110", "010111111000100010011010110011011", "100100010001001101111001011001001", "101000110100100111001110100001110", "100011001001110100101110110011100", "100100101010011101010001111111010", "000000001000111000111100100010101", "111111100001110110101111101010100", "100000101101011010011111100011110", "101110101111110000101010111111001", "101110101011110111010001110010111", "101110101011100000100011001100100", "100000100000101010011100010010100", "111111101010101001000011100100010"], maintainer: "this page's maintainer" }, display: { tempScaleTopC: { c: 46, source: "this page's maintainer", date: "2026-12-09" }, speedBarFullKt: { kt: 50, source: "this page's maintainer", date: "2026-12-04" } }, extras: { pageCount: { endpoint: "https://amelia-m.goatcounter.com/count" } } };

// scripts/windErrorsData.ts
import { existsSync, mkdirSync, readFileSync as readFileSync2, writeFileSync } from "node:fs";
import { dirname, join as join2 } from "node:path";
import { gunzipSync as gunzipSync2 } from "node:zlib";

// src/domain/units.ts
function compass(deg) {
  return [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW"
  ][Math.round((deg % 360 + 360) % 360 / 22.5) % 16];
}

// src/domain/normalize.ts
function tempsFromRaw(raw) {
  let t = /\bT([01])(\d{3})(?:([01])(\d{3}))?\b/.exec(raw.split(" RMK ")[1] ?? "");
  if (t) {
    let val = (sign, digits) => (sign === "1" ? -1 : 1) * (Number(digits) / 10);
    return { tempC: val(t[1], t[2]), dewpointC: t[3] != null ? val(t[3], t[4]) : null };
  }
  let body = /\s(M?\d{2})\/(M?\d{2})?\s/.exec(` ${raw.split(" RMK ")[0]} `);
  if (body) {
    let val = (s) => s.startsWith("M") ? -Number(s.slice(1)) : Number(s);
    return { tempC: val(body[1]), dewpointC: body[2] ? val(body[2]) : null };
  }
  return null;
}
function parseValidTime(s) {
  let slash = s.indexOf("/");
  if (slash < 0) return null;
  let start = Date.parse(s.slice(0, slash));
  return Number.isNaN(start) ? null : { start, hours: Math.max(1, durationToHours(s.slice(slash + 1))) };
}
function durationToHours(d) {
  let m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?$/.exec(d);
  if (!m) return 1;
  let days = Number(m[1] ?? 0), hours = Number(m[2] ?? 0), mins = Number(m[3] ?? 0);
  return days * 24 + hours + (mins > 0 ? 1 : 0);
}
var OPEN_METEO_PRESSURE_LEVELS = [
  1e3,
  975,
  950,
  925,
  900,
  850,
  800,
  750,
  700,
  650,
  600,
  550,
  500
], OPEN_METEO_EXTRA_PRESSURE_LEVELS = [875, 825, 775, 725, 675, 625, 575], OPEN_METEO_ALL_PRESSURE_LEVELS = [
  ...OPEN_METEO_PRESSURE_LEVELS,
  ...OPEN_METEO_EXTRA_PRESSURE_LEVELS
].sort((a, b) => b - a);
var OPEN_METEO_RRFS_MODEL = "ncep_rrfs_conus";

// src/domain/geo.ts
var R_MI = 3958.7613, rad = (d) => d * Math.PI / 180;
function haversineMiles(aLat, aLon, bLat, bLon) {
  let dLat = rad(bLat - aLat), dLon = rad(bLon - aLon), s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R_MI * Math.asin(Math.min(1, Math.sqrt(s)));
}
function initialBearingDeg(aLat, aLon, bLat, bLon) {
  let p1 = rad(aLat), p2 = rad(bLat), dLon = rad(bLon - aLon), y = Math.sin(dLon) * Math.cos(p2), x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dLon);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

// src/domain/surfaceWindSources.ts
function metarWindGroup(raw) {
  let m = raw?.match(/(?:^|\s)((?:\d{3}|VRB)\d{2,3}(?:G\d{2,3})?KT)(?=\s|$)/);
  return m ? m[1] : null;
}
function windAtTime(series, ms, rule) {
  let best = null, bestGap = 1 / 0;
  for (let w of series) {
    let t = Date.parse(w.t);
    if (!Number.isFinite(t)) continue;
    if (rule.kind === "block") {
      if (ms >= t && ms < t + rule.stepMs) return w;
      continue;
    }
    let gap = Math.abs(t - ms);
    gap < bestGap && (best = w, bestGap = gap);
  }
  return rule.kind === "nearest" && bestGap <= rule.maxGapMs ? best : null;
}
var HOUR_MS = 36e5, STEP15_MS = 9e5;
var RULES = {
  nws: { kind: "block", stepMs: HOUR_MS },
  // Half an hour: every moment has an hour step that near, so a farther one
  // means the hour was not in the record.
  omHourly: { kind: "nearest", maxGapMs: HOUR_MS / 2 },
  om15: { kind: "nearest", maxGapMs: STEP15_MS / 2 },
  // Read as the default's hourly wind is, so the two differ by the model.
  rrfsHourly: { kind: "nearest", maxGapMs: HOUR_MS / 2 }
};
function seriesOf(r, src) {
  return src === "nws" ? r.nws?.hours ?? [] : src === "omHourly" ? r.om?.hourly ?? [] : src === "rrfsHourly" ? r.rrfs?.hourly ?? [] : r.om?.m15 ?? [];
}
var angular = (a, b) => ((a - b + 540) % 360 + 360) % 360 - 180;
function pairsVsMetar(records, source) {
  let hasForecast = (r) => source === "nws" ? r.nws != null : r.om != null, firstByReport = /* @__PURE__ */ new Map();
  for (let r of records)
    !r.metar || firstByReport.get(r.metar.obsAt) || firstByReport.set(r.metar.obsAt, hasForecast(r) || source === "omCurrent" ? r : null);
  let pairs = [];
  for (let [obsAt, first] of firstByReport) {
    if (!first) continue;
    let obs = first.metar?.wind;
    if (!obs) continue;
    let ms = Date.parse(obsAt), fc = null;
    if (source === "omCurrent")
      for (let r of records) {
        let c = r.om?.current;
        if (!c) continue;
        let start = Date.parse(c.t), len = (c.intervalS ?? 900) * 1e3;
        if (ms >= start && ms < start + len) {
          fc = c;
          break;
        }
      }
    else
      fc = windAtTime(seriesOf(first, source), ms, RULES[source]);
    fc && pairs.push({ obsAt, fc, obs });
  }
  return { reports: firstByReport.size, pairs };
}
function orderedRuns(input) {
  let seen = /* @__PURE__ */ new Set();
  return [...input].filter((r) => Number.isFinite(Date.parse(r.at))).sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).filter((r) => seen.has(r.at) ? !1 : (seen.add(r.at), !0));
}
function surfaceWindLineRecords(text) {
  let out2 = [];
  for (let raw of text.split(`
`)) {
    let i = raw.indexOf("@@parity ");
    if (!(i < 0))
      try {
        let obj = JSON.parse(raw.slice(i + 9));
        obj?.kind === "surfacewind" && typeof obj.at == "string" && out2.push({ record: obj, line: raw.slice(i).trimEnd() });
      } catch {
      }
  }
  return out2;
}
function parseSurfaceWindLines(text) {
  return surfaceWindLineRecords(text).map((x) => x.record);
}

// src/domain/paritySummary.ts
function median(xs) {
  if (xs.length === 0) return null;
  let s = [...xs].sort((a, b) => a - b), mid = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

// src/domain/cloudCoverSources.ts
var EIGHTHS = {
  CLR: [0, 0],
  FEW: [0, 2],
  SCT: [3, 4],
  BKN: [5, 7],
  OVC: [8, 8],
  VV: [8, 8]
}, CEILING_EIGHTHS = EIGHTHS.BKN[0], SCT_HI_PCT = EIGHTHS.SCT[1] * 12.5;
var REPORT_WINDOW_MIN = 10;
function reportNear(reports2, t) {
  let best = null;
  for (let r of reports2) {
    let d = Math.abs(r.t - t);
    d > REPORT_WINDOW_MIN * 6e4 || (best == null || d < Math.abs(best.t - t)) && (best = r);
  }
  return best;
}
var NWS_ISSUANCES = [
  { minLeadH: 0, label: "NWS, latest issuance" },
  { minLeadH: 6, label: "NWS, 6 h or more ahead" },
  { minLeadH: 24, label: "NWS, 24 h or more ahead" }
];

// src/domain/stationPairs.ts
var WINDOW_MS = REPORT_WINDOW_MIN * 6e4;

// src/domain/ceilingHeights.ts
var MS_H = 36e5;
function keptHours(snap, key) {
  let gp = snap.nwsGridpoint;
  if (!gp || "error" in gp || !gp.updateTime) return null;
  let prop = gp.properties[key];
  if (!prop) return null;
  let hours = [];
  for (let { validTime, value } of prop.values) {
    let span2 = parseValidTime(validTime);
    if (span2)
      for (let h = 0; h < span2.hours; h++)
        hours.push({ valid: new Date(span2.start + h * MS_H).toISOString().replace(/:00\.000Z$/, "Z"), value });
  }
  return { issued: gp.updateTime, uom: prop.uom, hours };
}
var END_REACH_H = 6;
function byValidHour(forecasts) {
  let issuedAt = new Map(forecasts.map((r) => [r, Date.parse(r.issued)])), byHour = /* @__PURE__ */ new Map(), lastIssued = -1 / 0;
  for (let r of forecasts) {
    lastIssued = Math.max(lastIssued, issuedAt.get(r));
    let t = Date.parse(r.valid), list = byHour.get(t);
    list ? list.push(r) : byHour.set(t, [r]);
  }
  for (let rs of byHour.values()) rs.sort((a, b) => issuedAt.get(b) - issuedAt.get(a));
  return { byHour, lastIssued };
}
var pastReach = (t, minLeadH, lastIssued, endReachH) => t - minLeadH * MS_H > lastIssued + endReachH * MS_H;

// src/domain/taf.ts
var WIND = /^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?(KT|MPS)$/;
var VIS_SM = /^(M|P)?(\d{1,2})(?:\/(\d{1,2}))?SM$/;
var KT_PER_MPS = 1.943844;
function windOf(token) {
  let m = WIND.exec(token);
  if (!m) return null;
  let toKt = (n) => m[4] === "MPS" ? Math.round(Number(n) * KT_PER_MPS) : Number(n), variable = m[1] === "VRB", speedKt = toKt(m[2]);
  return {
    directionDeg: variable || speedKt === 0 ? null : Number(m[1]),
    variable,
    speedKt,
    gustKt: m[3] != null ? toKt(m[3]) : null
  };
}
function visibilityOf(token, next) {
  let vis = VIS_SM.exec(token);
  if (vis) {
    let whole = Number(vis[2]);
    return { sm: vis[3] != null ? whole / Number(vis[3]) : whole, plus: vis[1] === "P", tokens: 1 };
  }
  let frac = next != null && /^\d$/.test(token) ? /^(\d)\/(\d)SM$/.exec(next) : null;
  return frac ? { sm: Number(token) + Number(frac[1]) / Number(frac[2]), plus: !1, tokens: 2 } : null;
}

// src/domain/chances.ts
var CHANCE_BINS = [
  { lo: 0, hi: 0 },
  { lo: 1, hi: 9 },
  ...Array.from({ length: 9 }, (_, i) => ({ lo: (i + 1) * 10, hi: i === 8 ? 100 : (i + 1) * 10 + 9 }))
];

// src/domain/keptForecasts.ts
var MS_H2 = 36e5, KMH_PER_KT = 1.852, M_PER_SM2 = 1609.344, INSTANT_ELEMENTS = ["windSpeed", "windGust", "windDirection", "temperature", "visibility"], TO_UNIT = {
  windSpeed: { uom: "wmoUnit:km_h-1", f: (v) => v / KMH_PER_KT },
  windGust: { uom: "wmoUnit:km_h-1", f: (v) => v / KMH_PER_KT },
  windDirection: { uom: "wmoUnit:degree_(angle)", f: (v) => v },
  temperature: { uom: "wmoUnit:degC", f: (v) => v },
  visibility: { uom: "wmoUnit:m", f: (v) => v / M_PER_SM2 }
};
function keptInstantRecords(snap, element) {
  let kept2 = keptHours(snap, element);
  if (!kept2 || kept2.hours.length === 0) return [];
  let { uom, f } = TO_UNIT[element];
  if (kept2.uom !== uom) throw new Error(`keptInstantRecords: ${element} in ${kept2.uom ?? "no unit"}`);
  return kept2.hours.flatMap(({ valid, value }) => value == null ? [] : [{ issued: kept2.issued, valid, value: f(value) }]);
}
function metarVisibilitySm(raw) {
  let toks = raw.split(" RMK ")[0].split(/\s+/);
  for (let i = 0; i < toks.length; i++) {
    let v = visibilityOf(toks[i].replace(/^M(?=\d)/, ""), toks[i + 1]);
    if (v) return v.sm;
  }
  return null;
}
function readInstant(m) {
  let w = windOf(metarWindGroup(m.raw) ?? "");
  return {
    t: Date.parse(m.obsAt),
    spd: w?.speedKt ?? null,
    gust: w?.gustKt ?? null,
    dir: w?.directionDeg ?? null,
    tempC: tempsFromRaw(m.raw)?.tempC ?? null,
    visSm: metarVisibilitySm(m.raw)
  };
}
function reportsByHour(metars2) {
  let byHour = /* @__PURE__ */ new Map();
  for (let r of metars2.map(readInstant)) {
    let h = Math.round(r.t / MS_H2) * MS_H2;
    byHour.set(h, [...byHour.get(h) ?? [], r]);
  }
  for (let list of byHour.values()) list.sort((a, b) => a.t - b.t);
  return byHour;
}
function prepareInstants(snaps, metars2) {
  let byHour = reportsByHour(metars2), per = INSTANT_ELEMENTS.map((el) => ({ el, ...byValidHour(snaps.flatMap((s) => keptInstantRecords(s, el))) })), hours = [...new Set(per.flatMap((p) => [...p.byHour.keys()]))].sort((a, b) => a - b);
  return { reportsByHour: byHour, per, hours };
}
function pairInstants(prepared2, minLeadH, endReachH = END_REACH_H) {
  let { reportsByHour: byHour, per, hours } = prepared2, out2 = [];
  for (let t of hours) {
    let obs = reportNear(byHour.get(t) ?? [], t);
    if (!obs) continue;
    let fc = {}, issued = null;
    for (let { el, byHour: byHour2, lastIssued } of per) {
      if (pastReach(t, minLeadH, lastIssued, endReachH)) continue;
      let pick = byHour2.get(t)?.find((r) => t - Date.parse(r.issued) >= minLeadH * MS_H2);
      pick && (fc[el] = pick.value, issued ??= pick.issued);
    }
    issued && out2.push({ t, issued, fc, obs });
  }
  return out2;
}
function windDiffs(p) {
  let { fc, obs } = p, has = obs.spd != null, gust = fc.windGust != null && has ? Math.round(fc.windGust) : null;
  return {
    speed: fc.windSpeed != null && has ? Math.round(fc.windSpeed) - obs.spd : null,
    gust: gust != null && obs.gust != null ? gust - obs.gust : null,
    gustOverSpeed: gust != null && obs.gust == null ? gust - obs.spd : null,
    dir: fc.windDirection != null && obs.dir != null && has ? angular(fc.windDirection, obs.dir) : null,
    reportedSpd: obs.spd
  };
}

// src/domain/ndfdGust.ts
function parseNdfdWindLines(text) {
  let out2 = {
    gust: [],
    spd: [],
    dir: [],
    truncated: []
  };
  for (let line of text.split(`
`)) {
    if (!line.trim()) continue;
    let r = JSON.parse(line);
    if (r.site == null) {
      if (r.src === "ndfd-truncated") {
        out2.truncated.push({ key: r.key, issued: r.issued, kept: r.kept });
        continue;
      }
      r.src === "ndfd-wgust" && r.gust >= 0 ? out2.gust.push(r) : r.src === "ndfd-wspd" && r.spd >= 0 ? out2.spd.push(r) : r.src === "ndfd-wdir" && r.dir >= 0 && out2.dir.push(r);
    }
  }
  return out2;
}
var nwsRowLabel = (label) => label.replace("NWS, ", "");
function pairNdfdWind(wind, metars2) {
  let as = (rs, value) => byValidHour(rs.map((r) => ({ issued: r.issued, valid: r.valid, value: value(r) }))), per = [
    { el: "windGust", ...as(wind.gust, (r) => r.gust * 1.943844) },
    { el: "windSpeed", ...as(wind.spd, (r) => r.spd * 1.943844) },
    { el: "windDirection", ...as(wind.dir, (r) => r.dir) }
  ], hours = [...new Set(per.flatMap((p) => [...p.byHour.keys()]))].sort((a, b) => a - b), prepared2 = { reportsByHour: reportsByHour(metars2), per, hours };
  return NWS_ISSUANCES.map(({ minLeadH, label }) => ({
    label: nwsRowLabel(label),
    minLeadH,
    pairs: pairInstants(prepared2, minLeadH)
  }));
}

// src/domain/windErrors.ts
var windColumns = (station2) => [
  { quantity: "speed", title: "Wind speed", unit: "kt", bin: 1, lo: -10, hi: 10 },
  { quantity: "gust", title: `Gust, where ${station2} reported one`, unit: "kt", bin: 1, lo: -14, hi: 18 },
  { quantity: "dir", title: "Direction", unit: "\xB0", bin: 10, lo: -100, hi: 100 }
];
function barSide(v) {
  return v > 0 ? "over" : v < 0 ? "under" : "zero";
}
var r1 = (x) => Math.round(x * 10) / 10;
function histogram(values, spec) {
  let nb = Math.round((spec.hi - spec.lo) / spec.bin) + 1, counts = new Array(nb).fill(0), outside = 0, above = 0, below = 0;
  for (let d of values) {
    let v = Math.sign(d) * Math.round(Math.abs(d) / spec.bin) * spec.bin, side = barSide(v);
    side === "over" ? above += 1 : side === "under" && (below += 1);
    let i = Math.round((v - spec.lo) / spec.bin);
    i < 0 || i >= nb ? outside += 1 : counts[i] += 1;
  }
  let med = median(values);
  return {
    ...spec,
    n: values.length,
    median: med == null ? null : r1(med),
    mean: values.length ? r1(values.reduce((a, b) => a + b, 0) / values.length) : null,
    above,
    below,
    counts,
    outside
  };
}
var signed = (x) => x == null ? "\u2014" : x > 0 ? `+${x}` : x < 0 ? `\u2212${-x}` : "0", Y_STEPS = [
  [10, 2],
  [25, 5],
  [60, 10],
  [150, 25],
  [300, 50],
  [600, 100],
  [1500, 250]
], yStep = (max) => Y_STEPS.find(([upTo]) => max <= upTo)?.[1] ?? 500, histogramLine = (h) => `n ${h.n} \xB7 median ${signed(h.median)} ${h.unit} \xB7 mean ${signed(h.mean)} ${h.unit} \xB7 ${h.above} above, ${h.below} below`, spanDay = (iso, timeZone) => iso == null ? "\u2014" : new Date(iso).toLocaleDateString("en-US", { timeZone, month: "short", day: "numeric", year: "numeric" });
function rowOf(label, diffs, station2) {
  return {
    label,
    panels: windColumns(station2).map(
      (c) => histogram(
        diffs.map((d) => d[c.quantity]).filter((v) => v != null),
        c
      )
    )
  };
}
function span(times) {
  if (!times.length) return { first: null, last: null };
  let lo = times[0], hi = times[0];
  for (let t of times)
    t < lo && (lo = t), t > hi && (hi = t);
  return { first: new Date(lo).toISOString(), last: new Date(hi).toISOString() };
}
function nwsSection(id, title, rows, station2) {
  return {
    id,
    title,
    unitWord: "hour",
    ...span(rows.flatMap((r) => r.pairs.map((p) => p.t))),
    rows: rows.map((r) => rowOf(r.label, r.pairs.map((p) => windDiffs(p)), station2))
  };
}
var nwsKeptSection = (rows, station2) => nwsSection("nws-kept", `NWS forecasts kept hourly, against ${station2}`, rows, station2), nwsArchiveSection = (rows, station2) => nwsSection("nws-archive", `NWS forecasts from NOAA\u2019s archive, against ${station2}`, rows, station2);
function parseOmWindLines(text, model) {
  let out2 = [];
  for (let line of text.split(`
`)) {
    if (!line.trim()) continue;
    let r = JSON.parse(line);
    r.src === "om-wind" && r.site == null && r.model === model && out2.push(r);
  }
  return out2;
}
var OM_ARCHIVE_ROWS = [
  { run: "historical", label: "start of run" },
  { run: "previous_day1", label: "a day earlier" }
];
function omArchiveSection(records, metars2, station2) {
  let byHour = reportsByHour(metars2), latest = latestByRunHour(records), times = [], rows = OM_ARCHIVE_ROWS.map(({ run, label }) => {
    let diffs = runDiffs(latest, run, byHour);
    for (let d of diffs) times.push(d.t);
    return rowOf(label, diffs, station2);
  });
  return {
    id: "om-archive",
    title: `Open-Meteo\u2019s archived forecasts, against ${station2}`,
    unitWord: "hour",
    ...span(times),
    rows
  };
}
function latestByRunHour(records) {
  let latest = /* @__PURE__ */ new Map();
  for (let r of records) {
    let key = `${r.run}|${Date.parse(r.valid)}`, had = latest.get(key);
    latest.set(key, had ? { ...r, spd: r.spd ?? had.spd, gust: r.gust ?? had.gust, dir: r.dir ?? had.dir } : r);
  }
  return latest;
}
function runDiffs(latest, run, byHour, only) {
  let out2 = [];
  for (let r of latest.values()) {
    if (r.run !== run) continue;
    let t = Date.parse(r.valid);
    if (only && !only.has(t)) continue;
    let obs = reportNear(byHour.get(t) ?? [], t);
    if (!obs) continue;
    let fc = {};
    r.spd != null && (fc.windSpeed = r.spd), r.gust != null && (fc.windGust = r.gust), r.dir != null && (fc.windDirection = r.dir);
    let d = windDiffs({ fc, obs });
    d.speed == null && d.gust == null && d.dir == null || out2.push({ t, speed: d.speed, gust: d.gust, dir: d.dir });
  }
  return out2;
}
var omRrfsRowLabels = (runLabel) => ({
  rrfs: `RRFS, ${runLabel}`,
  default: `Default model, same hours, ${runLabel}`
});
function omRrfsArchiveSection(rrfs, defaults, metars2, station2) {
  let byHour = reportsByHour(metars2), rrfsLatest = latestByRunHour(rrfs), defaultLatest = latestByRunHour(defaults), times = [], rows = [];
  for (let { run, label } of OM_ARCHIVE_ROWS) {
    let both = /* @__PURE__ */ new Set();
    for (let r of rrfsLatest.values()) {
      let t = Date.parse(r.valid);
      r.run === run && defaultLatest.has(`${run}|${t}`) && both.add(t);
    }
    let names = omRrfsRowLabels(label), rrfsDiffs = runDiffs(rrfsLatest, run, byHour, both);
    for (let d of rrfsDiffs) times.push(d.t);
    rows.push(rowOf(names.rrfs, rrfsDiffs, station2), rowOf(names.default, runDiffs(defaultLatest, run, byHour, both), station2));
  }
  return {
    id: "om-rrfs-archive",
    title: `Open-Meteo\u2019s RRFS archive beside its default model, against ${station2}`,
    unitWord: "hour",
    ...span(times),
    rows
  };
}
var RRFS_SAMPLE_ROW = "Open-Meteo RRFS hourly", RRFS_SAMPLED_FROM = "2026-11-24", RRFS_SAMPLE_LABEL = `${RRFS_SAMPLE_ROW}, from ${RRFS_SAMPLED_FROM}`, SAMPLE_ROWS = [
  { source: "omHourly", label: "Open-Meteo hourly" },
  { source: "om15", label: "Open-Meteo 15-minute" },
  { source: "omCurrent", label: "Open-Meteo current" },
  { source: "nws", label: "NWS hour, same reports" },
  // Sampled from 2026-11-24 (record version 3), so its row starts later and
  // holds fewer pairs than the others until it has run as long.
  { source: "rrfsHourly", label: RRFS_SAMPLE_ROW }
];
function surfaceSampleSection(records, station2) {
  let runs = orderedRuns(records), times = [], paired = SAMPLE_ROWS.map(({ source, label }) => ({ source, label, pairs: pairsVsMetar(runs, source).pairs })), rrfsFrom = Date.parse(`${RRFS_SAMPLED_FROM}T00:00:00Z`), begunBefore = paired.some((r) => r.source !== "rrfsHourly" && r.pairs.some((p) => Date.parse(p.obsAt) < rrfsFrom)), rows = paired.map(({ source, label, pairs }) => {
    for (let p of pairs) times.push(Date.parse(p.obsAt));
    return rowOf(
      source === "rrfsHourly" && begunBefore ? RRFS_SAMPLE_LABEL : label,
      pairs.map(({ fc, obs }) => ({
        speed: fc.spd != null && obs.spd != null ? r1(fc.spd - obs.spd) : null,
        gust: fc.gust != null && obs.gust != null ? r1(fc.gust - obs.gust) : null,
        // A calm report has no direction to miss by: records before
        // version 2 carried the NWS decode's 0° for one, and are skipped
        // the same.
        dir: fc.dir != null && obs.dir != null && obs.spd !== 0 ? angular(fc.dir, obs.dir) : null
      })),
      station2
    );
  });
  return { id: "surface-sample", title: `The surface-wind sample, against ${station2}`, unitWord: "report", ...span(times), rows };
}
function windErrorsShrinkage(published, next) {
  let out2 = [];
  for (let p of published.sections) {
    let n = next.sections.find((s) => s.id === p.id);
    if (n == null) {
      out2.push(`section ${p.id} is gone`);
      continue;
    }
    p.last != null && (n.last == null || Date.parse(n.last) < Date.parse(p.last)) && out2.push(`${p.id}: ends ${n.last ?? "nowhere"}, published ${p.last}`), p.first != null && (n.first == null || Date.parse(n.first) > Date.parse(p.first)) && out2.push(`${p.id}: starts ${n.first ?? "nowhere"}, published ${p.first}`);
    for (let row of p.rows) {
      let nr = n.rows.find((r) => r.label === row.label);
      if (nr == null) {
        out2.push(`${p.id}: row "${row.label}" is gone`);
        continue;
      }
      for (let h of row.panels) {
        let nh = nr.panels.find((x) => x.quantity === h.quantity);
        nh == null ? out2.push(`${p.id}: "${row.label}" ${h.quantity} is gone`) : nh.n < h.n && out2.push(`${p.id}: "${row.label}" ${h.quantity} ${nh.n} pairs, published ${h.n}`);
      }
    }
  }
  return out2;
}

// src/domain/soundings.ts
var FT_PER_M = 1 / 0.3048, KT_PER_MS = 3600 / 1852, r12 = (x) => Math.round(x * 10) / 10;
var MAX_GAP_HPA = 50;
function balloonAt(rec, p) {
  if (rec.sfc != null && p > rec.sfc[0]) return null;
  let lv = rec.lv.filter((l) => l[1] != null && l[2] != null && l[3] != null).sort((a, b) => b[0] - a[0]);
  for (let i = 0; i < lv.length; i++) {
    let a = lv[i];
    if (a[0] === p) return { kt: a[3], dir: a[3] > 0 ? a[2] : null, ft: a[1] * FT_PER_M };
    let b = lv[i + 1];
    if (b == null || !(a[0] > p && p > b[0])) continue;
    if (a[0] - b[0] > MAX_GAP_HPA) return null;
    let f = (Math.log(a[0]) - Math.log(p)) / (Math.log(a[0]) - Math.log(b[0])), uv = (l) => {
      let r = l[2] * Math.PI / 180;
      return [-l[3] * Math.sin(r), -l[3] * Math.cos(r)];
    }, [ua, va] = uv(a), [ub, vb] = uv(b), u = ua + f * (ub - ua), v = va + f * (vb - va), kt = Math.hypot(u, v), dir = kt < 0.05 ? null : (Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360;
    return { kt, dir, ft: (a[1] + f * (b[1] - a[1])) * FT_PER_M };
  }
  return null;
}
function pairSounding(rec, fc, topFt) {
  let out2 = [], sfcFt = rec.sfc?.[1] != null ? rec.sfc[1] * FT_PER_M : -1 / 0;
  for (let [key, [fkt, fdir]] of Object.entries(fc.lv)) {
    let p = Number(key);
    if (fkt == null) continue;
    let b = balloonAt(rec, p);
    b == null || b.ft <= sfcFt || b.ft > topFt || out2.push({
      t: rec.t,
      p,
      ft: b.ft,
      speed: r12(fkt - b.kt),
      dir: fdir != null && b.dir != null ? r12(angular(fdir, b.dir)) : null
    });
  }
  return out2.sort((a, b) => b.p - a.p);
}
function pairAll(records, station2, topFt) {
  let merged = mergeSoundingRecords([], records).filter((r) => r.st === station2), fc = /* @__PURE__ */ new Map();
  for (let r of merged) r.src === "sounding-fc" && fc.set(r.valid, r);
  let out2 = [];
  for (let r of merged) {
    if (r.src !== "sounding") continue;
    let f = fc.get(r.hour);
    f && out2.push(...pairSounding(r, f, topFt));
  }
  return out2;
}
var keyOf = (r) => r.src === "sounding" ? `s|${r.st}|${r.t}` : `f|${r.st}|${r.valid}`;
function mergeSoundingRecords(kept2, more) {
  let by = /* @__PURE__ */ new Map();
  for (let r of [...kept2, ...more]) by.set(keyOf(r), r);
  let when = (r) => Date.parse(r.src === "sounding" ? r.t : r.valid);
  return [...by.values()].sort((a, b) => when(a) - when(b) || a.src.localeCompare(b.src));
}
var SOUNDING_COLUMNS = [
  { quantity: "speed", title: "Wind speed", unit: "kt", bin: 1, lo: -20, hi: 20 },
  { quantity: "dir", title: "Direction", unit: "\xB0", bin: 10, lo: -100, hi: 100 }
], ftText = (ft) => Math.round(ft).toLocaleString("en-US");
function soundingBands(station2, dzFieldFt) {
  let { surfaceFt, topFt } = station2, edges = [surfaceFt];
  for (let e = Math.ceil((surfaceFt + 1) / 2e3) * 2e3; e < topFt; e += 2e3) edges.push(e);
  edges.push(topFt), edges.length > 2 && edges[1] - edges[0] < 1e3 && edges.splice(1, 1), edges.length > 2 && edges[edges.length - 1] - edges[edges.length - 2] < 1e3 && edges.splice(edges.length - 2, 1);
  let bands = [];
  for (let i = 0; i + 1 < edges.length; i++) {
    let [lo, hi] = [edges[i], edges[i + 1]], lead = i === 0 ? `${station2.name}\u2019s surface, ${ftText(lo)}` : ftText(lo);
    bands.push({
      lo,
      hi,
      label: `${lead} to ${ftText(hi)} ft MSL (${ftText(lo - dzFieldFt)} to ${ftText(hi - dzFieldFt)} ft above the drop zone\u2019s field)`
    });
  }
  return bands;
}
function soundingSection(records, about, dzFieldFt) {
  let pairs = pairAll(records, about.igraId, about.topFt), rows = soundingBands(about, dzFieldFt).map((b, i) => {
    let inBand = pairs.filter((p) => (i === 0 ? p.ft >= b.lo : p.ft > b.lo) && p.ft <= b.hi);
    return {
      label: b.label,
      panels: SOUNDING_COLUMNS.map(
        (c) => histogram(
          inBand.map((p) => c.quantity === "speed" ? p.speed : p.dir).filter((v) => v != null),
          c
        )
      )
    };
  }), first = null, last = null;
  for (let p of pairs) {
    let t = Date.parse(p.t);
    (first == null || t < first) && (first = t), (last == null || t > last) && (last = t);
  }
  return {
    id: "sounding",
    title: `The winds aloft forecast against ${about.name}\u2019s weather balloon`,
    unitWord: "level",
    first: first == null ? null : new Date(first).toISOString(),
    last: last == null ? null : new Date(last).toISOString(),
    rows,
    balloon: about
  };
}

// src/config/dz/published.ts
function deepFreeze(value) {
  if (typeof value == "object" && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (let v of Object.values(value)) deepFreeze(v);
  }
  return value;
}

// src/config/dz/index.ts
if (typeof define_DZ_CONFIG_default > "u")
  throw new Error(
    "No drop zone config was handed to this code. A build, the dev server and the tests get it from vite.config.ts; a script run under plain Node imports src/config/dz/forNode.ts before anything else."
  );
var DZ = deepFreeze(define_DZ_CONFIG_default);

// src/config/soundings.ts
function soundingCompareFrom(config) {
  let c = config.stations.sounding?.compare, exits = config.jumping?.exitAltitudes, exitAgl = exits?.highest?.ftAgl ?? exits?.usual?.ftAgl;
  return c === void 0 || exitAgl === void 0 ? null : {
    igraId: c.igraId,
    name: c.name,
    lat: c.lat,
    lon: c.lon,
    surfaceFt: c.elevationFt,
    topFt: exitAgl + config.site.referencePoint.elevation.ft
  };
}
function soundingWatchFrom(config) {
  let s = config.stations.sounding;
  return s?.igra === void 0 ? null : { igraId: s.igra.id, name: s.name, lastSounding: s.igra.lastSounding };
}
var SOUNDING_COMPARE = soundingCompareFrom(DZ), SOUNDING_WATCH = soundingWatchFrom(DZ);

// scripts/histogramGrid.ts
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function keyRow(x, y) {
  let items = [
    ["over", "forecast above the report (right of the line)"],
    ["under", "below it (left)"],
    ["zero", "nearer zero than half a bin (neither)"]
  ], cx = x;
  return items.map(([side, words]) => {
    let s = `<rect class="sw ${side}" x="${cx}" y="${y}" width="11" height="11" rx="2"/><text class="key" x="${cx + 16}" y="${y + 10}">${esc(words)}</text>`;
    return cx += 16 + words.length * 6.2 + 18, s;
  }).join("");
}
function histogramGridSvg(o) {
  let { rows, unitWord } = o.section, cols = rows[0]?.panels ?? [], PW = 300, PH = 150, GX = 36, GY = 64, ML = 44, MT = 112, W = ML + cols.length * PW + (cols.length - 1) * GX + 16, H = MT + rows.length * PH + (rows.length - 1) * GY + 72, parts = [];
  return rows.forEach((row, ri) => {
    row.panels.forEach((h, ci) => {
      let x0 = ML + ci * (PW + GX), y0 = MT + ri * (PH + GY), nb = h.counts.length, step = yStep(Math.max(1, ...h.counts)), top = Math.ceil(Math.max(1, ...h.counts) / step) * step, bw = PW / nb, xOf = (v) => x0 + ((v - h.lo) / h.bin + 0.5) * bw, yOf = (c) => y0 + PH - c / top * PH;
      ri === 0 && parts.push(`<text class="h" x="${x0}" y="${MT - 32}">${esc(h.title)}</text>`), parts.push(`<text class="s" x="${x0}" y="${y0 - 10}">${esc(histogramLine(h))}</text>`);
      for (let c = step; c <= top; c += step)
        parts.push(`<line class="grid" x1="${x0}" x2="${x0 + PW}" y1="${yOf(c)}" y2="${yOf(c)}"/>`), parts.push(`<text class="t" x="${x0 - 6}" y="${yOf(c) + 4}" text-anchor="end">${c}</text>`);
      parts.push(`<line class="zero" x1="${xOf(0)}" x2="${xOf(0)}" y1="${y0 - 2}" y2="${y0 + PH}"/>`), h.counts.forEach((c, i) => {
        if (c === 0) return;
        let v = h.lo + i * h.bin, x = x0 + i * bw + 1, w = Math.max(1, bw - 2), y = yOf(c), r = Math.min(4, w / 2, y0 + PH - y);
        parts.push(
          `<path class="bar ${barSide(v)}" d="M${x},${y0 + PH} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y0 + PH} Z"><title>${signed(v)} ${h.unit}: ${c} ${unitWord}${c === 1 ? "" : "s"}</title></path>`
        );
      }), parts.push(`<line class="base" x1="${x0}" x2="${x0 + PW}" y1="${y0 + PH}" y2="${y0 + PH}"/>`);
      let tickEvery = h.bin === 1 ? 4 : 50;
      for (let v = Math.ceil(h.lo / tickEvery) * tickEvery; v <= h.hi; v += tickEvery)
        parts.push(`<text class="t" x="${xOf(v)}" y="${y0 + PH + 16}" text-anchor="middle">${signed(v)}</text>`);
      h.outside && parts.push(`<text class="t" x="${x0 + PW}" y="${y0 + PH + 30}" text-anchor="end">${h.outside} beyond the axis</text>`), ci === 0 && parts.push(
        `<text class="lead" x="12" y="${y0 + PH / 2}" transform="rotate(-90 12 ${y0 + PH / 2})" text-anchor="middle">${esc(row.label)}</text>`
      );
    });
  }), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">${esc(o.title)}</title>
<desc id="d">${esc(o.desc)} Bars right of zero are blue (forecast above the report), left of it magenta (below), the zero bar grey (nearer zero than half a bin, on neither side).</desc>
<style>
  svg { --surface:#fcfcfb; --ink:#0b0b0b; --ink2:#52514e; --muted:#898781; --grid:#e1e0d9; --base:#c3c2b7;
        --bar:#2a78d6; --bar-under:#b8408f; --bar-zero:#a3a29b;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  @media (prefers-color-scheme: dark) {
    svg { --surface:#1a1a19; --ink:#f0efec; --ink2:#c3c2b7; --muted:#898781; --grid:#2c2c2a; --base:#383835;
          --bar:#3987e5; --bar-under:#d65db1; --bar-zero:#6b6a66; }
  }
  .bg { fill: var(--surface); }
  .h { fill: var(--ink); font-size: 15px; font-weight: 600; }
  .lead { fill: var(--ink2); font-size: 12px; font-weight: 600; }
  .s { fill: var(--ink2); font-size: 11px; }
  .t { fill: var(--muted); font-size: 11px; }
  .note { fill: var(--muted); font-size: 11px; }
  .grid { stroke: var(--grid); stroke-width: 1; }
  .base { stroke: var(--base); stroke-width: 1; }
  .zero { stroke: var(--ink2); stroke-width: 1.5; stroke-dasharray: 4 3; }
  .bar { fill: var(--bar); }
  .bar.under { fill: var(--bar-under); }
  .bar.zero { fill: var(--bar-zero); }
  .key { fill: var(--ink2); font-size: 11px; }
  .sw.over { fill: var(--bar); } .sw.under { fill: var(--bar-under); } .sw.zero { fill: var(--bar-zero); }
</style>
<rect class="bg" width="100%" height="100%"/>
<text class="h" x="${ML}" y="24">${esc(o.title)}</text>
<text class="s" x="${ML}" y="42">${esc(o.subtitle[0])}</text>
<text class="s" x="${ML}" y="58">${esc(o.subtitle[1])}</text>
${keyRow(ML, 70)}
${parts.join(`
`)}
${o.credit ? `<text class="note" x="${ML}" y="${H - 30}">${esc(o.credit)}</text>
` : ""}<text class="note" x="${ML}" y="${H - 14}">${esc(o.note)}</text>
</svg>
`;
}

// scripts/keptInputs.ts
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
var read = (f) => {
  let buf = readFileSync(f);
  return (f.endsWith(".gz") ? gunzipSync(buf) : buf).toString("utf8");
}, walk = (d) => readdirSync(d).flatMap((n) => {
  let p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith(".json.gz") ? [p] : [];
});
function loadSurfaceWindRecords(files) {
  return files.flatMap((f) => parseSurfaceWindLines(read(f)));
}
function loadOmWindRecords(files, model) {
  return files.flatMap((f) => parseOmWindLines(read(f), model));
}
function loadNdfdWind(files) {
  let all = files.map((f) => parseNdfdWindLines(read(f)));
  return {
    gust: all.flatMap((w) => w.gust),
    spd: all.flatMap((w) => w.spd),
    dir: all.flatMap((w) => w.dir),
    truncated: all.flatMap((w) => w.truncated)
  };
}
function loadKeptSnapshots(dir) {
  return walk(dir).map((f) => JSON.parse(read(f)));
}
function loadStationReports(files, station2) {
  let byKey = /* @__PURE__ */ new Map();
  for (let f of files)
    for (let line of read(f).split(`
`)) {
      if (!line.trim()) continue;
      let r = JSON.parse(line);
      r.src !== "metar" || r.site != null && r.site !== station2 || byKey.set(`${r.obsAt}|${r.raw}`, r);
    }
  return [...byKey.values()].sort((a, b) => a.obsAt.localeCompare(b.obsAt));
}

// src/domain/radarGeo.ts
function radarImageFraction(lat, lon, radar, georef) {
  let centreLat = radar.lat + georef.centreLatOffsetDeg, x = 0.5 + (((lon - radar.lon + 180) % 360 + 360) % 360 - 180) / georef.spanDeg, y = 0.5 - (lat - centreLat) / georef.spanDeg;
  return x < 0 || x > 1 || y < 0 || y > 1 || y < georef.barTopFrac || y > georef.barBottomFrac ? null : { x, y };
}

// src/config/windsAloftLevels.ts
var WINDS_ALOFT_LEVELS_AGL = [
  0,
  500,
  ...Array.from({ length: 13 }, (_, i) => (i + 1) * 1e3)
];

// src/config/site.ts
function siteFrom(config) {
  let { site, stations } = config, station2 = stations.reporting, iem = station2.feeds.find((f) => f.feed === "iem"), nws2 = station2.feeds.find((f) => f.feed === "nws");
  return {
    dz: {
      name: site.name,
      ...site.airport ? { icao: site.airport.id, fieldUse: site.airport.use } : {},
      ...site.town !== void 0 ? { town: site.town } : {},
      lat: site.referencePoint.lat,
      lon: site.referencePoint.lon,
      elevationFt: site.referencePoint.elevation.ft,
      isLandingArea: site.landingAreas === void 0
    },
    ...site.gpsPoint ? {
      gpsPin: {
        lat: site.gpsPoint.lat,
        lon: site.gpsPoint.lon,
        source: site.gpsPoint.source,
        date: site.gpsPoint.date,
        ...site.gpsPoint.caveat !== void 0 ? { caveat: site.gpsPoint.caveat } : {}
      }
    } : {},
    metarStation: {
      id: station2.id,
      ...iem ? { iemId: iem.id, iemNetwork: iem.network } : {},
      ...nws2 ? { nwsId: nws2.id } : {},
      name: station2.name,
      lat: station2.lat,
      lon: station2.lon,
      elevationFt: station2.elevationFt,
      ...station2.reportInterval ? { reportIntervalMin: station2.reportInterval.minutes } : {}
    },
    tafStations: (stations.taf?.stations ?? []).map(({ id, name, lat, lon, nwsProductLocation }) => ({ id, name, lat, lon, nwsProductLocation })),
    ...stations.radar ? { radarSite: { id: stations.radar.id, name: stations.radar.name, lat: stations.radar.lat, lon: stations.radar.lon } } : {},
    timeZone: site.timeZone
  };
}
var SITE = siteFrom(DZ), HAS_BOTH_FEEDS = SITE.metarStation.iemId !== void 0 && SITE.metarStation.nwsId !== void 0;
var CLOUD_COVER_COMPARED_HERE = DZ.extras?.comparisons?.cloudCover?.station === SITE.metarStation.id, RESEARCH_PAGES = DZ.extras?.researchPages ?? [];
function nearbyStationsFrom(config) {
  let nearby = config.stations.nearby;
  return { stations: (nearby?.stations ?? []).map(({ id, iemId, name }) => ({ id, iemId, name })), network: nearby?.iemNetwork };
}
var NEARBY = nearbyStationsFrom(DZ), NEARBY_METAR_STATIONS = NEARBY.stations, NEARBY_METAR_NETWORK = NEARBY.network, RADAR_IMAGE_PX = { width: 600, height: 550 }, CENTRE_LAT_OFFSET_DEG = {
  // One figure for the three measured together on 2026-09-22.
  KOAX: 0.0603,
  KUEX: 0.0603,
  KDMX: 0.0603,
  KIWA: 0.045
};
function radarGeorefFor(id) {
  return {
    spanDeg: 4.287,
    centreLatOffsetDeg: (id !== void 0 ? CENTRE_LAT_OFFSET_DEG[id] : void 0) ?? CENTRE_LAT_OFFSET_DEG.KOAX,
    // The image carries a 24 px NWS header bar and a 24 px colour-scale and
    // timestamp bar, both drawn over the map.
    barTopFrac: 24 / RADAR_IMAGE_PX.height,
    barBottomFrac: 1 - 24 / RADAR_IMAGE_PX.height
  };
}
var RADAR_IMAGE_GEOREF = radarGeorefFor(SITE.radarSite?.id), RADAR_GEOREF_MEASURED_ON = Object.keys(CENTRE_LAT_OFFSET_DEG), RADAR_GEOREF_MEASURED_HERE = SITE.radarSite !== void 0 && RADAR_GEOREF_MEASURED_ON.includes(SITE.radarSite.id), DZ_ON_RADAR_IMAGE = SITE.radarSite ? radarImageFraction(SITE.dz.lat, SITE.dz.lon, { lat: SITE.radarSite.lat, lon: SITE.radarSite.lon }, RADAR_IMAGE_GEOREF) : null;
function offsetFromDz(lat, lon) {
  let bearingDeg = initialBearingDeg(SITE.dz.lat, SITE.dz.lon, lat, lon);
  return {
    distanceMi: haversineMiles(SITE.dz.lat, SITE.dz.lon, lat, lon),
    bearingDeg,
    compass: compass(bearingDeg)
  };
}
var METAR_STATION_OFFSET = offsetFromDz(
  SITE.metarStation.lat,
  SITE.metarStation.lon
);
var SITE_URL = DZ.page?.url;
function repoLinksFrom(repoUrl) {
  if (repoUrl === void 0) return { url: void 0, github: !1, doc: () => {
  } };
  let url = repoUrl.replace(/\/+$/, ""), github = new URL(url).hostname === "github.com";
  return { url, github, doc: (path) => github ? `${url}/blob/main/${path}` : void 0 };
}
var REPO = repoLinksFrom(DZ.page?.repoUrl), REPO_URL = REPO.url, REPO_IS_GITHUB = REPO.github;
var FIELD_MAP = DZ.site.fieldMap, LANDING_AREA_PINS = (DZ.site.landingAreas ?? []).map((a) => ({
  ...a.name !== void 0 ? { name: a.name } : {},
  lat: a.lat,
  lon: a.lon
})), MAGNETIC_VARIATION = DZ.site.magneticVariation;

// scripts/windErrorsData.ts
var args = process.argv.slice(2), flag = (name) => {
  let i = args.indexOf(name);
  if (i < 0) return [];
  let out2 = [];
  for (let j = i + 1; j < args.length && !args[j].startsWith("--"); j++) out2.push(args[j]);
  return out2;
}, [kept] = flag("--kept"), reports = flag("--reports"), om = flag("--om"), ndfd = flag("--ndfd"), sample = flag("--sample"), soundings = flag("--soundings"), [out] = flag("--out"), [figures] = flag("--figures"), [checkAgainst] = flag("--check-against"), pairedAgainstReports = !!kept || om.length > 0 || ndfd.length > 0;
(!out || !pairedAgainstReports && sample.length === 0 && soundings.length === 0 || pairedAgainstReports && reports.length === 0) && (console.error(
  `usage: windErrorsData.ts [--kept <dir>] [--reports <files>] [--om <files>] [--ndfd <files>] [--sample <files>] [--soundings <files>] --out <json> [--check-against <published json>] [--figures <dir>]
  at least one of --kept, --om, --ndfd, --sample and --soundings; --reports with any of the first three`
), process.exit(2));
soundings.length && SOUNDING_COMPARE === null && console.warn("--soundings: this config names no balloon station to compare with, or no exit altitude to compare up to (stations.sounding.compare, jumping.exitAltitudes); the winds aloft section is left out");
var station = SITE.metarStation.id, metars = reports.length ? loadStationReports(reports, station) : [], prepared = kept ? prepareInstants(loadKeptSnapshots(kept), metars) : null, nws = prepared ? nwsKeptSection(
  NWS_ISSUANCES.map(({ minLeadH, label }) => ({ label: nwsRowLabel(label), pairs: pairInstants(prepared, minLeadH) })),
  station
) : null, nwsArchive = ndfd.length ? nwsArchiveSection(pairNdfdWind(loadNdfdWind(ndfd), metars), station) : null, omDefault = om.length ? loadOmWindRecords(om) : [], archive = om.length ? omArchiveSection(omDefault, metars, station) : null, omRrfs = om.length ? loadOmWindRecords(om, OPEN_METEO_RRFS_MODEL) : [];
om.length && omRrfs.length === 0 && console.warn(`no ${OPEN_METEO_RRFS_MODEL} records in --om: the RRFS section is left out`);
var rrfsArchive = omRrfs.length ? omRrfsArchiveSection(omRrfs, omDefault, metars, station) : null, surface = sample.length ? surfaceSampleSection(loadSurfaceWindRecords(sample), station) : null, soundingRecords = (files) => files.flatMap(
  (f) => (f.endsWith(".gz") ? gunzipSync2(readFileSync2(f)) : readFileSync2(f)).toString("utf8").split(`
`).filter((l) => l.trim()).map((l) => JSON.parse(l))
), aloft = soundings.length && SOUNDING_COMPARE ? soundingSection(soundingRecords(soundings), SOUNDING_COMPARE, SITE.dz.elevationFt) : null, pairsSomething = (s) => s.rows.some((r) => r.panels[0].n > 0), given = [nws, nwsArchive, archive, rrfsArchive, surface, aloft].filter((s) => s != null);
for (let s of given)
  pairsSomething(s) || console.warn(`${s.id}: nothing paired; left out (is the input the right one?)`);
var sections = given.filter(pairsSomething);
sections.length === 0 && (console.error("nothing paired in any set; check the inputs (is --kept the snapshots' data folder?)"), process.exit(1));
var data = { generatedAt: (/* @__PURE__ */ new Date()).toISOString(), station, sections };
if (checkAgainst) {
  existsSync(checkAgainst) || (console.error(`--check-against ${checkAgainst}: no such file; nothing written`), process.exit(1));
  let less = windErrorsShrinkage(JSON.parse(readFileSync2(checkAgainst, "utf8")), data);
  less.length && (console.error(`the rebuild holds less than ${checkAgainst}; nothing written:
  ${less.join(`
  `)}`), process.exit(1));
}
mkdirSync(dirname(out), { recursive: !0 });
writeFileSync(out, JSON.stringify(data) + `
`);
console.log(`wrote ${out}`);
if (figures) {
  mkdirSync(figures, { recursive: !0 });
  let OM_CREDIT = `Open-Meteo rows: weather data by Open-Meteo.com, CC BY 4.0 (creativecommons.org/licenses/by/4.0), reworked as differences from ${station}\u2019s reports.`, leads = NWS_ISSUANCES.map((i) => i.minLeadH).join(", ").replace(/, (\d+)$/, " and $1"), figure = (section, stem, opts) => section && sections.includes(section) ? [[`${stem}-wind-errors-${(section.last ?? "").slice(0, 10)}.svg`, histogramGridSvg({ section, ...opts(section) })]] : [], files = [
    ...figure(nws, "kept", (s) => ({
      title: `Kept NWS forecasts minus ${station}'s reports, ${spanDay(s.first, SITE.timeZone)} to ${spanDay(s.last, SITE.timeZone)}`,
      desc: "Histograms of forecast minus reported wind speed, gust and direction at three issuance leads. Hours counted per bin; the dashed line is zero.",
      subtitle: [
        "Hours per bin. Right of the dashed line the forecast was above the report, left of it below.",
        `Rows: the newest issuance at least ${leads} hours before the hour.`
      ],
      note: "Speeds in whole knots, as a METAR reports. Direction only where the report gave one (not calm or variable). Source: docs/kept-forecasts-vs-kpmv.md, scripts/windErrorsData.ts."
    })),
    ...figure(nwsArchive, "nws-archive", (s) => ({
      title: `NWS forecasts from NOAA's archive minus ${station}'s reports, ${spanDay(s.first, SITE.timeZone)} to ${spanDay(s.last, SITE.timeZone)}`,
      desc: "Histograms of forecast minus reported wind speed, gust and direction for the NWS forecast in NOAA's NDFD archive, at three issuance leads. Hours counted per bin; the dashed line is zero.",
      subtitle: [
        "Hours per bin. Right of the dashed line the forecast was above the report, left of it below.",
        `Rows: the newest of four issuances a day at least ${leads} hours before the hour.`
      ],
      note: "Speeds in whole knots, as a METAR reports. Direction only where the report gave one (not calm or variable). Source: docs/nws-gust-archive.md, scripts/windErrorsData.ts."
    })),
    ...figure(archive, "om-archive", (s) => ({
      title: `Open-Meteo's archived forecasts minus ${station}'s reports, ${spanDay(s.first, SITE.timeZone)} to ${spanDay(s.last, SITE.timeZone)}`,
      desc: "Histograms of forecast minus reported wind speed, gust and direction for Open-Meteo's archived 10 m wind, the start of each run and the forecast made a day earlier. Hours counted per bin; the dashed line is zero.",
      subtitle: [
        "Hours per bin. Right of the dashed line the forecast was above the report, left of it below.",
        "Rows: the first hours of each model run (Historical Forecast API), and the forecast made a day earlier (Previous Runs API)."
      ],
      note: "Speeds rounded to whole knots, as a METAR reports. Direction only where the report gave one (not calm or variable). Source: docs/surface-wind-sources.md, scripts/windErrorsData.ts.",
      credit: OM_CREDIT
    })),
    ...figure(rrfsArchive, "om-rrfs-archive", (s) => ({
      title: `Open-Meteo's RRFS and its default model minus ${station}'s reports, ${spanDay(s.first, SITE.timeZone)} to ${spanDay(s.last, SITE.timeZone)}`,
      desc: "Histograms of forecast minus reported wind speed, gust and direction for Open-Meteo's archived 10 m wind from the RRFS model asked by name and from its default model over the same hours. Hours counted per bin; the dashed line is zero.",
      subtitle: [
        "Hours per bin. Right of the dashed line the forecast was above the report, left of it below.",
        "Row pairs: the RRFS by name, then the default model over the same hours; the start of each run, then a day earlier."
      ],
      note: "Speeds rounded to whole knots, as a METAR reports. Direction only where the report gave one (not calm or variable). Source: docs/rrfs-comparison-plan.md, scripts/windErrorsData.ts.",
      credit: OM_CREDIT
    })),
    ...figure(surface, "surface", (s) => ({
      title: `Surface-wind sample: forecasts minus ${station}'s reports, ${spanDay(s.first, SITE.timeZone)} to ${spanDay(s.last, SITE.timeZone)}`,
      desc: `Histograms of forecast minus reported wind speed, gust and direction for Open-Meteo's hourly, 15-minute and current 10 m wind and the NWS hour, each ${station} report once. The dashed line is zero.`,
      subtitle: [
        "Reports per bin. Right of the dashed line the forecast was above the report, left of it below.",
        "Each forecast as it stood while the report was the newest. Rows: Open-Meteo\u2019s three forms, then NWS on the same reports."
      ],
      note: "Every row to a tenth of a knot, binned to the knot; a tenth either side of zero counts on neither side. Direction only where the report gave one. Source: docs/surface-wind-sources.md, scripts/windErrorsData.ts.",
      credit: OM_CREDIT
    }))
  ];
  for (let [name, svg] of files)
    writeFileSync(join2(figures, name), svg), console.log(`wrote ${join2(figures, name)}`);
}
