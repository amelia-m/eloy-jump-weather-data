// Built by dirt-dive's scripts/collectorBundle.ts for Skydive Arizona. Do not edit here: rebuild there.

// <define:__DZ_CONFIG__>
var define_DZ_CONFIG_default = { schema: 1, site: { name: "Skydive Arizona", shortName: "SDAZ", town: "Eloy, AZ", timeZone: "America/Phoenix", referencePoint: { lat: 32.80482, lon: -111.57939, elevation: { ft: 1508, source: "USGS Elevation Point Query Service (epqs.nationalmap.gov), from 1 m data acquired 2021-11-06", date: "2026-12-01" }, source: "this page's maintainer: the middle of the three landing areas, a point for reading data and not a landing area", date: "2026-11-30" }, landingAreas: [{ name: "North Landing Area", lat: 32.80612, lon: -111.58155, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under NORTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "South Landing Area", lat: 32.80328, lon: -111.58002, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under SOUTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "Tunnel Landing Area", lat: 32.80505, lon: -111.57661, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters this under TUNNEL in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }] }, stations: { reporting: { id: "KP08", name: "Coolidge Municipal Airport", lat: 32.936, lon: -111.4265, elevationFt: 1553, feeds: [{ feed: "iem", id: "P08", network: "AZ_ASOS" }, { feed: "nws", id: "KP08", source: "api.weather.gov, asked for the station by name", date: "2026-12-02" }], reportInterval: { minutes: 20, source: "IEM's routine reports over the two days to 2026-12-02: 144, at :00, :20 and :40 of every hour", date: "2026-12-02" }, source: "IEM's AZ_ASOS network list for the position and the elevation; api.weather.gov for the name", date: "2026-12-02" }, nearby: { iemNetwork: "AZ_ASOS", stations: [{ id: "KP08", iemId: "P08", name: "Coolidge" }, { id: "KCGZ", iemId: "CGZ", name: "Casa Grande" }], source: "IEM's AZ_ASOS network list", date: "2026-12-02" }, taf: { stations: [{ id: "KIWA", name: "Phoenix-Mesa Gateway Airport", lat: 33.3078, lon: -111.6555, nwsProductLocation: "IWA" }, { id: "KPHX", name: "Phoenix Sky Harbor International Airport", lat: 33.4343, lon: -112.0116, nwsProductLocation: "PHX" }, { id: "KSDL", name: "Scottsdale Airport", lat: 33.6229, lon: -111.9105, nwsProductLocation: "SDL" }], source: "The nearest three stations with a TAF issued by the NWS; positions from IEM's AZ_ASOS network list, names from api.weather.gov", date: "2026-12-02" }, radar: { id: "KIWA", name: "Phoenix", lat: 33.28916, lon: -111.66999, source: "api.weather.gov: the radar it names for the reference point, and that radar's own entry for the name and position", date: "2026-12-02" }, sounding: { id: "KTUS", name: "Tucson", lat: 32.12, lon: -110.9, launchHoursUtc: [0, 18], igra: { id: "USM00072274", lastSounding: "2026-01-26T00:00Z", source: "NOAA NCEI's IGRA 2 station list for the identifier; its year-to-date file for Tucson for the last sounding (51 in January 2026, none after)", date: "2026-12-16" }, compare: { igraId: "USM00072376", name: "Flagstaff", lat: 35.23, lon: -111.8216, elevationFt: 7149, source: "NOAA NCEI's IGRA 2 station list (igra2-station-list.txt) for the identifier, the position, and the elevation, 2,179.0 m; the year-to-date file for its launches, about 60 a month at 00Z and 18Z, some 12Z, through 2026-12-13", date: "2026-12-18" }, source: "IEM's RAOB network list for the identifier and position; the launch hours from IEM's archive, which holds 00Z soundings throughout and 18Z from 2024", date: "2026-12-04" } }, jumping: { exitAltitudes: { highest: { ftAgl: 13e3, source: "Skydive Arizona's tandem skydiving page, which gives the figure as above ground level", date: "2026-12-02", url: "https://www.skydiveaz.com/tandem-skydiving/" } }, aircraft: [{ type: "Twin Otter", jumpRunAirspeed: { lowKt: 80, source: "DiverDriver, DHC-6 Twin Otter page", date: "2026-12-04", url: "https://diverdriver.com/dehavilland-twin-otter/" }, source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Skyvan", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "DC-3", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Beech-18", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Huey", source: "Skydive Arizona's Christmas Boogie event page", date: "2026-12-02", url: "https://www.skydiveaz.com/event/christmas-boogie/" }], source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, limits: { noneFound: { source: "a search of Skydive Arizona's website made for this page", date: "2026-12-01" } }, hazards: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/known-landing-hazards.pdf", documentDate: "2014-01-14", cases: [{ heading: "All wind conditions" }, { heading: "With light or calm winds, or direct cross wind in the North Landing Area" }, { heading: "With winds from the south or southwest in the North and South Landing Areas" }, { heading: "With winds from the north in the North Landing Area" }, { heading: "With winds from the northeast or east in the North and South Landing Areas" }], source: "Skydive Arizona: Known Landing Hazards", date: "2026-12-02" }, links: [{ label: "Facilities", url: "https://www.skydiveaz.com/facilities/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Lodging", url: "https://www.skydiveaz.com/lodging/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Local business partners", url: "https://www.skydiveaz.com/business-partners/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Swoop pond requirements card", url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/Swoop-Pond-Requirements.pdf", source: "this page's maintainer", date: "2026-12-04" }, { label: "Bent Prop Saloon", url: "https://www.skydiveaz.com/bent-prop-saloon/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Bent Prop Saloon menu", url: "https://www.skydiveaz.com/BentProp%20Main%20Menu%20PROOF.pdf", source: "this page's maintainer", date: "2026-11-30" }, { label: "Gear store", url: "https://www.skydiveaz.com/gear-store/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Live Manifest", url: "https://arizona.reservations.dizio.app/loadcall", show: "dashboard", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS tools", url: "https://axis.tools/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Online waiver", url: "https://app.cleverwaiver.com/render/templateByRefId/609001cb6af1a8f33f130036", source: "this page's maintainer", date: "2026-11-30" }, { label: "Upcoming events", url: "https://www.skydiveaz.com/events/", source: "this page's maintainer", date: "2026-11-30" }, { label: "SkyVenture Arizona (wind tunnel)", url: "https://skyventureaz.com/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: experienced flyers", url: "https://skyventureaz.com/experienced-flyers/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: coaching", url: "https://skyventureaz.com/coaching/", source: "this page's maintainer", date: "2026-12-04" }, { label: "AXIS Flight School", url: "https://www.axisflightschool.com/", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS Pathfinder badge criteria", url: "https://www.axisflightschool.com/documents/AXIS%20Pathfinder%20Badge%20Earning%20Criteria.pdf", source: "this page's maintainer", date: "2026-11-30" }], nearby: [{ label: "Rccm Foodtown IGA Market", url: "https://www.iga.com/find-a-store", lat: 32.749554, lon: -111.54872, road: { mi: 5.4, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "IGA's store list (iga.com/find-a-store), read 2026-12-04", date: "2026-12-04" }, { label: "Sun Life Health, Eloy: pharmacy", url: "https://www.sunlifehealth.org/location/eloy/", lat: 32.751034, lon: -111.552043, road: { mi: 5.2, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Sun Life Health's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Exceptional Community Hospital, Eloy", url: "https://ehc24.com/eloy/", lat: 32.7363575, lon: -111.5487491, road: { mi: 6.1, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Exceptional Community Hospital's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Banner Casa Grande Medical Center", url: "https://www.bannerhealth.com/locations/casa-grande/banner-casa-grande-medical-center", lat: 32.879641, lon: -111.710022, road: { mi: 14.6, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Banner Health's Casa Grande page, its address read there in a browser 2026-12-04", date: "2026-12-04" }], page: { title: "Eloy Jump Weather (unofficial)", heading: "Eloy Jump Weather (unofficial)", disclaimerNames: "Skydive Arizona", beta: "In beta: this page is new and still being built and checked. Expect changes, and gaps.", statement: "Unofficial: not run by, affiliated with or approved by Skydive Arizona. Their staff, briefings and posted rules always come first.", url: "https://amelia-m.github.io/eloy-jump-weather/", qrRows: ["111111100010110011011001001111111", "100000100100011101000010001000001", "101110101011110111100110101011101", "101110101001101010010001101011101", "101110101011010100100111101011101", "100000101000111110000100101000001", "111111101010101010101010101111111", "000000001111101100010111100000000", "101111100010111101000000101111100", "010111000100101010111001001101111", "110000101011000110100010110010110", "011000001000101110001110010011101", "101001101110100100101011010111001", "100011010101011110011011001001111", "010101101000010001101110011011110", "101111001011100010100110011001100", "110010110011000001101010110110001", "110110000000010011111101001101101", "111011111000001111001000000110110", "111000010011111011100100010111110", "010111111000100010011010110011011", "100100010001001101111001011001001", "101000110100100111001110100001110", "100011001001110100101110110011100", "100100101010011101010001111111010", "000000001000111000111100100010101", "111111100001110110101111101010100", "100000101101011010011111100011110", "101110101111110000101010111111001", "101110101011110111010001110010111", "101110101011100000100011001100100", "100000100000101010011100010010100", "111111101010101001000011100100010"], maintainer: "this page's maintainer" }, display: { tempScaleTopC: { c: 46, source: "this page's maintainer", date: "2026-12-09" }, speedBarFullKt: { kt: 50, source: "this page's maintainer", date: "2026-12-04" } }, extras: { pageCount: { endpoint: "https://amelia-m.goatcounter.com/count" } } };

// scripts/windErrorsRefreshMain.ts
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { gzipSync } from "node:zlib";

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
  return { stations: (nearby?.stations ?? []).map(({ id, iemId: iemId2, name }) => ({ id, iemId: iemId2, name })), network: nearby?.iemNetwork };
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

// scripts/collectorClient.ts
function clientName(job) {
  return `eloy-jump-weather-data (github.com/amelia-m/eloy-jump-weather-data) ${job}`;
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

// scripts/windErrorsRefresh.ts
var DAY = 864e5;
function refreshWindow(nowMs, keptThrough = null, firstKept = null) {
  let today = Math.floor(nowMs / DAY) * DAY, ymd = (ms) => new Date(ms).toISOString().slice(0, 10), last2 = ymd(today - DAY), first2 = keptThrough != null ? ymd(Date.parse(`${keptThrough}T00:00:00Z`) + DAY) : firstKept ?? ymd(today - 7 * DAY);
  return first2 > last2 ? null : { first: first2, last: last2 };
}
function lastReportDay(names) {
  let latest = null;
  for (let n of names) {
    let m = n.match(/^metar-\d{4}-\d{2}-\d{2}-to-(\d{4}-\d{2}-\d{2})\.jsonl\.gz$/);
    m && (latest == null || m[1] > latest) && (latest = m[1]);
  }
  return latest;
}
function iemAsosUrl(iemId2, first2, last2) {
  let [y1, m1, d1] = first2.split("-").map(Number), end = new Date(Date.parse(`${last2}T00:00:00Z`) + DAY);
  return `https://mesonet.agron.iastate.edu/cgi-bin/request/asos.py?station=${encodeURIComponent(iemId2)}&data=metar&year1=${y1}&month1=${m1}&day1=${d1}&year2=${end.getUTCFullYear()}&month2=${end.getUTCMonth() + 1}&day2=${end.getUTCDate()}&tz=Etc/UTC&format=onlycomma&latlon=no&report_type=3&report_type=4`;
}
function metarLinesFromIemCsv(text) {
  let [header, ...rows] = text.split(`
`).filter((l) => l.trim() !== ""), cols = (header ?? "").split(","), iValid = cols.indexOf("valid"), iMetar = cols.indexOf("metar");
  if (iValid < 0 || iMetar < 0) throw new Error(`IEM's answer has no valid and metar columns: ${(header ?? "").slice(0, 80)}`);
  let out2 = [];
  for (let row of rows) {
    let cells = row.split(","), raw = cells.slice(iMetar).join(",").trim(), valid = cells[iValid]?.trim();
    !raw || raw === "M" || !valid || out2.push(JSON.stringify({ src: "metar", obsAt: `${valid.replace(" ", "T")}Z`, raw }));
  }
  return out2;
}
async function fetchIemReports(url, userAgent, doFetch, log) {
  let answer = await fetchForRefresh(url, { headers: { "User-Agent": userAgent } }, 12e4, doFetch, log);
  if (!answer.ok) throw statusError(answer);
  return metarLinesFromIemCsv(answer.body.toString("utf8"));
}
function nwsObservationsUrl(station, first2, last2) {
  let end = new Date(Date.parse(`${last2}T00:00:00Z`) + DAY).toISOString().slice(0, 10);
  return `https://api.weather.gov/stations/${encodeURIComponent(station)}/observations?start=${first2}T00:00:00Z&end=${end}T00:00:00Z&limit=500`;
}
function metarLinesFromNwsPage(page) {
  let lines2 = [], noText = 0, oldestMs = null;
  for (let f of page.features ?? []) {
    let ts = f.properties?.timestamp, ms = ts ? Date.parse(ts) : NaN;
    if (!Number.isFinite(ms)) continue;
    oldestMs = oldestMs === null ? ms : Math.min(oldestMs, ms);
    let raw = f.properties?.rawMessage?.trim();
    if (!raw) {
      noText += 1;
      continue;
    }
    lines2.push({ obsAt: `${new Date(ms).toISOString().slice(0, 16)}Z`, raw });
  }
  return { lines: lines2, noText, oldestMs };
}
function firstCoveredDay(first2, oldestMs) {
  if (oldestMs === null) return first2;
  let dayStart = Date.parse(`${new Date(oldestMs).toISOString().slice(0, 10)}T00:00:00Z`), covered = oldestMs - dayStart <= 30 * 6e4 ? dayStart : dayStart + DAY, firstMs = Date.parse(`${first2}T00:00:00Z`);
  return new Date(Math.max(firstMs, covered)).toISOString().slice(0, 10);
}
async function fetchNwsReports(station, first2, last2, userAgent, doFetch, log) {
  let all = [], noText = 0, oldestMs = null, url = nwsObservationsUrl(station, first2, last2);
  for (let page = 0; url && page < 10; page++) {
    let answer = await fetchForRefresh(url, { headers: { "User-Agent": userAgent, Accept: "application/geo+json" } }, 12e4, doFetch, log);
    if (!answer.ok) throw statusError(answer);
    let body = JSON.parse(answer.body.toString("utf8")), got = metarLinesFromNwsPage(body);
    if ((body.features ?? []).length === 0) break;
    all.push(...got.lines), noText += got.noText, got.oldestMs !== null && (oldestMs = oldestMs === null ? got.oldestMs : Math.min(oldestMs, got.oldestMs)), url = body.pagination?.next;
  }
  let from = firstCoveredDay(first2, oldestMs), fromMs = Date.parse(`${from}T00:00:00Z`), lines2 = all.filter((l) => Date.parse(l.obsAt) >= fromMs).sort((a, b) => a.obsAt.localeCompare(b.obsAt)).map((l) => JSON.stringify({ src: "metar", obsAt: l.obsAt, raw: l.raw }));
  return { first: from, lines: lines2, noText };
}

// scripts/windErrorsRefreshMain.ts
var args = process.argv.slice(2), one = (name) => {
  let i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : void 0;
}, kept = one("--kept"), data = one("--data"), published = one("--published"), nowArg = one("--now");
(!kept || !data || !published) && (console.error("usage: windErrorsRefreshMain.ts --kept <dir> --data <data/parity> --published <summary.json> [--now <ISO>]"), process.exit(2));
var fail = (why) => {
  console.error(`wind-errors refresh: ${why}; nothing written`), process.exit(1);
}, iemId = SITE.metarStation.iemId;
iemId === void 0 && fail(`${SITE.metarStation.id} has no IEM feed to fetch its reports from`);
var firstKeptDay = () => {
  let sub = (d2) => existsSync(d2) ? readdirSync(d2).filter((n) => /^\d+$/.test(n)).sort() : [], [y] = sub(kept), [m] = y ? sub(join(kept, y)) : [], [d] = y && m ? sub(join(kept, y, m)) : [];
  return y && m && d ? `${y}-${m}-${d}` : null;
}, span = refreshWindow(
  nowArg ? Date.parse(nowArg) : Date.now(),
  lastReportDay(existsSync(data) ? readdirSync(data) : []),
  firstKeptDay()
);
span === null && (console.log(`the reports in ${data} already reach yesterday; nothing to fetch or write`), process.exit(0));
var { last } = span, { first } = span, lines = [], source = "IEM";
try {
  lines = await fetchIemReports(iemAsosUrl(iemId, first, last), clientName("wind-errors-refresh"));
} catch (e) {
  console.log(`IEM's reports for ${SITE.metarStation.id}, ${first} to ${last}, could not be read (${fetchErrorText(e)}); asking api.weather.gov`);
  try {
    let nws = await fetchNwsReports(SITE.metarStation.id, first, last, clientName("wind-errors-refresh"));
    nws.first !== first && console.log(`api.weather.gov holds reports from ${nws.first} only: ${first} to the day before are not fetched and stay a gap in ${data}`), nws.noText > 0 && console.log(`api.weather.gov sent ${nws.noText} observations with no METAR text; left out`), first = nws.first, lines = nws.lines, source = "api.weather.gov";
  } catch (e2) {
    fail(`neither IEM nor api.weather.gov could give ${SITE.metarStation.id}'s reports, ${first} to ${last} (IEM: ${fetchErrorText(e)}; api.weather.gov: ${fetchErrorText(e2)})`);
  }
}
first > last && fail(`api.weather.gov holds no whole day of ${SITE.metarStation.id}'s reports between ${span.first} and ${last}`);
lines.length === 0 && fail(`${source} sent no report for ${SITE.metarStation.id}, ${first} to ${last}`);
var work = mkdtempSync(join(tmpdir(), "wind-errors-refresh-")), metarName = `metar-${first}-to-${last}.jsonl.gz`;
writeFileSync(join(work, metarName), gzipSync(lines.join(`
`) + `
`, { level: 9 }));
var inData = (re) => existsSync(data) ? readdirSync(data).filter((f) => re.test(f)).sort().map((f) => join(data, f)) : [], reports = [...inData(/^metar-.*\.jsonl\.gz$/).filter((f) => !f.endsWith(metarName)), join(work, metarName)], sample = inData(/^surfacewind-.*\.jsonl\.gz$/), om = inData(/^om-wind-.*\.jsonl\.gz$/), ndfd = inData(/^ndfd-(wgust|wind)-.*\.jsonl\.gz$/), soundings = inData(/^soundings-.*\.jsonl\.gz$/), out = join(work, "summary.json"), builder = (process.env.WIND_ERRORS_BUILD_CMD ?? "npx tsx scripts/windErrorsData.ts").split(" "), built = spawnSync(
  builder[0],
  [
    ...builder.slice(1),
    "--kept",
    kept,
    "--reports",
    ...reports,
    ...om.length ? ["--om", ...om] : [],
    ...ndfd.length ? ["--ndfd", ...ndfd] : [],
    "--sample",
    ...sample,
    ...soundings.length ? ["--soundings", ...soundings] : [],
    "--out",
    out,
    ...existsSync(published) ? ["--check-against", published] : []
  ],
  { stdio: "inherit" }
);
(built.status !== 0 || !existsSync(out)) && fail(`the rebuild stopped (${built.error?.message ?? `exit ${built.status}`})`);
mkdirSync(data, { recursive: !0 });
copyFileSync(join(work, metarName), join(data, metarName));
mkdirSync(dirname(published), { recursive: !0 });
copyFileSync(out, published);
console.log(`added ${lines.length} reports from ${source} as ${join(data, metarName)}; wrote ${published}`);
