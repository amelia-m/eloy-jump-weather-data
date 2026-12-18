// Built by dirt-dive's scripts/collectorBundle.ts for Skydive Arizona. Do not edit here: rebuild there.

// <define:__DZ_CONFIG__>
var define_DZ_CONFIG_default = { schema: 1, site: { name: "Skydive Arizona", shortName: "SDAZ", town: "Eloy, AZ", timeZone: "America/Phoenix", referencePoint: { lat: 32.80482, lon: -111.57939, elevation: { ft: 1508, source: "USGS Elevation Point Query Service (epqs.nationalmap.gov), from 1 m data acquired 2021-11-06", date: "2026-12-01" }, source: "this page's maintainer: the middle of the three landing areas, a point for reading data and not a landing area", date: "2026-11-30" }, landingAreas: [{ name: "North Landing Area", lat: 32.80612, lon: -111.58155, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under NORTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "South Landing Area", lat: 32.80328, lon: -111.58002, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under SOUTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "Tunnel Landing Area", lat: 32.80505, lon: -111.57661, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters this under TUNNEL in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }] }, stations: { reporting: { id: "KP08", name: "Coolidge Municipal Airport", lat: 32.936, lon: -111.4265, elevationFt: 1553, feeds: [{ feed: "iem", id: "P08", network: "AZ_ASOS" }, { feed: "nws", id: "KP08", source: "api.weather.gov, asked for the station by name", date: "2026-12-02" }], reportInterval: { minutes: 20, source: "IEM's routine reports over the two days to 2026-12-02: 144, at :00, :20 and :40 of every hour", date: "2026-12-02" }, source: "IEM's AZ_ASOS network list for the position and the elevation; api.weather.gov for the name", date: "2026-12-02" }, nearby: { iemNetwork: "AZ_ASOS", stations: [{ id: "KP08", iemId: "P08", name: "Coolidge" }, { id: "KCGZ", iemId: "CGZ", name: "Casa Grande" }], source: "IEM's AZ_ASOS network list", date: "2026-12-02" }, taf: { stations: [{ id: "KIWA", name: "Phoenix-Mesa Gateway Airport", lat: 33.3078, lon: -111.6555, nwsProductLocation: "IWA" }, { id: "KPHX", name: "Phoenix Sky Harbor International Airport", lat: 33.4343, lon: -112.0116, nwsProductLocation: "PHX" }, { id: "KSDL", name: "Scottsdale Airport", lat: 33.6229, lon: -111.9105, nwsProductLocation: "SDL" }], source: "The nearest three stations with a TAF issued by the NWS; positions from IEM's AZ_ASOS network list, names from api.weather.gov", date: "2026-12-02" }, radar: { id: "KIWA", name: "Phoenix", lat: 33.28916, lon: -111.66999, source: "api.weather.gov: the radar it names for the reference point, and that radar's own entry for the name and position", date: "2026-12-02" }, sounding: { id: "KTUS", name: "Tucson", lat: 32.12, lon: -110.9, launchHoursUtc: [0, 18], igra: { id: "USM00072274", lastSounding: "2026-01-26T00:00Z", source: "NOAA NCEI's IGRA 2 station list for the identifier; its year-to-date file for Tucson for the last sounding (51 in January 2026, none after)", date: "2026-12-16" }, compare: { igraId: "USM00072376", name: "Flagstaff", lat: 35.23, lon: -111.8216, elevationFt: 7149, source: "NOAA NCEI's IGRA 2 station list (igra2-station-list.txt) for the identifier, the position, and the elevation, 2,179.0 m; the year-to-date file for its launches, about 60 a month at 00Z and 18Z, some 12Z, through 2026-12-13", date: "2026-12-18" }, source: "IEM's RAOB network list for the identifier and position; the launch hours from IEM's archive, which holds 00Z soundings throughout and 18Z from 2024", date: "2026-12-04" } }, jumping: { exitAltitudes: { highest: { ftAgl: 13e3, source: "Skydive Arizona's tandem skydiving page, which gives the figure as above ground level", date: "2026-12-02", url: "https://www.skydiveaz.com/tandem-skydiving/" } }, aircraft: [{ type: "Twin Otter", jumpRunAirspeed: { lowKt: 80, source: "DiverDriver, DHC-6 Twin Otter page", date: "2026-12-04", url: "https://diverdriver.com/dehavilland-twin-otter/" }, source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Skyvan", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "DC-3", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Beech-18", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Huey", source: "Skydive Arizona's Christmas Boogie event page", date: "2026-12-02", url: "https://www.skydiveaz.com/event/christmas-boogie/" }], source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, limits: { noneFound: { source: "a search of Skydive Arizona's website made for this page", date: "2026-12-01" } }, hazards: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/known-landing-hazards.pdf", documentDate: "2014-01-14", cases: [{ heading: "All wind conditions" }, { heading: "With light or calm winds, or direct cross wind in the North Landing Area" }, { heading: "With winds from the south or southwest in the North and South Landing Areas" }, { heading: "With winds from the north in the North Landing Area" }, { heading: "With winds from the northeast or east in the North and South Landing Areas" }], source: "Skydive Arizona: Known Landing Hazards", date: "2026-12-02" }, links: [{ label: "Facilities", url: "https://www.skydiveaz.com/facilities/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Lodging", url: "https://www.skydiveaz.com/lodging/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Local business partners", url: "https://www.skydiveaz.com/business-partners/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Swoop pond requirements card", url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/Swoop-Pond-Requirements.pdf", source: "this page's maintainer", date: "2026-12-04" }, { label: "Bent Prop Saloon", url: "https://www.skydiveaz.com/bent-prop-saloon/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Bent Prop Saloon menu", url: "https://www.skydiveaz.com/BentProp%20Main%20Menu%20PROOF.pdf", source: "this page's maintainer", date: "2026-11-30" }, { label: "Gear store", url: "https://www.skydiveaz.com/gear-store/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Live Manifest", url: "https://arizona.reservations.dizio.app/loadcall", show: "dashboard", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS tools", url: "https://axis.tools/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Online waiver", url: "https://app.cleverwaiver.com/render/templateByRefId/609001cb6af1a8f33f130036", source: "this page's maintainer", date: "2026-11-30" }, { label: "Upcoming events", url: "https://www.skydiveaz.com/events/", source: "this page's maintainer", date: "2026-11-30" }, { label: "SkyVenture Arizona (wind tunnel)", url: "https://skyventureaz.com/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: experienced flyers", url: "https://skyventureaz.com/experienced-flyers/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: coaching", url: "https://skyventureaz.com/coaching/", source: "this page's maintainer", date: "2026-12-04" }, { label: "AXIS Flight School", url: "https://www.axisflightschool.com/", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS Pathfinder badge criteria", url: "https://www.axisflightschool.com/documents/AXIS%20Pathfinder%20Badge%20Earning%20Criteria.pdf", source: "this page's maintainer", date: "2026-11-30" }], nearby: [{ label: "Rccm Foodtown IGA Market", url: "https://www.iga.com/find-a-store", lat: 32.749554, lon: -111.54872, road: { mi: 5.4, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "IGA's store list (iga.com/find-a-store), read 2026-12-04", date: "2026-12-04" }, { label: "Sun Life Health, Eloy: pharmacy", url: "https://www.sunlifehealth.org/location/eloy/", lat: 32.751034, lon: -111.552043, road: { mi: 5.2, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Sun Life Health's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Exceptional Community Hospital, Eloy", url: "https://ehc24.com/eloy/", lat: 32.7363575, lon: -111.5487491, road: { mi: 6.1, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Exceptional Community Hospital's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Banner Casa Grande Medical Center", url: "https://www.bannerhealth.com/locations/casa-grande/banner-casa-grande-medical-center", lat: 32.879641, lon: -111.710022, road: { mi: 14.6, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Banner Health's Casa Grande page, its address read there in a browser 2026-12-04", date: "2026-12-04" }], page: { title: "Eloy Jump Weather (unofficial)", heading: "Eloy Jump Weather (unofficial)", disclaimerNames: "Skydive Arizona", beta: "In beta: this page is new and still being built and checked. Expect changes, and gaps.", statement: "Unofficial: not run by, affiliated with or approved by Skydive Arizona. Their staff, briefings and posted rules always come first.", url: "https://amelia-m.github.io/eloy-jump-weather/", qrRows: ["111111100010110011011001001111111", "100000100100011101000010001000001", "101110101011110111100110101011101", "101110101001101010010001101011101", "101110101011010100100111101011101", "100000101000111110000100101000001", "111111101010101010101010101111111", "000000001111101100010111100000000", "101111100010111101000000101111100", "010111000100101010111001001101111", "110000101011000110100010110010110", "011000001000101110001110010011101", "101001101110100100101011010111001", "100011010101011110011011001001111", "010101101000010001101110011011110", "101111001011100010100110011001100", "110010110011000001101010110110001", "110110000000010011111101001101101", "111011111000001111001000000110110", "111000010011111011100100010111110", "010111111000100010011010110011011", "100100010001001101111001011001001", "101000110100100111001110100001110", "100011001001110100101110110011100", "100100101010011101010001111111010", "000000001000111000111100100010101", "111111100001110110101111101010100", "100000101101011010011111100011110", "101110101111110000101010111111001", "101110101011110111010001110010111", "101110101011100000100011001100100", "100000100000101010011100010010100", "111111101010101001000011100100010"], maintainer: "this page's maintainer" }, display: { tempScaleTopC: { c: 46, source: "this page's maintainer", date: "2026-12-09" }, speedBarFullKt: { kt: 50, source: "this page's maintainer", date: "2026-12-04" } }, extras: { pageCount: { endpoint: "https://amelia-m.goatcounter.com/count" } } };

// scripts/comparisonLoopMain.ts
import { spawn } from "node:child_process";
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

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
var FT_PER_M = 3.280839895, M_PER_SM = 1609.344;
var mToFt = (m) => m * FT_PER_M, mToSm = (m) => m / M_PER_SM;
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

// src/domain/hourlySky.ts
function weatherLabel(values) {
  let words = (s) => (s ?? "").replace(/_/g, " ").trim(), parts = (values ?? []).filter((v) => words(v.weather) !== "").map((v) => [words(v.coverage), words(v.intensity), words(v.weather)].filter((w) => w !== "").join(" "));
  return parts.length > 0 ? parts.join(", ") : null;
}

// src/domain/normalize.ts
function normalizeGridpoint(gp, maxHours = 192) {
  let p = gp.properties, sky = expand(p.skyCover), ceilCovered = /* @__PURE__ */ new Set(), visCovered = /* @__PURE__ */ new Set(), ceil = expand(p.ceilingHeight, (v, uom) => convertLength(v, uom), ceilCovered), vis = expand(p.visibility, (v, uom) => isMeters(uom) ? mToSm(v) : v, visCovered), spd = expand(p.windSpeed, (v, uom) => convertSpeed(v, uom)), gst = expand(p.windGust, (v, uom) => convertSpeed(v, uom)), dir = expand(p.windDirection), pop = expand(p.probabilityOfPrecipitation), tstm = expand(p.probabilityOfThunder), qpf = expand(
    p.quantitativePrecipitation,
    (v, uom) => uom && /inch|\bin\b/i.test(uom) ? v : v / 25.4
  ), temp = expand(p.temperature), wx = /* @__PURE__ */ new Map();
  for (let { validTime, value } of p.weather?.values ?? []) {
    let parsed = parseValidTime(validTime);
    if (!parsed) continue;
    let label = weatherLabel(value);
    for (let h = 0; h < parsed.hours; h++) wx.set(hourFloor(parsed.start + h * 36e5), label);
  }
  let all = [sky, ceil, vis, spd, gst, dir, pop, tstm, qpf, temp], start = earliestHour(all), end = latestHour(all);
  if (start == null || end == null) return [];
  let available = Math.floor((end - start) / 36e5) + 1, count = Math.min(maxHours, Math.max(0, available)), out2 = [];
  for (let i = 0; i < count; i++) {
    let t = start + i * 36e5;
    out2.push({
      time: t,
      skyCoverPct: sky.get(t) ?? null,
      ceilingFtAgl: ceil.get(t) ?? null,
      ceilingForecast: ceilCovered.has(t),
      visibilitySm: vis.get(t) ?? null,
      visibilityForecast: visCovered.has(t),
      windSpeedKt: spd.get(t) ?? null,
      windGustKt: gst.get(t) ?? null,
      windDirectionDeg: dir.get(t) ?? null,
      precipProbPct: pop.get(t) ?? null,
      thunderProbPct: tstm.get(t) ?? null,
      precipAmountIn: qpf.get(t) ?? null,
      tempC: temp.get(t) ?? null,
      weather: p.weather ? wx.get(t) ?? null : void 0
    });
  }
  return out2;
}
function expand(prop, convert, covered) {
  let map = /* @__PURE__ */ new Map();
  if (!prop) return map;
  for (let { validTime, value } of prop.values) {
    let parsed = parseValidTime(validTime);
    if (!parsed) continue;
    let v = value == null ? null : convert ? convert(value, prop.uom) : value;
    for (let h = 0; h < parsed.hours; h++) {
      let t = hourFloor(parsed.start + h * 36e5);
      covered?.add(t), v != null && map.set(t, v);
    }
  }
  return map;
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
var hourFloor = (t) => Math.floor(t / 36e5) * 36e5;
function earliestHour(maps) {
  let min = null;
  for (let m of maps)
    for (let k of m.keys()) (min == null || k < min) && (min = k);
  return min;
}
function latestHour(maps) {
  let max = null;
  for (let m of maps)
    for (let k of m.keys()) (max == null || k > max) && (max = k);
  return max;
}
var isMeters = (uom) => !!uom && /(?:^|:)m$|metre|meter/i.test(uom);
function convertLength(v, uom) {
  return isMeters(uom) ? mToFt(v) : v;
}
function convertSpeed(v, uom) {
  return uom && /m_s|m\/s/i.test(uom) ? v * 1.943844 : (uom && /km|kmh|km_h/i.test(uom), v / 1.852);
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

// scripts/collectorClient.ts
function clientName(job) {
  return `eloy-jump-weather-data (github.com/amelia-m/eloy-jump-weather-data) ${job}`;
}

// src/domain/comparisonSchedule.ts
var SCHEDULE_EPOCH_MS = Date.UTC(2026, 11, 7);
function baseDue(nowMs) {
  let since = nowMs - SCHEDULE_EPOCH_MS;
  if (since < 0) return !1;
  let every = 137 * 6e4, lastRun = Math.floor(since / every) * every;
  return since - lastRun < 20 * 6e4;
}
function denseWindowStart(nowMs) {
  let week = Math.floor((nowMs - SCHEDULE_EPOCH_MS) / 6048e5), offsetH = (week * 31 % 168 + 168) % 168;
  return SCHEDULE_EPOCH_MS + week * 6048e5 + offsetH * 36e5;
}
function inDenseWindow(nowMs) {
  let start = denseWindowStart(nowMs);
  return nowMs >= start && nowMs < start + 6 * 36e5;
}
function weatherDue(nowMs, hours) {
  let end = nowMs + 108e5;
  return hours.some(
    (h) => h.startMs + 36e5 > nowMs && h.startMs < end && (h.weather || h.gustKt != null && h.gustKt >= 20 || h.skyPct != null && h.skyPct >= 70)
  );
}
function compareReason(nowMs, hours, runsToday) {
  return runsToday >= 36 ? null : inDenseWindow(nowMs) ? "dense-window" : weatherDue(nowMs, hours) ? "weather" : baseDue(nowMs) ? "base" : null;
}

// src/domain/schulzeSchedule.ts
var SCHULZE_PHASES = [
  { from: "2026-12-11", to: "2026-12-24", perDay: 24 },
  { from: "2026-12-25", to: "2027-01-21", perDay: 12 },
  { from: "2027-01-22", perDay: 3 }
], dayMs = (ymd) => Date.parse(`${ymd}T00:00:00Z`);
function perDayOn(dayStartMs) {
  for (let p of SCHULZE_PHASES)
    if (!(dayStartMs < dayMs(p.from)) && (p.to === void 0 || dayStartMs <= dayMs(p.to)))
      return p.perDay;
  return 0;
}
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function schulzeTimesForDay(anyMs) {
  let dayStart = Math.floor(anyMs / 864e5) * 864e5, n = perDayOn(dayStart);
  if (n === 0) return [];
  let slot = 864e5 / n, rand = seeded(Math.floor(dayStart / 864e5));
  return Array.from({ length: n }, (_, i) => dayStart + i * slot + Math.floor(rand() * slot / 6e4) * 6e4);
}
function nextSchulzeTime(nowMs) {
  for (let d = 0; d < 3; d++) {
    let t = schulzeTimesForDay(nowMs + d * 864e5).find((x) => x > nowMs);
    if (t !== void 0) return t;
  }
  return null;
}

// scripts/comparisonLoop.ts
var DAY = 864e5, TICK = 20 * 6e4, dayOf = (ms) => Math.floor(ms / DAY);
function nextTick(ms) {
  return SCHEDULE_EPOCH_MS + (Math.floor((ms - SCHEDULE_EPOCH_MS) / TICK) + 1) * TICK;
}
async function runComparisonLoop(deps, opts) {
  let counts = { schulze: /* @__PURE__ */ new Map(), usairnet: /* @__PURE__ */ new Map() };
  for (let kind of ["schulze", "usairnet"])
    for (let t of opts.seen?.[kind] ?? []) counts[kind].set(dayOf(t), (counts[kind].get(dayOf(t)) ?? 0) + 1);
  let countOn = (kind, ms) => counts[kind].get(dayOf(ms)) ?? 0, ran2 = { schulze: 0, usairnet: 0 }, attempt = async (kind, at, reason) => {
    counts[kind].set(dayOf(at), countOn(kind, at) + 1), ran2[kind] += 1, await deps.run(kind, at, reason);
  }, start = deps.now(), tick = nextTick(start), schulzeAt = nextSchulzeTime(start);
  for (; ; ) {
    let wake = Math.min(tick, schulzeAt ?? 1 / 0);
    if (wake >= opts.untilMs) break;
    if (await deps.sleepUntil(wake), wake === schulzeAt && (countOn("schulze", wake) < perDayOn(dayOf(wake) * DAY) && await attempt("schulze", wake), schulzeAt = nextSchulzeTime(wake)), wake === tick) {
      let hours = [];
      try {
        hours = await deps.forecast() ?? [];
      } catch {
        hours = [];
      }
      let reason = compareReason(wake, hours, countOn("usairnet", wake));
      reason !== null && await attempt("usairnet", wake, reason), tick = nextTick(wake);
    }
  }
  return ran2;
}
function forecastHoursOf(points) {
  return points.map((p) => ({
    startMs: p.time,
    gustKt: p.windGustKt,
    skyPct: p.skyCoverPct,
    weather: p.weather != null && p.weather !== ""
  }));
}
function seenRuns(text) {
  let out2 = { schulze: [], usairnet: [] };
  for (let raw of text.split(`
`)) {
    let line = raw.startsWith("@@parity ") ? raw.slice(9) : raw;
    if (line.trim().startsWith("{"))
      try {
        let r = JSON.parse(line), at = typeof r.at == "string" ? Date.parse(r.at) : NaN;
        (r.kind === "schulze" || r.kind === "usairnet") && Number.isFinite(at) && out2[r.kind].push(at);
      } catch {
      }
  }
  return out2;
}

// scripts/comparisonLoopMain.ts
var args = process.argv.slice(2), flag = (name) => {
  let i = args.indexOf(name);
  if (i < 0) return [];
  let out2 = [];
  for (let j = i + 1; j < args.length && !args[j].startsWith("--"); j++) out2.push(args[j]);
  return out2;
}, minutes = Number(flag("--minutes")[0]), [out] = flag("--out");
(!Number.isFinite(minutes) || minutes <= 0 || !out) && (console.error("usage: comparisonLoopMain.ts --minutes <n> --out <file.jsonl> [--seen <files\u2026>]"), process.exit(2));
var COMMANDS = {
  schulze: process.env.SCHULZE_CMD ?? "npx tsx scripts/schulzeCompareMain.ts",
  usairnet: process.env.USAIRNET_CMD ?? "npx tsx scripts/usairnetCompareMain.ts"
}, RUN_LIMIT_MS = 15e4, UA = { "User-Agent": clientName("comparison-loop"), Accept: "application/geo+json" }, msg = (e) => e instanceof Error ? e.message : String(e), read = (f) => {
  let buf = readFileSync(f);
  return (f.endsWith(".gz") ? gunzipSync(buf) : buf).toString("utf8");
}, seenText = [.../* @__PURE__ */ new Set([...flag("--seen"), out])].filter(existsSync).map(read).join(`
`);
existsSync(out) || writeFileSync(out, "");
function runOne(kind, atMs) {
  return new Promise((resolve) => {
    let child = spawn("sh", ["-c", COMMANDS[kind]], { stdio: ["ignore", "pipe", "inherit"], detached: !0 }), text = "";
    child.stdout.on("data", (d) => {
      text += d.toString("utf8"), process.stdout.write(d);
    });
    let timer = setTimeout(() => {
      try {
        child.pid !== void 0 && process.kill(-child.pid, "SIGKILL");
      } catch {
        child.kill("SIGKILL");
      }
    }, RUN_LIMIT_MS), done = (why) => {
      clearTimeout(timer);
      let lines = text.split(`
`).filter((l) => l.startsWith("@@parity "));
      if (lines.length > 0) appendFileSync(out, lines.join(`
`) + `
`);
      else {
        let record = { kind, at: new Date(atMs).toISOString(), error: `run failed: ${why ?? "no record printed"}` };
        appendFileSync(out, `@@parity ${JSON.stringify(record)}
`);
      }
      resolve();
    };
    child.on("error", (e) => done(msg(e))), child.on("close", (code, signal) => done(code === 0 ? null : signal ? `killed (${signal})` : `exit ${code}`));
  });
}
var gridUrl = null, cached = null;
async function forecast() {
  if (cached && Date.now() - cached.at < 36e5) return cached.hours;
  try {
    if (gridUrl === null) {
      let res2 = await fetch(`https://api.weather.gov/points/${SITE.dz.lat},${SITE.dz.lon}`, { headers: UA, signal: AbortSignal.timeout(2e4) });
      if (!res2.ok) throw new Error(`HTTP ${res2.status}`);
      gridUrl = (await res2.json()).properties.forecastGridData;
    }
    let res = await fetch(gridUrl, { headers: UA, signal: AbortSignal.timeout(2e4) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let hours = forecastHoursOf(normalizeGridpoint(await res.json(), 12));
    return cached = { at: Date.now(), hours }, hours;
  } catch (e) {
    return console.log(`forecast not read (${msg(e)}); this tick goes by the schedule alone`), null;
  }
}
var untilMs = Date.now() + minutes * 6e4, ran = await runComparisonLoop(
  {
    now: () => Date.now(),
    sleepUntil: (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms - Date.now()))),
    forecast,
    run: async (kind, atMs, reason) => {
      console.log(`== ${kind} at ${new Date(atMs).toISOString()}${reason ? ` (${reason})` : ""}`), await runOne(kind, atMs);
    }
  },
  { untilMs, seen: seenRuns(seenText) }
);
console.log(`slice done: ${ran.schulze} Schulze and ${ran.usairnet} usairnet comparisons into ${out}`);
