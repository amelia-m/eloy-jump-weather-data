// Built by dirt-dive's scripts/collectorBundle.ts for Skydive Arizona. Do not edit here: rebuild there.

// <define:__DZ_CONFIG__>
var define_DZ_CONFIG_default = { schema: 1, site: { name: "Skydive Arizona", shortName: "SDAZ", town: "Eloy, AZ", timeZone: "America/Phoenix", referencePoint: { lat: 32.80482, lon: -111.57939, elevation: { ft: 1508, source: "USGS Elevation Point Query Service (epqs.nationalmap.gov), from 1 m data acquired 2021-11-06", date: "2026-12-01" }, source: "this page's maintainer: the middle of the three landing areas, a point for reading data and not a landing area", date: "2026-11-30" }, landingAreas: [{ name: "North Landing Area", lat: 32.80612, lon: -111.58155, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under NORTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "South Landing Area", lat: 32.80328, lon: -111.58002, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under SOUTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "Tunnel Landing Area", lat: 32.80505, lon: -111.57661, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters this under TUNNEL in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }] }, stations: { reporting: { id: "KP08", name: "Coolidge Municipal Airport", lat: 32.936, lon: -111.4265, elevationFt: 1553, feeds: [{ feed: "iem", id: "P08", network: "AZ_ASOS" }, { feed: "nws", id: "KP08", source: "api.weather.gov, asked for the station by name", date: "2026-12-02" }], reportInterval: { minutes: 20, source: "IEM's routine reports over the two days to 2026-12-02: 144, at :00, :20 and :40 of every hour", date: "2026-12-02" }, source: "IEM's AZ_ASOS network list for the position and the elevation; api.weather.gov for the name", date: "2026-12-02" }, nearby: { iemNetwork: "AZ_ASOS", stations: [{ id: "KP08", iemId: "P08", name: "Coolidge" }, { id: "KCGZ", iemId: "CGZ", name: "Casa Grande" }], source: "IEM's AZ_ASOS network list", date: "2026-12-02" }, taf: { stations: [{ id: "KIWA", name: "Phoenix-Mesa Gateway Airport", lat: 33.3078, lon: -111.6555, nwsProductLocation: "IWA" }, { id: "KPHX", name: "Phoenix Sky Harbor International Airport", lat: 33.4343, lon: -112.0116, nwsProductLocation: "PHX" }, { id: "KSDL", name: "Scottsdale Airport", lat: 33.6229, lon: -111.9105, nwsProductLocation: "SDL" }], source: "The nearest three stations with a TAF issued by the NWS; positions from IEM's AZ_ASOS network list, names from api.weather.gov", date: "2026-12-02" }, radar: { id: "KIWA", name: "Phoenix", lat: 33.28916, lon: -111.66999, source: "api.weather.gov: the radar it names for the reference point, and that radar's own entry for the name and position", date: "2026-12-02" }, sounding: { id: "KTUS", name: "Tucson", lat: 32.12, lon: -110.9, launchHoursUtc: [0, 18], igra: { id: "USM00072274", lastSounding: "2026-01-26T00:00Z", source: "NOAA NCEI's IGRA 2 station list for the identifier; its year-to-date file for Tucson for the last sounding (51 in January 2026, none after)", date: "2026-12-16" }, compare: { igraId: "USM00072376", name: "Flagstaff", lat: 35.23, lon: -111.8216, elevationFt: 7149, source: "NOAA NCEI's IGRA 2 station list (igra2-station-list.txt) for the identifier, the position, and the elevation, 2,179.0 m; the year-to-date file for its launches, about 60 a month at 00Z and 18Z, some 12Z, through 2026-12-13", date: "2026-12-18" }, source: "IEM's RAOB network list for the identifier and position; the launch hours from IEM's archive, which holds 00Z soundings throughout and 18Z from 2024", date: "2026-12-04" } }, jumping: { exitAltitudes: { highest: { ftAgl: 13e3, source: "Skydive Arizona's tandem skydiving page, which gives the figure as above ground level", date: "2026-12-02", url: "https://www.skydiveaz.com/tandem-skydiving/" } }, aircraft: [{ type: "Twin Otter", jumpRunAirspeed: { lowKt: 80, source: "DiverDriver, DHC-6 Twin Otter page", date: "2026-12-04", url: "https://diverdriver.com/dehavilland-twin-otter/" }, source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Skyvan", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "DC-3", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Beech-18", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Huey", source: "Skydive Arizona's Christmas Boogie event page", date: "2026-12-02", url: "https://www.skydiveaz.com/event/christmas-boogie/" }], source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, limits: { noneFound: { source: "a search of Skydive Arizona's website made for this page", date: "2026-12-01" } }, hazards: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/known-landing-hazards.pdf", documentDate: "2014-01-14", cases: [{ heading: "All wind conditions" }, { heading: "With light or calm winds, or direct cross wind in the North Landing Area" }, { heading: "With winds from the south or southwest in the North and South Landing Areas" }, { heading: "With winds from the north in the North Landing Area" }, { heading: "With winds from the northeast or east in the North and South Landing Areas" }], source: "Skydive Arizona: Known Landing Hazards", date: "2026-12-02" }, links: [{ label: "Facilities", url: "https://www.skydiveaz.com/facilities/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Lodging", url: "https://www.skydiveaz.com/lodging/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Local business partners", url: "https://www.skydiveaz.com/business-partners/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Swoop pond requirements card", url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/Swoop-Pond-Requirements.pdf", source: "this page's maintainer", date: "2026-12-04" }, { label: "Bent Prop Saloon", url: "https://www.skydiveaz.com/bent-prop-saloon/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Bent Prop Saloon menu", url: "https://www.skydiveaz.com/BentProp%20Main%20Menu%20PROOF.pdf", source: "this page's maintainer", date: "2026-11-30" }, { label: "Gear store", url: "https://www.skydiveaz.com/gear-store/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Live Manifest", url: "https://arizona.reservations.dizio.app/loadcall", show: "dashboard", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS tools", url: "https://axis.tools/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Online waiver", url: "https://app.cleverwaiver.com/render/templateByRefId/609001cb6af1a8f33f130036", source: "this page's maintainer", date: "2026-11-30" }, { label: "Upcoming events", url: "https://www.skydiveaz.com/events/", source: "this page's maintainer", date: "2026-11-30" }, { label: "SkyVenture Arizona (wind tunnel)", url: "https://skyventureaz.com/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: experienced flyers", url: "https://skyventureaz.com/experienced-flyers/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: coaching", url: "https://skyventureaz.com/coaching/", source: "this page's maintainer", date: "2026-12-04" }, { label: "AXIS Flight School", url: "https://www.axisflightschool.com/", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS Pathfinder badge criteria", url: "https://www.axisflightschool.com/documents/AXIS%20Pathfinder%20Badge%20Earning%20Criteria.pdf", source: "this page's maintainer", date: "2026-11-30" }], nearby: [{ label: "Rccm Foodtown IGA Market", url: "https://www.iga.com/find-a-store", lat: 32.749554, lon: -111.54872, road: { mi: 5.4, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "IGA's store list (iga.com/find-a-store), read 2026-12-04", date: "2026-12-04" }, { label: "Sun Life Health, Eloy: pharmacy", url: "https://www.sunlifehealth.org/location/eloy/", lat: 32.751034, lon: -111.552043, road: { mi: 5.2, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Sun Life Health's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Exceptional Community Hospital, Eloy", url: "https://ehc24.com/eloy/", lat: 32.7363575, lon: -111.5487491, road: { mi: 6.1, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Exceptional Community Hospital's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Banner Casa Grande Medical Center", url: "https://www.bannerhealth.com/locations/casa-grande/banner-casa-grande-medical-center", lat: 32.879641, lon: -111.710022, road: { mi: 14.6, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Banner Health's Casa Grande page, its address read there in a browser 2026-12-04", date: "2026-12-04" }], page: { title: "Eloy Jump Weather (unofficial)", heading: "Eloy Jump Weather (unofficial)", disclaimerNames: "Skydive Arizona", beta: "In beta: this page is new and still being built and checked. Expect changes, and gaps.", statement: "Unofficial: not run by, affiliated with or approved by Skydive Arizona. Their staff, briefings and posted rules always come first.", url: "https://amelia-m.github.io/eloy-jump-weather/", qrRows: ["111111100010110011011001001111111", "100000100100011101000010001000001", "101110101011110111100110101011101", "101110101001101010010001101011101", "101110101011010100100111101011101", "100000101000111110000100101000001", "111111101010101010101010101111111", "000000001111101100010111100000000", "101111100010111101000000101111100", "010111000100101010111001001101111", "110000101011000110100010110010110", "011000001000101110001110010011101", "101001101110100100101011010111001", "100011010101011110011011001001111", "010101101000010001101110011011110", "101111001011100010100110011001100", "110010110011000001101010110110001", "110110000000010011111101001101101", "111011111000001111001000000110110", "111000010011111011100100010111110", "010111111000100010011010110011011", "100100010001001101111001011001001", "101000110100100111001110100001110", "100011001001110100101110110011100", "100100101010011101010001111111010", "000000001000111000111100100010101", "111111100001110110101111101010100", "100000101101011010011111100011110", "101110101111110000101010111111001", "101110101011110111010001110010111", "101110101011100000100011001100100", "100000100000101010011100010010100", "111111101010101001000011100100010"], maintainer: "this page's maintainer" }, display: { tempScaleTopC: { c: 46, source: "this page's maintainer", date: "2026-12-09" }, speedBarFullKt: { kt: 50, source: "this page's maintainer", date: "2026-12-04" } }, extras: { pageCount: { endpoint: "https://amelia-m.goatcounter.com/count" } } };

// scripts/soundingsRefreshMain.ts
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";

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

// src/domain/normalize.ts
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

// src/domain/surfaceWindSources.ts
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

// src/domain/stationPairs.ts
var WINDOW_MS = REPORT_WINDOW_MIN * 6e4;

// src/domain/chances.ts
var CHANCE_BINS = [
  { lo: 0, hi: 0 },
  { lo: 1, hi: 9 },
  ...Array.from({ length: 9 }, (_, i) => ({ lo: (i + 1) * 10, hi: i === 8 ? 100 : (i + 1) * 10 + 9 }))
];

// src/domain/windErrors.ts
var RRFS_SAMPLE_ROW = "Open-Meteo RRFS hourly", RRFS_SAMPLED_FROM = "2026-11-24", RRFS_SAMPLE_LABEL = `${RRFS_SAMPLE_ROW}, from ${RRFS_SAMPLED_FROM}`;

// src/domain/soundings.ts
var FT_PER_M = 1 / 0.3048, KT_PER_MS = 3600 / 1852, r1 = (x) => Math.round(x * 10) / 10, iso = (ms) => new Date(ms).toISOString().slice(0, 16) + "Z", num = (s) => {
  let v = Number(s.trim());
  return !Number.isFinite(v) || v === -9999 || v === -8888 ? null : v;
};
function parseIgra(text) {
  let out = [], cur = null;
  for (let line of text.split(`
`)) {
    if (line.startsWith("#")) {
      let station = line.slice(1, 12).trim(), y = Number(line.slice(13, 17)), mo = Number(line.slice(18, 20)), d = Number(line.slice(21, 23)), h = Number(line.slice(24, 26)), rel = line.slice(27, 31).trim(), relH = rel.length === 4 ? Number(rel.slice(0, 2)) : 99, relM = rel.length === 4 ? Number(rel.slice(2, 4)) : 99, day = Date.UTC(y, mo - 1, d), nominalMs = day + (h === 99 ? relH === 99 ? 0 : relH : h) * 36e5, release = null;
      if (relH !== 99) {
        let ms = day + relH * 36e5 + (relM === 99 ? 0 : relM) * 6e4;
        ms - nominalMs > 12 * 36e5 && (ms -= 864e5), nominalMs - ms > 12 * 36e5 && (ms += 864e5), release = relM === 99 ? iso(ms).slice(0, 14) + "00Z" : iso(ms);
      }
      cur = { station, nominal: iso(nominalMs), release, surface: null, levels: [] }, out.push(cur);
      continue;
    }
    if (cur == null || line.length < 15) continue;
    let pPa = num(line.slice(9, 15));
    if (pPa == null || pPa <= 0) continue;
    let spd = num(line.slice(46, 51)), level = {
      p: pPa / 100,
      z: num(line.slice(16, 21)),
      dir: num(line.slice(40, 45)),
      kt: spd == null ? null : r1(spd / 10 * KT_PER_MS)
    };
    cur.levels.push(level), line[1] === "1" && (cur.surface = level);
  }
  return out;
}
function launchHour(s) {
  if (s.release == null) return s.nominal;
  let ms = Date.parse(s.release);
  return iso(Math.round(ms / 36e5) * 36e5);
}
function soundingRecord(s, keepToFt) {
  let lv = [], sfcP = s.surface?.p ?? 1 / 0;
  for (let l of [...s.levels].sort((a, b) => b.p - a.p))
    if (!(l.p > sfcP) && (lv.push([l.p, l.z, l.dir, l.kt]), l.z != null && l.z * FT_PER_M > keepToFt))
      break;
  return {
    src: "sounding",
    st: s.station,
    t: s.nominal,
    rel: s.release,
    hour: launchHour(s),
    sfc: s.surface ? [s.surface.p, s.surface.z] : null,
    lv
  };
}
var standardPressureHpa = (ft) => 1013.25 * (1 - 68756e-10 * ft) ** 5.2559;
function levelsBetween(surfaceFt, topFt, all) {
  let hi = standardPressureHpa(surfaceFt - 1500), lo = standardPressureHpa(topFt + 1500);
  return all.filter((p) => p <= hi && p >= lo).sort((a, b) => b - a);
}
function openMeteoSoundingUrl(lat, lon, start, end, levels) {
  let hourly = levels.flatMap((p) => [`wind_speed_${p}hPa`, `wind_direction_${p}hPa`]).join(",");
  return `https://historical-forecast-api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&start_date=${start}&end_date=${end}&hourly=${hourly}&wind_speed_unit=kn&timezone=GMT`;
}
function forecastRecordsFromOpenMeteo(body, station, levels, hours) {
  let out = [];
  return (body.hourly.time ?? []).forEach((t, i) => {
    let valid = `${String(t)}Z`;
    if (!hours.has(valid)) return;
    let lv = {}, any = !1;
    for (let p of levels) {
      let spd = body.hourly[`wind_speed_${p}hPa`]?.[i], dir = body.hourly[`wind_direction_${p}hPa`]?.[i], v = [typeof spd == "number" ? spd : null, typeof dir == "number" ? dir : null];
      (v[0] != null || v[1] != null) && (any = !0), lv[String(p)] = v;
    }
    any && out.push({ src: "sounding-fc", st: station, valid, grid: `${body.latitude},${body.longitude}`, lv });
  }), out;
}
var keyOf = (r) => r.src === "sounding" ? `s|${r.st}|${r.t}` : `f|${r.st}|${r.valid}`;
function mergeSoundingRecords(kept, more) {
  let by = /* @__PURE__ */ new Map();
  for (let r of [...kept, ...more]) by.set(keyOf(r), r);
  let when = (r) => Date.parse(r.src === "sounding" ? r.t : r.valid);
  return [...by.values()].sort((a, b) => when(a) - when(b) || a.src.localeCompare(b.src));
}
var recordMonth = (r) => (r.src === "sounding" ? r.t : r.valid).slice(0, 7);
var watchTitle = (name, igraId) => `${name}'s weather balloon is in the archive again (${igraId})`;
function soundingWatch(p) {
  let after = Date.parse(p.lastSounding), newer = p.soundings.map((s) => s.nominal).filter((t) => Date.parse(t) > after).sort();
  if (newer.length === 0) return { open: !1, why: `no ${p.name} sounding after ${p.lastSounding}` };
  let had = p.issues.find((i) => i.title.includes(p.igraId));
  return had ? { open: !1, why: `${newer.length} ${p.name} soundings after ${p.lastSounding}; the issue "${had.title}" is already ${had.state.toLowerCase()}` } : {
    open: !0,
    title: watchTitle(p.name, p.igraId),
    first: newer[0],
    count: newer.length,
    body: [
      `NOAA's IGRA 2 year-to-date file for ${p.name} (${p.igraId}) holds ${newer.length} sounding${newer.length === 1 ? "" : "s"} after ${p.lastSounding}, the last one the config named: the first at ${newer[0]}, the latest at ${newer[newer.length - 1]}.`,
      "",
      "Nothing was changed. Whether the #wind-errors comparison moves back to this station is a person's call, in the drop zone's config (`stations.sounding`). This watch opens no second issue for the station, open or closed."
    ].join(`
`)
  };
}

// src/domain/fetchError.ts
var str = (v) => typeof v == "string" ? v : typeof v == "number" ? String(v) : "";
function oneError(e) {
  if (typeof e != "object" || e === null) return String(e);
  let x = e, message = str(x.message), parts = message ? [message] : [], code = str(x.code);
  code && !message.includes(code) && parts.push(code);
  let address = str(x.address);
  address && !message.includes(address) && parts.push(str(x.port) ? `${address}:${str(x.port)}` : address);
  let host = str(x.hostname);
  host && !message.includes(host) && parts.push(host);
  let inner = Array.isArray(x.errors) ? x.errors.map(oneError).filter((s) => s !== "") : [];
  return parts.length === 0 && inner.length === 0 ? str(x.name) : (inner.length && parts.push(`${parts.length ? "" : `${str(x.name) || "errors"} `}[${inner.join("; ")}]`.trim()), parts.join(" "));
}
function fetchErrorText(e) {
  let levels = [], seen = /* @__PURE__ */ new Set(), at = e;
  for (; at != null && !seen.has(at) && levels.length < 6; ) {
    seen.add(at);
    let text = oneError(at);
    text !== "" && levels.push(text), at = typeof at == "object" ? at.cause : void 0;
  }
  return levels.length ? levels.join(": ") : String(e);
}

// scripts/collectorClient.ts
function clientName(job) {
  return `eloy-jump-weather-data (github.com/amelia-m/eloy-jump-weather-data) ${job}`;
}

// scripts/soundingsRefresh.ts
import { createInflateRaw, inflateRawSync } from "node:zlib";

// src/domain/liveIssue.ts
var CHECKS = {
  "skyParity.live.ts": {
    label: "sky-parity",
    name: "Sky decode parity",
    description: "METAR sky, flight category, or TAF decode disagreed with aviationweather.gov's, or its fetch failed",
    what: "The app's METAR sky parse, its derived flight category, or its TAF group decode (src/domain/normalize.ts, src/domain/taf.ts) disagrees with aviationweather.gov's decoder on today's report, or the fetch of it failed (scripts/skyParity.live.ts)."
  },
  "pilotLinks.live.ts": {
    label: "pilot-links",
    name: "Pilots tab links",
    description: "A Pilots tab deep link, or the Canopy tab\u2019s USPA link, no longer opens what it should",
    what: "A Pilots tab deep link no longer opens what it should (src/config/sources.ts; the Chart Supplement edition is inferred in src/domain/chartSupplement.ts), or the Canopy tab\u2019s link to USPA\u2019s Canopy Risk Quotient page does not (src/config/canopies.ts). The failed test\u2019s name says which (scripts/pilotLinks.live.ts)."
  },
  "simText.live.ts": {
    label: "sim-text",
    name: "SIM text",
    description: "A cited SIM part changed since read, a quote is not in its part, or uspa.org names a new edition",
    what: "A SIM part the app cites or quotes has changed since it was read, a quote on #citations is not in the part it is tied to, uspa.org names a new SIM edition, or a page could not be fetched (scripts/simText.live.ts). Read the part again and update src/config/readingLog.ts."
  }
}, OTHER = {
  label: "live-checks",
  name: "Live checks",
  description: "A live check failed outside the named checks, or the run failed before they started",
  what: "A live check not listed by name failed (vitest.live.config.ts)."
}, CHECK_LABELS = [...Object.values(CHECKS), OTHER].map(
  (c) => ({ label: c.label, description: c.description })
), isTimeoutError = (err) => err instanceof Error && (err.name === "TimeoutError" || /aborted due to timeout/i.test(err.message)), isConnectionReset = (err) => {
  if (!(err instanceof Error)) return !1;
  let cause = err.cause;
  return (cause instanceof Error ? cause.code : void 0) === "ECONNRESET" || /ECONNRESET/.test(err.message);
}, isRetriedFetchError = (err) => isTimeoutError(err) || isConnectionReset(err);

// scripts/liveFetch.ts
var RETRIED_STATUSES = [502, 503, 504];

// scripts/refreshFetch.ts
async function fetchForRefresh(url, init, timeoutMs, doFetch = (u, i) => fetch(u, i), log = (line) => console.log(line)) {
  for (let attempt = 1; ; attempt++)
    try {
      let res = await doFetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) }), body = Buffer.from(await res.arrayBuffer());
      if (attempt < 2 && RETRIED_STATUSES.includes(res.status)) {
        log(`[retry] ${url} answered ${res.status}; trying once more`);
        continue;
      }
      return { ok: res.ok, status: res.status, body };
    } catch (err) {
      if (attempt >= 2 || !isRetriedFetchError(err)) throw err;
      log(`[retry] ${url} ${isConnectionReset(err) ? "connection reset" : `timed out after ${timeoutMs} ms`}; trying once more`);
    }
}
function statusError(answer) {
  let words = answer.body.toString("utf8").replace(/\s+/g, " ").trim().slice(0, 300);
  return new Error(`HTTP ${answer.status}${words ? `: ${words}` : ""}`);
}

// scripts/soundingsRefresh.ts
var IGRA = "https://www.ncei.noaa.gov/data/integrated-global-radiosonde-archive/access", igraYearToDateUrl = (id, year) => `${IGRA}/data-y2d/${id}-data-beg${year}.txt.zip`, igraPeriodOfRecordUrl = (id) => `${IGRA}/data-por/${id}-data.txt.zip`;
function unzipSingle(buf) {
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--)
    if (buf.readUInt32LE(i) === 101010256) {
      end = i;
      break;
    }
  if (end < 0) throw new Error("not a zip: no end of central directory");
  if (buf.readUInt16LE(end + 10) !== 1) throw new Error(`a zip of ${buf.readUInt16LE(end + 10)} files, not one`);
  let cd = buf.readUInt32LE(end + 16);
  if (buf.readUInt32LE(cd) !== 33639248) throw new Error("not a zip: no central directory entry");
  let method = buf.readUInt16LE(cd + 10), size = buf.readUInt32LE(cd + 20), local = buf.readUInt32LE(cd + 42);
  if (buf.readUInt32LE(local) !== 67324752) throw new Error("not a zip: no local header");
  let start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28), data2 = buf.subarray(start, start + size);
  if (method === 0) return data2.toString("latin1");
  if (method === 8) return inflateRawSync(data2).toString("latin1");
  throw new Error(`zip method ${method} is not deflate or stored`);
}
function zipEntry(buf) {
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--)
    if (buf.readUInt32LE(i) === 101010256) {
      end = i;
      break;
    }
  if (end < 0) throw new Error("not a zip: no end of central directory");
  if (buf.readUInt16LE(end + 10) !== 1) throw new Error(`a zip of ${buf.readUInt16LE(end + 10)} files, not one`);
  let cd = buf.readUInt32LE(end + 16);
  if (buf.readUInt32LE(cd) !== 33639248) throw new Error("not a zip: no central directory entry");
  let method = buf.readUInt16LE(cd + 10), size = buf.readUInt32LE(cd + 20), local = buf.readUInt32LE(cd + 42);
  if (buf.readUInt32LE(local) !== 67324752) throw new Error("not a zip: no local header");
  let start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
  if (method !== 0 && method !== 8) throw new Error(`zip method ${method} is not deflate or stored`);
  return { data: buf.subarray(start, start + size), method };
}
async function igraTextFrom(buf, fromDay) {
  let { data: data2, method } = zipEntry(buf), kept = [], keep = !1, rest = "", take = (line) => {
    line.startsWith("#") && (keep = `${line.slice(13, 17)}-${line.slice(18, 20)}-${line.slice(21, 23)}` >= fromDay), keep && line !== "" && kept.push(line);
  }, lines = (chunk) => {
    let parts = (rest + chunk).split(`
`);
    rest = parts.pop() ?? "";
    for (let l of parts) take(l.replace(/\r$/, ""));
  };
  if (method === 0) lines(data2.toString("latin1"));
  else {
    let inflate = createInflateRaw();
    inflate.end(data2);
    for await (let chunk of inflate) lines(chunk.toString("latin1"));
  }
  return take(rest.replace(/\r$/, "")), kept.join(`
`) + `
`;
}
var soundingsFileName = (igraId, month) => `soundings-${igraId}-${month}.jsonl.gz`, SOUNDINGS_FILE = /^soundings-([A-Z0-9]{11})-(\d{4}-\d{2})\.jsonl\.gz$/;
function latestKept(records) {
  let out = null;
  for (let r of records) r.src === "sounding" && (out == null || r.t > out) && (out = r.t);
  return out;
}
function needsPeriodOfRecord(latest, backfillFrom2, nowMs2) {
  let from = latest ?? `${backfillFrom2}T00:00Z`;
  return Date.parse(from) < Date.UTC(new Date(nowMs2).getUTCFullYear(), 0, 1);
}
function forecastRequests(records, nowMs2) {
  let have = new Set(records.filter((r) => r.src === "sounding-fc").map((r) => r.valid)), byWeek = /* @__PURE__ */ new Map();
  for (let r of records) {
    if (r.src !== "sounding") continue;
    let s = r;
    if (have.has(s.hour) || Date.parse(s.hour) > nowMs2 - 2 * 864e5) continue;
    let w = Math.floor(Date.parse(`${s.hour.slice(0, 10)}T00:00:00Z`) / (7 * 864e5));
    byWeek.has(w) || byWeek.set(w, /* @__PURE__ */ new Set()), byWeek.get(w).add(s.hour);
  }
  return [...byWeek.keys()].sort((a, b) => a - b).map((w) => {
    let hours = byWeek.get(w), days = [...hours].map((h) => h.slice(0, 10)).sort();
    return { start: days[0], end: days[days.length - 1], hours };
  });
}
async function fetchIgraFile(url, userAgent, missingIsNone, doFetch, log) {
  let answer = await fetchForRefresh(url, { headers: { "User-Agent": userAgent } }, 3e5, doFetch, log);
  if (answer.status === 404 && missingIsNone) return null;
  if (!answer.ok) throw new Error(`${url}: ${statusError(answer).message}`);
  return answer.body;
}

