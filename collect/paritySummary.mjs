// Built by dirt-dive's scripts/collectorBundle.ts for Skydive Arizona. Do not edit here: rebuild there.

// <define:__DZ_CONFIG__>
var define_DZ_CONFIG_default = { schema: 1, site: { name: "Skydive Arizona", shortName: "SDAZ", town: "Eloy, AZ", timeZone: "America/Phoenix", referencePoint: { lat: 32.80482, lon: -111.57939, elevation: { ft: 1508, source: "USGS Elevation Point Query Service (epqs.nationalmap.gov), from 1 m data acquired 2021-11-06", date: "2026-12-01" }, source: "this page's maintainer: the middle of the three landing areas, a point for reading data and not a landing area", date: "2026-11-30" }, landingAreas: [{ name: "North Landing Area", lat: 32.80612, lon: -111.58155, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under NORTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "South Landing Area", lat: 32.80328, lon: -111.58002, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under SOUTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "Tunnel Landing Area", lat: 32.80505, lon: -111.57661, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters this under TUNNEL in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }] }, stations: { reporting: { id: "KP08", name: "Coolidge Municipal Airport", lat: 32.936, lon: -111.4265, elevationFt: 1553, feeds: [{ feed: "iem", id: "P08", network: "AZ_ASOS" }, { feed: "nws", id: "KP08", source: "api.weather.gov, asked for the station by name", date: "2026-12-02" }], reportInterval: { minutes: 20, source: "IEM's routine reports over the two days to 2026-12-02: 144, at :00, :20 and :40 of every hour", date: "2026-12-02" }, source: "IEM's AZ_ASOS network list for the position and the elevation; api.weather.gov for the name", date: "2026-12-02" }, nearby: { iemNetwork: "AZ_ASOS", stations: [{ id: "KP08", iemId: "P08", name: "Coolidge" }, { id: "KCGZ", iemId: "CGZ", name: "Casa Grande" }], source: "IEM's AZ_ASOS network list", date: "2026-12-02" }, taf: { stations: [{ id: "KIWA", name: "Phoenix-Mesa Gateway Airport", lat: 33.3078, lon: -111.6555, nwsProductLocation: "IWA" }, { id: "KPHX", name: "Phoenix Sky Harbor International Airport", lat: 33.4343, lon: -112.0116, nwsProductLocation: "PHX" }, { id: "KSDL", name: "Scottsdale Airport", lat: 33.6229, lon: -111.9105, nwsProductLocation: "SDL" }], source: "The nearest three stations with a TAF issued by the NWS; positions from IEM's AZ_ASOS network list, names from api.weather.gov", date: "2026-12-02" }, radar: { id: "KIWA", name: "Phoenix", lat: 33.28916, lon: -111.66999, source: "api.weather.gov: the radar it names for the reference point, and that radar's own entry for the name and position", date: "2026-12-02" }, sounding: { id: "KTUS", name: "Tucson", lat: 32.12, lon: -110.9, launchHoursUtc: [0, 18], igra: { id: "USM00072274", lastSounding: "2026-01-26T00:00Z", source: "NOAA NCEI's IGRA 2 station list for the identifier; its year-to-date file for Tucson for the last sounding (51 in January 2026, none after)", date: "2026-12-16" }, compare: { igraId: "USM00072376", name: "Flagstaff", lat: 35.23, lon: -111.8216, elevationFt: 7149, source: "NOAA NCEI's IGRA 2 station list (igra2-station-list.txt) for the identifier, the position, and the elevation, 2,179.0 m; the year-to-date file for its launches, about 60 a month at 00Z and 18Z, some 12Z, through 2026-12-13", date: "2026-12-18" }, source: "IEM's RAOB network list for the identifier and position; the launch hours from IEM's archive, which holds 00Z soundings throughout and 18Z from 2024", date: "2026-12-04" } }, jumping: { exitAltitudes: { highest: { ftAgl: 13e3, source: "Skydive Arizona's tandem skydiving page, which gives the figure as above ground level", date: "2026-12-02", url: "https://www.skydiveaz.com/tandem-skydiving/" } }, aircraft: [{ type: "Twin Otter", jumpRunAirspeed: { lowKt: 80, source: "DiverDriver, DHC-6 Twin Otter page", date: "2026-12-04", url: "https://diverdriver.com/dehavilland-twin-otter/" }, source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Skyvan", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "DC-3", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Beech-18", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Huey", source: "Skydive Arizona's Christmas Boogie event page", date: "2026-12-02", url: "https://www.skydiveaz.com/event/christmas-boogie/" }], source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, limits: { noneFound: { source: "a search of Skydive Arizona's website made for this page", date: "2026-12-01" } }, hazards: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/known-landing-hazards.pdf", documentDate: "2014-01-14", cases: [{ heading: "All wind conditions" }, { heading: "With light or calm winds, or direct cross wind in the North Landing Area" }, { heading: "With winds from the south or southwest in the North and South Landing Areas" }, { heading: "With winds from the north in the North Landing Area" }, { heading: "With winds from the northeast or east in the North and South Landing Areas" }], source: "Skydive Arizona: Known Landing Hazards", date: "2026-12-02" }, links: [{ label: "Facilities", url: "https://www.skydiveaz.com/facilities/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Lodging", url: "https://www.skydiveaz.com/lodging/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Local business partners", url: "https://www.skydiveaz.com/business-partners/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Swoop pond requirements card", url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/Swoop-Pond-Requirements.pdf", source: "this page's maintainer", date: "2026-12-04" }, { label: "Bent Prop Saloon", url: "https://www.skydiveaz.com/bent-prop-saloon/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Bent Prop Saloon menu", url: "https://www.skydiveaz.com/BentProp%20Main%20Menu%20PROOF.pdf", source: "this page's maintainer", date: "2026-11-30" }, { label: "Gear store", url: "https://www.skydiveaz.com/gear-store/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Live Manifest", url: "https://arizona.reservations.dizio.app/loadcall", show: "dashboard", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS tools", url: "https://axis.tools/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Online waiver", url: "https://app.cleverwaiver.com/render/templateByRefId/609001cb6af1a8f33f130036", source: "this page's maintainer", date: "2026-11-30" }, { label: "Upcoming events", url: "https://www.skydiveaz.com/events/", source: "this page's maintainer", date: "2026-11-30" }, { label: "SkyVenture Arizona (wind tunnel)", url: "https://skyventureaz.com/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: experienced flyers", url: "https://skyventureaz.com/experienced-flyers/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: coaching", url: "https://skyventureaz.com/coaching/", source: "this page's maintainer", date: "2026-12-04" }, { label: "AXIS Flight School", url: "https://www.axisflightschool.com/", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS Pathfinder badge criteria", url: "https://www.axisflightschool.com/documents/AXIS%20Pathfinder%20Badge%20Earning%20Criteria.pdf", source: "this page's maintainer", date: "2026-11-30" }], nearby: [{ label: "Rccm Foodtown IGA Market", url: "https://www.iga.com/find-a-store", lat: 32.749554, lon: -111.54872, road: { mi: 5.4, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "IGA's store list (iga.com/find-a-store), read 2026-12-04", date: "2026-12-04" }, { label: "Sun Life Health, Eloy: pharmacy", url: "https://www.sunlifehealth.org/location/eloy/", lat: 32.751034, lon: -111.552043, road: { mi: 5.2, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Sun Life Health's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Exceptional Community Hospital, Eloy", url: "https://ehc24.com/eloy/", lat: 32.7363575, lon: -111.5487491, road: { mi: 6.1, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Exceptional Community Hospital's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Banner Casa Grande Medical Center", url: "https://www.bannerhealth.com/locations/casa-grande/banner-casa-grande-medical-center", lat: 32.879641, lon: -111.710022, road: { mi: 14.6, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Banner Health's Casa Grande page, its address read there in a browser 2026-12-04", date: "2026-12-04" }], page: { title: "Eloy Jump Weather (unofficial)", heading: "Eloy Jump Weather (unofficial)", disclaimerNames: "Skydive Arizona", beta: "In beta: this page is new and still being built and checked. Expect changes, and gaps.", statement: "Unofficial: not run by, affiliated with or approved by Skydive Arizona. Their staff, briefings and posted rules always come first.", url: "https://amelia-m.github.io/eloy-jump-weather/", qrRows: ["111111100010110011011001001111111", "100000100100011101000010001000001", "101110101011110111100110101011101", "101110101001101010010001101011101", "101110101011010100100111101011101", "100000101000111110000100101000001", "111111101010101010101010101111111", "000000001111101100010111100000000", "101111100010111101000000101111100", "010111000100101010111001001101111", "110000101011000110100010110010110", "011000001000101110001110010011101", "101001101110100100101011010111001", "100011010101011110011011001001111", "010101101000010001101110011011110", "101111001011100010100110011001100", "110010110011000001101010110110001", "110110000000010011111101001101101", "111011111000001111001000000110110", "111000010011111011100100010111110", "010111111000100010011010110011011", "100100010001001101111001011001001", "101000110100100111001110100001110", "100011001001110100101110110011100", "100100101010011101010001111111010", "000000001000111000111100100010101", "111111100001110110101111101010100", "100000101101011010011111100011110", "101110101111110000101010111111001", "101110101011110111010001110010111", "101110101011100000100011001100100", "100000100000101010011100010010100", "111111101010101001000011100100010"], maintainer: "this page's maintainer" }, display: { tempScaleTopC: { c: 46, source: "this page's maintainer", date: "2026-12-09" }, speedBarFullKt: { kt: 50, source: "this page's maintainer", date: "2026-12-04" } }, extras: { pageCount: { endpoint: "https://amelia-m.goatcounter.com/count" } } };

// scripts/paritySummary.ts
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

// src/domain/extent.ts
function extent(values) {
  if (values.length === 0) return null;
  let min = values[0], max = values[0];
  for (let v of values)
    v < min && (min = v), v > max && (max = v);
  return { min, max };
}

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
var OWN_SAMPLE_WITHIN_MI = 5;

// src/domain/paritySummary.ts
function ownParityRecords(records2, near, station) {
  let nearHere = (dz) => {
    let [a, b] = (dz ?? "").split(",").map(Number);
    return Number.isFinite(a) && Number.isFinite(b) && haversineMiles(near.lat, near.lon, a, b) <= OWN_SAMPLE_WITHIN_MI;
  };
  return records2.filter((r) => {
    if (r.kind === "schulze" || r.dz != null) return nearHere(r.dz);
    let named = r.theirRaw?.trim().split(/\s+/)[0];
    return !named || !/^[A-Z0-9]{4}$/.test(named) || named === station;
  });
}
function median(xs) {
  if (xs.length === 0) return null;
  let s = [...xs].sort((a, b) => a - b), mid = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}
function percentile(xs, p) {
  if (xs.length === 0) return null;
  let s = [...xs].sort((a, b) => a - b), rank = Math.min(s.length, Math.max(1, Math.ceil(p * s.length)));
  return s[rank - 1];
}
var round1 = (n) => n == null ? null : Math.round(n * 10) / 10, round2 = (n) => Math.round(n * 100) / 100;
function spreadOf(deltas) {
  if (deltas.length === 0) return null;
  let abs = deltas.map((d) => Math.abs(d)), sum = (xs) => xs.reduce((a, b) => a + b, 0);
  return {
    n: deltas.length,
    meanAbs: round2(sum(abs) / abs.length),
    medianAbs: round2(median(abs)),
    p90Abs: round2(percentile(abs, 0.9)),
    minAbs: round2(extent(abs).min),
    maxAbs: round2(extent(abs).max),
    mean: round2(sum(deltas) / deltas.length)
  };
}
function timeGapGroups(records2) {
  let aloft = (rows) => rows.filter((r) => r.ft > 0), group = (key, rowSets) => {
    let rows = rowSets.flatMap(aloft);
    return {
      key,
      runs: rowSets.filter((set) => aloft(set).length > 0).length,
      dir: spreadOf(rows.map((r) => r.dDir)),
      spd: spreadOf(rows.map((r) => r.dSpd))
    };
  }, aligned = records2.filter((r) => !r.error && r.aligned != null);
  return [
    group(
      "same-hour-same-run",
      aligned.filter((r) => r.rawMismatch === !1).map((r) => r.aligned.rows)
    ),
    group(
      "same-hour-different-run",
      aligned.filter((r) => r.rawMismatch === !0).map((r) => r.aligned.rows)
    ),
    group(
      "one-hour-apart",
      records2.filter((r) => !r.error && r.unaligned?.hoursDiffer && r.unaligned.rows != null).map((r) => r.unaligned.rows)
    )
  ];
}
function spreads(runs) {
  let byFt = /* @__PURE__ */ new Map(), over10 = 0, over3 = 0, within1 = 0;
  for (let rows of runs) {
    let worstDir = 0, worstSpd = 0;
    for (let row of rows) {
      let cell = byFt.get(row.ft) ?? { dir: [], spd: [] };
      cell.dir.push(row.dDir), cell.spd.push(row.dSpd), byFt.set(row.ft, cell), worstDir = Math.max(worstDir, Math.abs(row.dDir)), worstSpd = Math.max(worstSpd, Math.abs(row.dSpd));
    }
    worstDir > 10 && (over10 += 1), worstSpd > 3 && (over3 += 1), rows.length > 0 && worstDir <= 1 && worstSpd <= 1 && (within1 += 1);
  }
  return { byAltitude: [...byFt.entries()].sort((a, b) => a[0] - b[0]).map(([ft, c]) => ({ ft, n: c.dir.length, dir: spreadOf(c.dir), spd: spreadOf(c.spd) })), over10, over3, within1 };
}
function overCauses(runs, key, limit) {
  let out2 = { surfaceOnly: 0, newerRun: 0, sameRunAloft: 0, unjudgedAloft: 0 };
  for (let r of runs) {
    let over = (r.aligned?.rows ?? []).filter((row) => Math.abs(row[key]) > limit);
    over.length !== 0 && (over.every((row) => row.ft === 0) ? out2.surfaceOnly += 1 : r.rawMismatch === !0 ? out2.newerRun += 1 : r.rawMismatch === !1 ? out2.sameRunAloft += 1 : out2.unjudgedAloft += 1);
  }
  return out2;
}
function summarizeParity(records2, now, timeZone) {
  let times = records2.map((r) => Date.parse(r.at)).filter((t) => Number.isFinite(t)), timeSpan = extent(times), from = timeSpan ? new Date(timeSpan.min).toISOString() : null, to = timeSpan ? new Date(timeSpan.max).toISOString() : null, schulze = records2.filter((r) => r.kind === "schulze"), readable = schulze.filter((r) => !r.error), aligned = readable.filter((r) => r.aligned != null), byAltitude = spreads(aligned.map((r) => r.aligned.rows)).byAltitude, dirCauses = overCauses(aligned, "dDir", 10), spdCauses = overCauses(aligned, "dSpd", 3), sum = (c) => c.surfaceOnly + c.newerRun + c.sameRunAloft + c.unjudgedAloft, over10 = sum(dirCauses), over3 = sum(spdCauses), hisWayLogged = readable.filter((r) => r.asSchulze != null), hisWayRuns = hisWayLogged.filter((r) => r.asSchulze.rows.length > 0), hisWay = spreads(hisWayRuns.map((r) => r.asSchulze.rows)), unalignedRuns = readable.filter((r) => r.unaligned != null), differed = unalignedRuns.filter((r) => r.unaligned.hoursDiffer), differMax = differed.map((r) => r.unaligned.maxDir).filter((x) => x != null), judged = readable.filter((r) => r.rawMismatch != null), groundRuns = readable.filter((r) => groundKt(r) != null), ground = groundRuns.map((r) => groundKt(r)), ratios = ground.filter((g) => g.ours > 0).map((g) => g.theirs / g.ours), rrfs = rrfsSummary(readable), usair = records2.filter((r) => r.kind === "usairnet"), usairReadable = usair.filter((r) => !r.error && r.fields != null), sameRuns = usairReadable.filter((r) => r.sameReport === !0), diffRuns = usairReadable.filter((r) => r.sameReport === !1), arrival = arrivalLags(usair);
  return {
    generatedAt: new Date(now).toISOString(),
    from,
    to,
    schulze: {
      runs: schulze.length,
      unreadable: schulze.length - readable.length,
      aligned: aligned.length,
      byAltitude,
      ...hisWayLogged.length > 0 ? {
        asSchulze: {
          runs: hisWayRuns.length,
          notBuilt: hisWayLogged.length - hisWayRuns.length,
          byAltitude: hisWay.byAltitude,
          runsAllWithin1: hisWay.within1,
          runsWithRowOver10Deg: hisWay.over10,
          runsWithRowOver3Kt: hisWay.over3
        }
      } : {},
      runsWithRowOver10Deg: over10,
      runsWithRowOver3Kt: over3,
      overCauses: { dir: dirCauses, spd: spdCauses },
      unaligned: {
        runs: unalignedRuns.length,
        hoursDiffered: differed.length,
        medianMaxDirWhenDiffer: median(differMax),
        p90MaxDirWhenDiffer: percentile(differMax, 0.9)
      },
      rawMismatch: { judged: judged.length, mismatched: judged.filter((r) => r.rawMismatch).length },
      ground: {
        n: ground.length,
        medianOurKt: round1(median(ground.map((g) => g.ours))),
        medianTheirKt: round1(median(ground.map((g) => g.theirs))),
        medianRatio: ratios.length ? Math.round(median(ratios) * 100) / 100 : null
      },
      groundByLocalHour: groundByLocalHour(groundRuns, timeZone),
      groundByLocalDay: groundByLocalDay(groundRuns, timeZone),
      byTimeGap: timeGapGroups(schulze),
      ...rrfs ? { rrfs } : {}
    },
    usairnet: {
      runs: usair.length,
      unreadable: usair.length - usairReadable.length,
      sameReport: sameRuns.length,
      fieldsSameReport: fieldTable(sameRuns),
      fieldsDifferentReport: fieldTable(diffRuns),
      // Runs from before the dashboard read IEM (2026-09-29), LSPC's alone:
      // a drop zone whose comparison began since has none, and no section.
      ...usairReadable.some((r) => r.ourSource == null) ? { timing: timingOf(diffRuns.filter((r) => r.ourSource == null)) } : {},
      timingSinceIem: timingOf(diffRuns.filter((r) => r.ourSource != null)),
      feeds: {
        iem: usairReadable.filter((r) => r.ourSource === "iem").length,
        nws: usairReadable.filter((r) => r.ourSource === "nws").length
      },
      // Only where two samples bracketed a report's arrival: the two-minute
      // sampler's cycles (LSPC's, 2026-09-30 to 10-05). Runs hours apart
      // time none, and then there is no section to draw.
      ...arrival.some((a) => a.reports > 0) ? { arrival } : {},
      outages: outagesOf(usair)
    }
  };
}
var DEFAULT_RUN_DOMAIN = "ncep_hrrr_conus";
function hoursRange(hours) {
  let span = extent(hours);
  return span ? { n: hours.length, min: round1(span.min), median: round1(median(hours)), max: round1(span.max) } : null;
}
var hoursBetween = (from, to) => {
  let a = from ? Date.parse(from) : NaN, b = to ? Date.parse(to) : NaN;
  return Number.isFinite(a) && Number.isFinite(b) ? (b - a) / 36e5 : null;
};
function rrfsSummary(readable) {
  let logged = readable.filter((r) => r.rrfs != null);
  if (logged.length === 0) return null;
  let compared = logged.filter((r) => (r.rrfs.rows?.length ?? 0) > 0), sp = spreads(compared.map((r) => r.rrfs.rows)), times = extent(compared.map((r) => Date.parse(r.at)).filter(Number.isFinite)), sampleCounts = compared.map((r) => r.rrfs.samples).filter((n) => n != null), sampleSpan = extent(sampleCounts), ages = (start, end) => hoursRange(compared.map((r) => hoursBetween(start(r), end(r))).filter((h) => h != null)), clouds = compared.map((r) => r.rrfs.cloud).filter((c) => c != null), cloudDiff = (band) => spreadOf(clouds.map((c) => c.rrfs[band] != null && c.default[band] != null ? c.rrfs[band] - c.default[band] : null).filter((d) => d != null));
  return {
    runs: logged.length,
    compared: compared.length,
    from: times ? new Date(times.min).toISOString() : null,
    to: times ? new Date(times.max).toISOString() : null,
    byAltitude: sp.byAltitude,
    runsAllWithin1: sp.within1,
    runsWithRowOver10Deg: sp.over10,
    runsWithRowOver3Kt: sp.over3,
    samples: sampleSpan ? { min: sampleSpan.min, max: sampleSpan.max } : null,
    runAgeH: ages((r) => r.rrfs.run?.init, (r) => r.at),
    defaultRunAgeH: ages((r) => r.omRuns?.[DEFAULT_RUN_DOMAIN]?.init, (r) => r.at),
    availAfterH: ages((r) => r.rrfs.run?.init, (r) => r.rrfs.run?.avail),
    cloud: { n: clouds.length, total: cloudDiff("total"), low: cloudDiff("low") }
  };
}
function validHourOf(r) {
  let at = Date.parse(r.at), hh = r.appHour ? Number.parseInt(r.appHour, 10) : Number.NaN;
  if (!Number.isFinite(hh)) return at;
  let day = Math.floor(at / DAY_MS) * DAY_MS;
  return [day - DAY_MS, day, day + DAY_MS].map((d) => d + hh * 36e5).reduce((best, c) => Math.abs(c - at) < Math.abs(best - at) ? c : best);
}
var DAY_MS = 864e5, localHour = (ms, timeZone) => Number(
  new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23" }).format(
    new Date(ms)
  )
);
function groundKt(r) {
  let ours = r.ground?.ourShownKt ?? (r.ground?.ourKt != null ? Math.round(r.ground.ourKt) : null), theirs = r.ground?.theirKt;
  return ours == null || theirs == null ? null : { ours, theirs };
}
function groundByLocalHour(records2, timeZone) {
  let bands = Array.from({ length: 8 }, () => ({ ours: [], theirs: [], gaps: [] }));
  for (let r of records2) {
    let g = groundKt(r);
    if (g == null) continue;
    let { ours, theirs } = g, t = validHourOf(r);
    if (!Number.isFinite(t)) continue;
    let band = bands[Math.floor(localHour(t, timeZone) / 3)];
    band.ours.push(ours), band.theirs.push(theirs), band.gaps.push(theirs - ours);
  }
  return bands.map((b, i) => ({
    fromHour: i * 3,
    runs: b.ours.length,
    medianOurKt: round1(median(b.ours)),
    medianTheirKt: round1(median(b.theirs)),
    medianGapKt: round1(median(b.gaps))
  }));
}
var localDate = (ms, timeZone) => new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(
  new Date(ms)
);
function groundByLocalDay(records2, timeZone) {
  let days = /* @__PURE__ */ new Map();
  for (let r of records2) {
    let g = groundKt(r);
    if (g == null) continue;
    let { ours, theirs } = g, t = validHourOf(r);
    if (!Number.isFinite(t)) continue;
    let key = localDate(t, timeZone), day = days.get(key) ?? { ours: [], theirs: [], gaps: [] };
    day.ours.push(ours), day.theirs.push(theirs), day.gaps.push(theirs - ours), days.set(key, day);
  }
  return [...days.entries()].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0).map(([date, d]) => ({
    date,
    runs: d.ours.length,
    medianOurKt: round1(median(d.ours)),
    medianTheirKt: round1(median(d.theirs)),
    medianGapKt: round1(median(d.gaps))
  }));
}
function outagesOf(records2) {
  let theirSide = (r) => r.error?.startsWith("usairnet:") ?? !1, samples = records2.map((r) => ({ r, at: Date.parse(r.at) })).filter((x) => Number.isFinite(x.at)).sort((a, b) => a.at - b.at), stretches = [], open = null, lastAt = Number.NEGATIVE_INFINITY;
  for (let { r, at } of samples) {
    let joined = at - lastAt <= MAX_ARRIVAL_BRACKET_MIN * 6e4;
    if (lastAt = at, !theirSide(r)) {
      open = null;
      continue;
    }
    open && joined ? (open.to = at, open.samples += 1) : (open = { from: at, to: at, samples: 1 }, stretches.push(open));
  }
  let longest = stretches.reduce(
    (best, x) => best == null || x.to - x.from > best.to - best.from ? x : best,
    null
  );
  return {
    theirs: records2.filter(theirSide).length,
    ours: records2.filter((r) => r.error != null && !theirSide(r)).length,
    stretches: stretches.length,
    longest: longest && {
      from: new Date(longest.from).toISOString(),
      to: new Date(longest.to).toISOString(),
      samples: longest.samples
    }
  };
}
function timingOf(diffRuns) {
  let timed = diffRuns.filter((r) => typeof r.obsGapMin == "number"), behind = timed.filter((r) => r.obsGapMin < 0), listHadIt = (r) => r.nwsNewestAt != null && r.ourObsAt != null && Date.parse(r.nwsNewestAt) > Date.parse(r.ourObsAt);
  return {
    mismatched: diffRuns.length,
    timed: timed.length,
    dashboardNewer: timed.filter((r) => r.obsGapMin > 0).length,
    usairnetNewer: behind.length,
    gapMin: spreadOf(timed.map((r) => r.obsGapMin)),
    dashboardBehindNwsListHadIt: behind.filter(listHadIt).length,
    dashboardBehindNwsListLacked: behind.filter((r) => r.nwsNewestAt != null && !listHadIt(r)).length
  };
}
var ARRIVAL_TIME = {
  rawFile: (r) => r.rawFileObsAt,
  iem: (r) => r.iemObsAt,
  usairnet: (r) => r.theirObsAt,
  nwsList: (r) => r.nwsNewestAt,
  nwsLatest: (r) => r.ourSource != null ? r.nwsObsAt : r.ourObsAt
}, MAX_ARRIVAL_BRACKET_MIN = 5;
function firstAfter(sorted, x) {
  let lo = 0, hi = sorted.length;
  for (; lo < hi; ) {
    let mid = lo + hi >> 1;
    sorted[mid] <= x ? lo = mid + 1 : hi = mid;
  }
  return lo;
}
function arrivalLags(records2) {
  let samples = records2.filter((r) => !r.error && typeof r.at == "string").map((r) => ({ r, at: Date.parse(r.at) })).filter((x) => Number.isFinite(x.at)).sort((a, b) => a.at - b.at), sources = Object.keys(ARRIVAL_TIME), known = /* @__PURE__ */ new Set();
  for (let { r } of samples)
    for (let source of sources) {
      let t = ARRIVAL_TIME[source](r), ms = t ? Date.parse(t) : NaN;
      Number.isFinite(ms) && known.add(ms);
    }
  let reportTimes = [...known].sort((a, b) => a - b);
  return sources.map((source) => {
    let seen2 = samples.map(({ r, at }) => {
      let t = ARRIVAL_TIME[source](r);
      return { at, obs: t ? Date.parse(t) : NaN };
    }).filter((x) => Number.isFinite(x.obs)), lags = [];
    for (let i = 1; i < seen2.length; i++) {
      let prev = seen2[i - 1], cur = seen2[i];
      if (!(cur.obs <= prev.obs) && !(cur.at - prev.at > MAX_ARRIVAL_BRACKET_MIN * 6e4))
        for (let k = firstAfter(reportTimes, prev.obs); k < reportTimes.length && reportTimes[k] <= cur.obs; k++)
          lags.push(Math.round((cur.at - reportTimes[k]) / 6e4));
    }
    return { source, reports: lags.length, lagMin: spreadOf(lags) };
  });
}
var FIELD_SINCE_VERSION = {
  "temperature \xB0F": 2,
  clouds: 2,
  "wind dir \xB0": 3,
  "visibility mi": 3,
  "sunrise (min past midnight)": 3,
  "sunset (min past midnight)": 3
};
function fieldTable(runs) {
  let fieldMap = /* @__PURE__ */ new Map();
  for (let r of runs)
    for (let f of r.fields ?? []) {
      if ((r.v ?? 1) < (FIELD_SINCE_VERSION[f.name] ?? 1)) continue;
      let c = fieldMap.get(f.name) ?? { n: 0, agree: 0, deltas: [] };
      c.n += 1, f.same && (c.agree += 1), typeof f.delta == "number" && Number.isFinite(f.delta) && c.deltas.push(f.delta), fieldMap.set(f.name, c);
    }
  return [...fieldMap.entries()].map(([name, c]) => ({ name, n: c.n, agree: c.agree, spread: spreadOf(c.deltas) }));
}
function parityLineRecords(text) {
  let out2 = [];
  for (let raw of text.split(`
`)) {
    let i = raw.indexOf("@@parity ");
    if (!(i < 0))
      try {
        let obj = JSON.parse(raw.slice(i + 9));
        (obj.kind === "schulze" || obj.kind === "usairnet") && typeof obj.at == "string" && out2.push({ record: obj, line: raw.slice(i).trimEnd() });
      } catch {
      }
  }
  return out2;
}
function parseParityLines(text) {
  return parityLineRecords(text).map((x) => x.record);
}
var parityRecordKey = (r) => `${r.kind}|${r.at}`;
var isParityMonthArchive = (name) => /^parity-\d{4}-\d{2}\.jsonl\.gz$/.test(name);
function sameSummaryApartFromGeneratedAt(written, next) {
  let prev;
  try {
    prev = JSON.parse(written);
  } catch {
    return !1;
  }
  if (typeof prev != "object" || prev === null || Array.isArray(prev)) return !1;
  let apart = (o) => {
    let copy = JSON.parse(JSON.stringify(o));
    return delete copy.generatedAt, JSON.stringify(copy);
  };
  return apart(prev) === apart(next);
}

// src/domain/radarGeo.ts
function radarImageFraction(lat, lon, radar, georef) {
  let centreLat = radar.lat + georef.centreLatOffsetDeg, x = 0.5 + (((lon - radar.lon + 180) % 360 + 360) % 360 - 180) / georef.spanDeg, y = 0.5 - (lat - centreLat) / georef.spanDeg;
  return x < 0 || x > 1 || y < 0 || y > 1 || y < georef.barTopFrac || y > georef.barBottomFrac ? null : { x, y };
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

// src/config/windsAloftLevels.ts
var WINDS_ALOFT_LEVELS_AGL = [
  0,
  500,
  ...Array.from({ length: 13 }, (_, i) => (i + 1) * 1e3)
];

// src/config/site.ts
function siteFrom(config) {
  let { site, stations } = config, station = stations.reporting, iem = station.feeds.find((f) => f.feed === "iem"), nws = station.feeds.find((f) => f.feed === "nws");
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
      id: station.id,
      ...iem ? { iemId: iem.id, iemNetwork: iem.network } : {},
      ...nws ? { nwsId: nws.id } : {},
      name: station.name,
      lat: station.lat,
      lon: station.lon,
      elevationFt: station.elevationFt,
      ...station.reportInterval ? { reportIntervalMin: station.reportInterval.minutes } : {}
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

// scripts/paritySummary.ts
var args = process.argv.slice(2), thisDz = args.includes("--this-dz"), valueOf = (flag) => {
  let i = args.indexOf(flag);
  if (!(i < 0))
    return (!args[i + 1] || args[i + 1].startsWith("--")) && (console.error(`paritySummary: ${flag} needs a value`), process.exit(2)), args[i + 1];
}, archiveDir = valueOf("--archive-dir"), out = valueOf("--out"), valued = /* @__PURE__ */ new Set(["--archive-dir", "--out"]), files = args.filter((a, i) => a !== "--this-dz" && !valued.has(a) && !valued.has(args[i - 1]));
archiveDir && files.push(...readdirSync(archiveDir).filter(isParityMonthArchive).sort().map((f) => join(archiveDir, f)));
var read = (f) => {
  let buf = readFileSync(f);
  return (f.endsWith(".gz") ? gunzipSync(buf) : buf).toString("utf8");
}, records = [];
for (let file of files)
  records.push(...parseParityLines(read(file)));
var mine = thisDz ? ownParityRecords(records, SITE.dz, SITE.metarStation.id) : records;
thisDz && mine.length < records.length && console.error(`${records.length - mine.length} records from another drop zone left out`);
var seen = /* @__PURE__ */ new Set(), unique = mine.filter((r) => {
  let key = parityRecordKey(r);
  return seen.has(key) ? !1 : (seen.add(key), !0);
}), summary = summarizeParity(unique, Date.now(), SITE.timeZone);
out ? unique.length === 0 ? console.log(`no comparison records in ${files.length} files; ${out} not written`) : existsSync(out) && sameSummaryApartFromGeneratedAt(readFileSync(out, "utf8"), summary) ? console.log(`${out} unchanged apart from generatedAt (${unique.length} records); not written`) : (writeFileSync(out, JSON.stringify(summary, null, 2) + `
`), console.log(`wrote ${out} from ${unique.length} records in ${files.length} files`)) : process.stdout.write(JSON.stringify(summary, null, 2) + `
`);