// scripts/soundingsRefreshMain.ts
var BACKFILL_FROM = "2025-12-01", REQUEST_TIMEOUT_MS = 24e4, RUN_BUDGET_MS = 20 * 6e4, KEEP_ABOVE_TOP_FT = 3e3, PAUSE_MS = 5e3, args = process.argv.slice(2), many = (name) => {
  let i = args.indexOf(name);
  if (i < 0) return [];
  let out = [];
  for (let j = i + 1; j < args.length && !args[j].startsWith("--"); j++) out.push(args[j]);
  return out;
}, one = (name) => many(name)[0], output = (line) => {
  console.log(line), process.env.GITHUB_OUTPUT && appendFileSync(process.env.GITHUB_OUTPUT, `${line}
`);
}, why = fetchErrorText, data = one("--data");
data || (console.error("usage: soundingsRefreshMain.ts --data <dir> [--backfill-from YYYY-MM-DD] [--now ISO] [--igra-file <file> ...] [--issues <json>] [--issue-out <dir>]"), process.exit(2));
var backfillFrom = one("--backfill-from") ?? BACKFILL_FROM, nowMs = one("--now") ? Date.parse(one("--now")) : Date.now(), igraFiles = many("--igra-file"), ua = clientName("soundings");
SOUNDING_COMPARE === null && SOUNDING_WATCH === null && (console.log("this config names no balloon station to compare with or to watch (stations.sounding.compare, .igra): nothing to do"), output("watch_open=false"), process.exit(0));
async function soundingsOf(id, withPeriodOfRecord, fromDay) {
  if (igraFiles.length)
    return igraFiles.flatMap((f) => parseIgra(f.endsWith(".zip") ? unzipSingle(readFileSync(f)) : readFileSync(f, "latin1"))).filter((s) => s.station === id);
  let now = new Date(nowMs), year = now.getUTCFullYear(), yearToDate = [...now.getUTCMonth() === 0 ? [year - 1] : [], year].map((y) => igraYearToDateUrl(id, y)), urls = [...withPeriodOfRecord ? [igraPeriodOfRecordUrl(id)] : [], ...yearToDate], out = [];
  for (let url of urls) {
    let body = await fetchIgraFile(url, ua, yearToDate.includes(url));
    if (body === null) {
      console.log(`${url}: not published (404); no soundings from it`);
      continue;
    }
    for (let s of parseIgra(await igraTextFrom(body, fromDay))) out.push(s);
  }
  return out;
}
var exitCode = 0;
if (SOUNDING_COMPARE !== null) {
  let c = SOUNDING_COMPARE, kept = [], files = existsSync(data) ? readdirSync(data).filter((f) => SOUNDINGS_FILE.exec(f)?.[1] === c.igraId) : [];
  for (let f of files)
    for (let line of gunzipSync(readFileSync(join(data, f))).toString("utf8").split(`
`))
      line.trim() && kept.push(JSON.parse(line));
  let soundings;
  try {
    let latest = latestKept(kept), fromDay = latest != null && latest.slice(0, 10) > backfillFrom ? latest.slice(0, 10) : backfillFrom;
    soundings = await soundingsOf(c.igraId, needsPeriodOfRecord(latest, backfillFrom, nowMs), fromDay);
  } catch (e) {
    console.error(`soundings: ${c.name}'s IGRA file (${c.igraId}) could not be read (${why(e)}); nothing written`), process.exit(1);
  }
  let from = Date.parse(`${backfillFrom}T00:00Z`), fresh = soundings.filter((s) => Date.parse(s.nominal) >= from).map((s) => soundingRecord(s, c.topFt + KEEP_ABOVE_TOP_FT)), records = mergeSoundingRecords(kept, fresh), newSoundings = fresh.filter((r) => !kept.some((k) => k.src === "sounding" && k.t === r.t)).length;
  console.log(`${c.name}: ${soundings.length} soundings read, ${newSoundings} new since ${backfillFrom}`);
  let levels = levelsBetween(c.surfaceFt, c.topFt, OPEN_METEO_ALL_PRESSURE_LEVELS), requests = forecastRequests(records, nowMs);
  if (process.env.SOUNDINGS_FORECAST !== "1" || process.env.GITHUB_ACTIONS !== "true")
    console.log(
      `the forecast half is skipped (it runs only where SOUNDINGS_FORECAST=1 on a GitHub runner): ${requests.length} week${requests.length === 1 ? "" : "s"} of soundings wait for a forecast`
    );
  else {
    let got = 0, asked = 0, timedOut = 0, started = Date.now();
    for (let [i, q] of requests.entries()) {
      if (timedOut >= 2 || Date.now() - started > RUN_BUDGET_MS) {
        console.warn(`Open-Meteo: ${requests.length - i} weeks left for the next run`);
        break;
      }
      i > 0 && await new Promise((r) => setTimeout(r, PAUSE_MS));
      let url = openMeteoSoundingUrl(c.lat, c.lon, q.start, q.end, levels);
      asked += 1;
      try {
        let res = await fetch(url, { headers: { "User-Agent": ua }, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
        if (res.status === 429) {
          console.warn(`Open-Meteo refused ${q.start} to ${q.end} (429: ${(await res.text()).slice(0, 200)}); no more asked this run`);
          break;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        let fc = forecastRecordsFromOpenMeteo(await res.json(), c.igraId, levels, q.hours);
        got += fc.length, timedOut = 0, records = mergeSoundingRecords(records, fc);
      } catch (e) {
        e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError") && (timedOut += 1), console.warn(`Open-Meteo, ${q.start} to ${q.end}: ${why(e)}; asked again next run`);
      }
    }
    console.log(`Open-Meteo: ${got} forecast hours from ${asked} of ${requests.length} requests`);
  }
  mkdirSync(data, { recursive: !0 });
  let byMonth = /* @__PURE__ */ new Map();
  for (let r of records) {
    let m = recordMonth(r);
    byMonth.has(m) || byMonth.set(m, []), byMonth.get(m).push(r);
  }
  for (let [m, rs] of [...byMonth.entries()].sort()) {
    let path = join(data, soundingsFileName(c.igraId, m)), text = rs.map((r) => JSON.stringify(r)).join(`
`) + `
`;
    existsSync(path) && gunzipSync(readFileSync(path)).toString("utf8") === text || (writeFileSync(path, gzipSync(text, { level: 9 })), console.log(`wrote ${path} (${rs.length} records)`));
  }
}
if (SOUNDING_WATCH === null)
  output("watch_open=false");
else {
  let w = SOUNDING_WATCH, issuesFile = one("--issues"), issues = issuesFile ? JSON.parse(readFileSync(issuesFile, "utf8")) : [];
  try {
    let decision = soundingWatch({ soundings: await soundingsOf(w.igraId, !1, w.lastSounding.slice(0, 10)), lastSounding: w.lastSounding, issues, igraId: w.igraId, name: w.name });
    if (decision.open) {
      let out = one("--issue-out");
      out && (mkdirSync(out, { recursive: !0 }), writeFileSync(join(out, "title.txt"), decision.title), writeFileSync(join(out, "body.md"), decision.body + `
`)), console.log(`watch: ${decision.count} ${w.name} soundings after ${w.lastSounding}, the first at ${decision.first}`), output("watch_open=true");
    } else
      console.log(`watch: ${decision.why}`), output("watch_open=false");
  } catch (e) {
    console.error(`watch: ${w.name}'s IGRA file (${w.igraId}) could not be read (${why(e)})`), output("watch_open=false"), exitCode = 1;
  }
}
process.exit(exitCode);
export {
  BACKFILL_FROM
};
