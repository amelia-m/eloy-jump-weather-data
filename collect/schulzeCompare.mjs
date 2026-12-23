// Built by dirt-dive's scripts/collectorBundle.ts for Skydive Arizona. Do not edit here: rebuild there.

// <define:__DZ_CONFIG__>
var define_DZ_CONFIG_default = { schema: 1, site: { name: "Skydive Arizona", shortName: "SDAZ", town: "Eloy, AZ", timeZone: "America/Phoenix", referencePoint: { lat: 32.80482, lon: -111.57939, elevation: { ft: 1508, source: "USGS Elevation Point Query Service (epqs.nationalmap.gov), from 1 m data acquired 2021-11-06", date: "2026-12-01" }, source: "this page's maintainer: the middle of the three landing areas, a point for reading data and not a landing area", date: "2026-11-30" }, landingAreas: [{ name: "North Landing Area", lat: 32.80612, lon: -111.58155, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under NORTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "South Landing Area", lat: 32.80328, lon: -111.58002, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters these under SOUTH in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }, { name: "Tunnel Landing Area", lat: 32.80505, lon: -111.57661, rules: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/canopy-flight-policies.pdf", documentDate: "2014-01-14", source: 'Skydive Arizona Policy: Canopy Flight, the "Landing Area Rules" map on its first page, which letters this under TUNNEL in capitals', date: "2026-12-02" }, source: "Centre measured on USGS's aerial image and confirmed by this page's maintainer on 2026-11-30; the name from the map on the first page of Skydive Arizona's canopy-flight policy", date: "2026-12-02" }] }, stations: { reporting: { id: "KP08", name: "Coolidge Municipal Airport", lat: 32.936, lon: -111.4265, elevationFt: 1553, feeds: [{ feed: "iem", id: "P08", network: "AZ_ASOS" }, { feed: "nws", id: "KP08", source: "api.weather.gov, asked for the station by name", date: "2026-12-02" }], reportInterval: { minutes: 20, source: "IEM's routine reports over the two days to 2026-12-02: 144, at :00, :20 and :40 of every hour", date: "2026-12-02" }, source: "IEM's AZ_ASOS network list for the position and the elevation; api.weather.gov for the name", date: "2026-12-02" }, nearby: { iemNetwork: "AZ_ASOS", stations: [{ id: "KP08", iemId: "P08", name: "Coolidge" }, { id: "KCGZ", iemId: "CGZ", name: "Casa Grande" }], source: "IEM's AZ_ASOS network list", date: "2026-12-02" }, taf: { stations: [{ id: "KIWA", name: "Phoenix-Mesa Gateway Airport", lat: 33.3078, lon: -111.6555, nwsProductLocation: "IWA" }, { id: "KPHX", name: "Phoenix Sky Harbor International Airport", lat: 33.4343, lon: -112.0116, nwsProductLocation: "PHX" }, { id: "KSDL", name: "Scottsdale Airport", lat: 33.6229, lon: -111.9105, nwsProductLocation: "SDL" }], source: "The nearest three stations with a TAF issued by the NWS; positions from IEM's AZ_ASOS network list, names from api.weather.gov", date: "2026-12-02" }, radar: { id: "KIWA", name: "Phoenix", lat: 33.28916, lon: -111.66999, source: "api.weather.gov: the radar it names for the reference point, and that radar's own entry for the name and position", date: "2026-12-02" }, sounding: { id: "KTUS", name: "Tucson", lat: 32.12, lon: -110.9, launchHoursUtc: [0, 18], igra: { id: "USM00072274", lastSounding: "2026-01-26T00:00Z", source: "NOAA NCEI's IGRA 2 station list for the identifier; its year-to-date file for Tucson for the last sounding (51 in January 2026, none after)", date: "2026-12-16" }, compare: { igraId: "USM00072376", name: "Flagstaff", lat: 35.23, lon: -111.8216, elevationFt: 7149, source: "NOAA NCEI's IGRA 2 station list (igra2-station-list.txt) for the identifier, the position, and the elevation, 2,179.0 m; the year-to-date file for its launches, about 60 a month at 00Z and 18Z, some 12Z, through 2026-12-13", date: "2026-12-18" }, source: "IEM's RAOB network list for the identifier and position; the launch hours from IEM's archive, which holds 00Z soundings throughout and 18Z from 2024", date: "2026-12-04" } }, jumping: { exitAltitudes: { highest: { ftAgl: 13e3, source: "Skydive Arizona's tandem skydiving page, which gives the figure as above ground level", date: "2026-12-02", url: "https://www.skydiveaz.com/tandem-skydiving/" } }, aircraft: [{ type: "Twin Otter", jumpRunAirspeed: { lowKt: 80, source: "DiverDriver, DHC-6 Twin Otter page", date: "2026-12-04", url: "https://diverdriver.com/dehavilland-twin-otter/" }, source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Skyvan", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "DC-3", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Beech-18", source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, { type: "Huey", source: "Skydive Arizona's Christmas Boogie event page", date: "2026-12-02", url: "https://www.skydiveaz.com/event/christmas-boogie/" }], source: "Skydive Arizona's Aircraft Policies page", date: "2026-12-02", url: "https://www.skydiveaz.com/aircraft-policies/" }, limits: { noneFound: { source: "a search of Skydive Arizona's website made for this page", date: "2026-12-01" } }, hazards: { url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/known-landing-hazards.pdf", documentDate: "2014-01-14", cases: [{ heading: "All wind conditions" }, { heading: "With light or calm winds, or direct cross wind in the North Landing Area" }, { heading: "With winds from the south or southwest in the North and South Landing Areas" }, { heading: "With winds from the north in the North Landing Area" }, { heading: "With winds from the northeast or east in the North and South Landing Areas" }], source: "Skydive Arizona: Known Landing Hazards", date: "2026-12-02" }, links: [{ label: "Facilities", url: "https://www.skydiveaz.com/facilities/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Lodging", url: "https://www.skydiveaz.com/lodging/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Local business partners", url: "https://www.skydiveaz.com/business-partners/", source: "this page's maintainer", date: "2026-12-04" }, { label: "Swoop pond requirements card", url: "https://www.skydiveaz.com/wp-content/uploads/2024/07/Swoop-Pond-Requirements.pdf", source: "this page's maintainer", date: "2026-12-04" }, { label: "Bent Prop Saloon", url: "https://www.skydiveaz.com/bent-prop-saloon/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Bent Prop Saloon menu", url: "https://www.skydiveaz.com/BentProp%20Main%20Menu%20PROOF.pdf", source: "this page's maintainer", date: "2026-11-30" }, { label: "Gear store", url: "https://www.skydiveaz.com/gear-store/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Live Manifest", url: "https://arizona.reservations.dizio.app/loadcall", show: "dashboard", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS tools", url: "https://axis.tools/", source: "this page's maintainer", date: "2026-11-30" }, { label: "Online waiver", url: "https://app.cleverwaiver.com/render/templateByRefId/609001cb6af1a8f33f130036", source: "this page's maintainer", date: "2026-11-30" }, { label: "Upcoming events", url: "https://www.skydiveaz.com/events/", source: "this page's maintainer", date: "2026-11-30" }, { label: "SkyVenture Arizona (wind tunnel)", url: "https://skyventureaz.com/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: experienced flyers", url: "https://skyventureaz.com/experienced-flyers/", source: "this page's maintainer", date: "2026-12-04" }, { label: "SkyVenture Arizona: coaching", url: "https://skyventureaz.com/coaching/", source: "this page's maintainer", date: "2026-12-04" }, { label: "AXIS Flight School", url: "https://www.axisflightschool.com/", source: "this page's maintainer", date: "2026-11-30" }, { label: "AXIS Pathfinder badge criteria", url: "https://www.axisflightschool.com/documents/AXIS%20Pathfinder%20Badge%20Earning%20Criteria.pdf", source: "this page's maintainer", date: "2026-11-30" }], nearby: [{ label: "Rccm Foodtown IGA Market", url: "https://www.iga.com/find-a-store", lat: 32.749554, lon: -111.54872, road: { mi: 5.4, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "IGA's store list (iga.com/find-a-store), read 2026-12-04", date: "2026-12-04" }, { label: "Sun Life Health, Eloy: pharmacy", url: "https://www.sunlifehealth.org/location/eloy/", lat: 32.751034, lon: -111.552043, road: { mi: 5.2, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Sun Life Health's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Exceptional Community Hospital, Eloy", url: "https://ehc24.com/eloy/", lat: 32.7363575, lon: -111.5487491, road: { mi: 6.1, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Exceptional Community Hospital's Eloy page, read 2026-12-04", date: "2026-12-04" }, { label: "Banner Casa Grande Medical Center", url: "https://www.bannerhealth.com/locations/casa-grande/banner-casa-grande-medical-center", lat: 32.879641, lon: -111.710022, road: { mi: 14.6, source: "OSRM on OpenStreetMap (router.project-osrm.org)", date: "2026-12-04" }, source: "Banner Health's Casa Grande page, its address read there in a browser 2026-12-04", date: "2026-12-04" }], page: { title: "Eloy Jump Weather (unofficial)", heading: "Eloy Jump Weather (unofficial)", disclaimerNames: "Skydive Arizona", beta: "In beta: this page is new and still being built and checked. Expect changes, and gaps.", statement: "Unofficial: not run by, affiliated with or approved by Skydive Arizona. Their staff, briefings and posted rules always come first.", url: "https://amelia-m.github.io/eloy-jump-weather/", qrRows: ["111111100010110011011001001111111", "100000100100011101000010001000001", "101110101011110111100110101011101", "101110101001101010010001101011101", "101110101011010100100111101011101", "100000101000111110000100101000001", "111111101010101010101010101111111", "000000001111101100010111100000000", "101111100010111101000000101111100", "010111000100101010111001001101111", "110000101011000110100010110010110", "011000001000101110001110010011101", "101001101110100100101011010111001", "100011010101011110011011001001111", "010101101000010001101110011011110", "101111001011100010100110011001100", "110010110011000001101010110110001", "110110000000010011111101001101101", "111011111000001111001000000110110", "111000010011111011100100010111110", "010111111000100010011010110011011", "100100010001001101111001011001001", "101000110100100111001110100001110", "100011001001110100101110110011100", "100100101010011101010001111111010", "000000001000111000111100100010101", "111111100001110110101111101010100", "100000101101011010011111100011110", "101110101111110000101010111111001", "101110101011110111010001110010111", "101110101011100000100011001100100", "100000100000101010011100010010100", "111111101010101001000011100100010"], maintainer: "this page's maintainer" }, display: { tempScaleTopC: { c: 46, source: "this page's maintainer", date: "2026-12-09" }, speedBarFullKt: { kt: 50, source: "this page's maintainer", date: "2026-12-04" } }, extras: { pageCount: { endpoint: "https://amelia-m.goatcounter.com/count" } } };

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
var FT_PER_M = 3.280839895;
var mToFt = (m) => m * FT_PER_M;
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
].sort((a, b) => b - a), OPEN_METEO_HEIGHT_LEVELS_M = [80, 120, 180];
function openMeteoHourlyVariables() {
  let vars = ["wind_speed_10m", "wind_direction_10m", "temperature_2m", ...OPEN_METEO_CLOUD_VARIABLES];
  for (let h of OPEN_METEO_HEIGHT_LEVELS_M)
    vars.push(`wind_speed_${h}m`, `wind_direction_${h}m`, `temperature_${h}m`);
  for (let p of OPEN_METEO_ALL_PRESSURE_LEVELS)
    vars.push(
      `wind_speed_${p}hPa`,
      `wind_direction_${p}hPa`,
      `geopotential_height_${p}hPa`,
      `temperature_${p}hPa`
    );
  return vars;
}
var OPEN_METEO_CLOUD_VARIABLES = ["cloud_cover", "cloud_cover_low", "cloud_cover_mid", "cloud_cover_high"];
function normalizeOpenMeteoClouds(data) {
  let at = (key, i) => {
    let v = data.hourly[key]?.[i];
    return typeof v == "number" && Number.isFinite(v) ? v : null;
  }, [total, low, mid, high] = OPEN_METEO_CLOUD_VARIABLES;
  return data.hourly.time.map((t, i) => ({
    time: Date.parse(t),
    totalPct: at(total, i),
    lowPct: at(low, i),
    midPct: at(mid, i),
    highPct: at(high, i)
  })).filter((h) => Number.isFinite(h.time));
}
var OPEN_METEO_FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
function openMeteoWindsUrl(lat, lon, model) {
  return `${OPEN_METEO_FORECAST_URL}?latitude=${lat}&longitude=${lon}&hourly=${openMeteoHourlyVariables().join(",")}&wind_speed_unit=kn&forecast_days=2&timeformat=unixtime&timezone=UTC` + (model ? `&models=${model}` : "");
}
var OPEN_METEO_RRFS_MODEL = "ncep_rrfs_conus";
function coerceOpenMeteoTimes(data) {
  let t = data.hourly.time;
  return t.length > 0 && typeof t[0] == "number" ? {
    ...data,
    hourly: {
      ...data.hourly,
      time: t.map((sec) => new Date(sec * 1e3).toISOString())
    }
  } : data;
}
function normalizeOpenMeteo(data, now) {
  let times = data.hourly.time.map((t) => Date.parse(t));
  if (times.length === 0) return { samples: [], validMs: null, schulze: { levels: [], groundFtMsl: null } };
  let idx = nearestIndex(times, now);
  return { samples: samplesAtIndex(data, idx), validMs: times[idx], schulze: schulzeSamplesAtIndex(data, idx) };
}
function schulzeSamplesAtIndex(data, idx) {
  let elevM = data.elevation;
  return {
    levels: pressureSamples(data, idx, OPEN_METEO_PRESSURE_LEVELS, { keepUnderground: !0 }),
    groundFtMsl: typeof elevM == "number" ? mToFt(elevM) : null
  };
}
function pressureSamples(data, idx, levels, { keepUnderground }) {
  let num = (key) => {
    let v = data.hourly[key]?.[idx];
    return typeof v == "number" && Number.isFinite(v) ? v : null;
  }, elevM = data.elevation, out = [];
  for (let p of levels) {
    let spd = num(`wind_speed_${p}hPa`), dir = num(`wind_direction_${p}hPa`), gph = num(`geopotential_height_${p}hPa`);
    spd == null || dir == null || gph == null || !keepUnderground && elevM != null && gph < elevM || out.push({ heightFtMsl: mToFt(gph), speedKt: spd, directionDeg: dir, tempC: num(`temperature_${p}hPa`) });
  }
  return out;
}
function samplesAtIndex(data, idx) {
  let samples = [], num = (key) => {
    let val = data.hourly[key]?.[idx];
    return typeof val == "number" && Number.isFinite(val) ? val : null;
  }, surfaceSpd = num("wind_speed_10m"), surfaceDir = num("wind_direction_10m"), elevM = data.elevation;
  if (surfaceSpd != null && surfaceDir != null && typeof elevM == "number" && samples.push({
    heightFtMsl: mToFt(elevM + 10),
    speedKt: surfaceSpd,
    directionDeg: surfaceDir,
    tempC: num("temperature_2m"),
    // This one is the ground wind. Now that sub-surface pressure levels are
    // dropped above, it is normally the lowest sample; lowest or not, it is
    // what lets interpolateWindsAloft fill down to a field elevation that
    // sits below the model's surface + 10 m. See RawWindSample.isSurface.
    isSurface: !0
  }), typeof elevM == "number")
    for (let h of OPEN_METEO_HEIGHT_LEVELS_M) {
      let spd = num(`wind_speed_${h}m`), dir = num(`wind_direction_${h}m`);
      spd == null || dir == null || samples.push({
        heightFtMsl: mToFt(elevM + h),
        speedKt: spd,
        directionDeg: dir,
        tempC: num(`temperature_${h}m`),
        fixedHeightM: h
      });
    }
  return samples.push(...pressureSamples(data, idx, OPEN_METEO_ALL_PRESSURE_LEVELS, { keepUnderground: !1 })), samples;
}
function nearestIndex(times, target) {
  let best = 0, bestDiff = 1 / 0;
  for (let i = 0; i < times.length; i++) {
    let d = Math.abs(times[i] - target);
    d < bestDiff && (bestDiff = d, best = i);
  }
  return best;
}

// src/domain/windsAloft.ts
function interpolateWindsAloft(samples, fieldElevationFt, targetAltitudesFtAgl) {
  let sorted = [...samples].sort((a, b) => a.heightFtMsl - b.heightFtMsl);
  if (sorted.length === 0) return [];
  let out = [];
  for (let agl of targetAltitudesFtAgl) {
    let msl = fieldElevationFt + agl, s = sampleAt(sorted, msl);
    s !== null && out.push({
      altitudeFtAgl: agl,
      altitudeFtMsl: Math.round(msl),
      speedKt: Math.round(s.speedKt),
      directionDeg: Math.round((s.directionDeg % 360 + 360) % 360),
      // A tenth, not whole degrees: the card converts to °F when asked, and
      // converting an already-rounded °C could put it a degree off.
      tempC: s.tempC != null ? Math.round(s.tempC * 10) / 10 : null
    });
  }
  return out;
}
function sampleAt(sorted, msl) {
  let first = sorted[0], last = sorted[sorted.length - 1];
  if (msl < first.heightFtMsl) {
    let surface = sorted.find((s) => s.isSurface);
    return surface ? { speedKt: surface.speedKt, directionDeg: surface.directionDeg, tempC: surface.tempC ?? null } : null;
  }
  if (msl >= last.heightFtMsl)
    return msl === last.heightFtMsl ? { speedKt: last.speedKt, directionDeg: last.directionDeg, tempC: last.tempC ?? null } : null;
  for (let i = 0; i < sorted.length - 1; i++) {
    let lo = sorted[i], hi = sorted[i + 1];
    if (msl >= lo.heightFtMsl && msl <= hi.heightFtMsl) {
      let span = hi.heightFtMsl - lo.heightFtMsl, t = span === 0 ? 0 : (msl - lo.heightFtMsl) / span, tempC = lo.tempC != null && hi.tempC != null ? lo.tempC + t * (hi.tempC - lo.tempC) : null;
      return {
        speedKt: lo.speedKt + t * (hi.speedKt - lo.speedKt),
        directionDeg: interpAngle(lo.directionDeg, hi.directionDeg, t),
        tempC
      };
    }
  }
  return null;
}
function interpAngle(a, b, t) {
  let diff = (b - a + 540) % 360 - 180;
  return a + diff * t;
}
function interpolateAsSchulze(levels, groundFtMsl, targetAltitudesFtAgl) {
  let sorted = [...levels].sort((a, b) => a.heightFtMsl - b.heightFtMsl);
  if (sorted.length < 2) return [];
  let out = [];
  for (let agl of targetAltitudesFtAgl) {
    let msl = groundFtMsl + agl, above = sorted.findIndex((s) => s.heightFtMsl >= msl);
    if (above === -1 || above === 0 && msl < sorted[0].heightFtMsl && agl !== 0) continue;
    let [lo, hi] = above === 0 ? [sorted[0], sorted[1]] : [sorted[above - 1], sorted[above]], span = hi.heightFtMsl - lo.heightFtMsl, t = span === 0 ? 0 : (msl - lo.heightFtMsl) / span, tempC = lo.tempC != null && hi.tempC != null ? lo.tempC + t * (hi.tempC - lo.tempC) : null;
    out.push({
      altitudeFtAgl: agl,
      altitudeFtMsl: Math.round(msl),
      speedKt: Math.round(Math.max(0, lo.speedKt + t * (hi.speedKt - lo.speedKt))),
      directionDeg: Math.round((interpAngle(lo.directionDeg, hi.directionDeg, t) % 360 + 360) % 360),
      tempC: tempC != null ? Math.round(tempC * 10) / 10 : null
    });
  }
  return out;
}
function levelDiffs(levels, base) {
  let byAlt = new Map(base.map((l) => [l.altitudeFtAgl, l])), out = [];
  for (let l of levels) {
    let b = byAlt.get(l.altitudeFtAgl);
    b && out.push({
      ft: l.altitudeFtAgl,
      dDir: (l.directionDeg - b.directionDeg + 540) % 360 - 180,
      dSpd: l.speedKt - b.speedKt,
      dT: l.tempC != null && b.tempC != null ? Math.round((l.tempC - b.tempC) * 10) / 10 : null
    });
  }
  return out;
}

// src/domain/modelCompare.ts
function cloudAt(hours, validMs) {
  let h = hours.find((x) => x.time === validMs);
  return !h || [h.totalPct, h.lowPct, h.midPct, h.highPct].every((v) => v == null) ? null : { total: h.totalPct, low: h.lowPct, mid: h.midPct, high: h.highPct };
}
function rrfsLogOf(answer, run, now, validMs, defaultLevels, elevationFt, defaultCloud = null) {
  let model = OPEN_METEO_RRFS_MODEL;
  if ("error" in answer) return { model, run, error: answer.error };
  try {
    let coerced = coerceOpenMeteoTimes(answer.raw), n = normalizeOpenMeteo(coerced, now);
    if (n.validMs == null || n.samples.length === 0) return { model, run, error: "no usable hour" };
    if (n.validMs !== validMs) return { model, run, error: `a different hour: ${new Date(n.validMs).toISOString()}` };
    let levels = interpolateWindsAloft(n.samples, elevationFt, WINDS_ALOFT_LEVELS_AGL);
    return {
      model,
      run,
      // How much of the profile the model serves: every sample the request
      // names that came back with a wind, and the rows they reach. The RRFS
      // had no 180 m wind on 2026-11-24, so its 500 ft row is built from
      // fewer samples than the default's; the count says when that changes.
      samples: n.samples.length,
      levels: levels.length,
      rows: levelDiffs(levels, defaultLevels),
      ...cloudPair(cloudAt(normalizeOpenMeteoClouds(coerced), validMs), defaultCloud)
    };
  } catch (e) {
    return { model, run, error: `unreadable body: ${e.message}` };
  }
}
function cloudPair(rrfs, def) {
  return rrfs && def ? { cloud: { rrfs, default: def } } : {};
}

// src/domain/runAge.ts
function runsSeen(reads) {
  let ok = reads.filter((r) => r != null);
  if (ok.length === 0) return null;
  let key = (r) => `${r.init ?? ""}|${r.avail ?? ""}`;
  return { ...[...ok].sort((a, b) => key(b).localeCompare(key(a)))[0], reads: ok.length, variants: new Set(ok.map(key)).size };
}

// src/domain/surfaceWindSources.ts
var finite = (v) => typeof v == "number" && Number.isFinite(v) ? v : null, iso = (ms) => new Date(ms).toISOString();
function openMeteoRunMeta(raw) {
  let t = (s) => finite(s) == null ? null : iso(s * 1e3);
  return {
    init: t(raw.last_run_initialisation_time),
    modified: t(raw.last_run_modification_time),
    avail: t(raw.last_run_availability_time),
    stepS: finite(raw.temporal_resolution_seconds)
  };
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
var angular = (a, b) => ((a - b + 540) % 360 + 360) % 360 - 180;

// src/domain/runSplit.ts
var PAIR_WITHIN_FT = 150, MISMATCH_DIR_DEG = 5, MISMATCH_SPD_KT = 2, MIN_PAIRS = 3, MIN_BAD = 2, TOP_FT_AGL = 14e3;
function rawGap(ours, theirs) {
  let pairs = 0, bad = 0, maxDir = 0, maxSpd = 0;
  for (let t of theirs) {
    if (t.ftAgl < 0 || t.ftAgl > TOP_FT_AGL) continue;
    let best = null;
    for (let o of ours) {
      let d = Math.abs(o.ftAgl - t.ftAgl);
      d <= PAIR_WITHIN_FT && (best == null || d < Math.abs(best.ftAgl - t.ftAgl)) && (best = o);
    }
    if (!best) continue;
    pairs += 1;
    let dDir = Math.abs(angular(best.dir, t.dir)), dSpd = Math.abs(best.spd - t.spd);
    Number.isFinite(dDir) && (maxDir = Math.max(maxDir, dDir)), Number.isFinite(dSpd) && (maxSpd = Math.max(maxSpd, dSpd)), (dDir > MISMATCH_DIR_DEG || dSpd > MISMATCH_SPD_KT) && (bad += 1);
  }
  return {
    pairs,
    bad,
    maxDir,
    maxSpd: Math.round(maxSpd * 10) / 10,
    mismatch: pairs >= MIN_PAIRS ? bad >= MIN_BAD : null
  };
}
function appRawLevels(samples, elevFt) {
  return samples.filter((x) => !x.isSurface && x.fixedHeightM == null).map((x) => ({
    ftAgl: x.heightFtMsl - elevFt,
    dir: x.directionDeg,
    spd: x.speedKt
  }));
}
function schulzeRawLevels(his) {
  return his.altFtRaw.map((a) => ({ ftAgl: a, dir: his.directionRaw[a] ?? NaN, spd: his.speedRaw[a] ?? NaN }));
}
var STRETCH_GAP_MS = 10 * 6e4;

// scripts/collectorClient.ts
function clientName(job) {
  return `eloy-jump-weather-data (github.com/amelia-m/eloy-jump-weather-data) ${job}`;
}

// scripts/schulzeFetch.ts
var SCHULZE_BROWSER_UA = "Mozilla/5.0";
async function schulze(hourOffset) {
  let dz = SITE.dz, url = `https://www.markschulze.net/winds/winds_openmeteo.php?lat=${dz.lat}&lon=${dz.lon}&hourOffset=${hourOffset}&referrer=MSWA2024`;
  try {
    let res = await fetch(url, {
      headers: {
        Referer: "https://www.markschulze.net/winds/",
        "User-Agent": SCHULZE_BROWSER_UA
      },
      signal: AbortSignal.timeout(2e4)
    });
    if (!res.ok) return null;
    let text = await res.text();
    return text.trimStart().startsWith("{") ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}
var RUN_DOMAINS = ["ncep_hrrr_conus", "ncep_gfs025"], RUN_META_READS = 3;
async function runMetaOnce(domain) {
  try {
    let res = await fetch(`https://api.open-meteo.com/data/${domain}/static/meta.json`, {
      headers: { "User-Agent": clientName("schulze-compare") },
      signal: AbortSignal.timeout(1e4)
    });
    return res.ok ? openMeteoRunMeta(await res.json()) : null;
  } catch {
    return null;
  }
}
async function runMeta(domain) {
  return runsSeen(await Promise.all(Array.from({ length: RUN_META_READS }, () => runMetaOnce(domain))));
}

// scripts/schulzeCompare.ts
var UA = { "User-Agent": clientName("schulze-compare") }, record = (obj) => `@@parity ${JSON.stringify(obj)}`;
function rowDiff(l, ms, k) {
  return {
    dDir: (l.directionDeg - ms.direction[k] + 540) % 360 - 180,
    dSpd: l.speedKt - ms.speed[k],
    dT: l.tempC != null ? Math.round((l.tempC - ms.temp[k]) * 10) / 10 : null
  };
}
async function rrfsAnswer(lat, lon) {
  try {
    let res = await fetch(openMeteoWindsUrl(lat, lon, OPEN_METEO_RRFS_MODEL), { headers: UA, signal: AbortSignal.timeout(2e4) });
    return res.ok ? { raw: await res.json() } : { error: `HTTP ${res.status}` };
  } catch (e) {
    return { error: e.message };
  }
}
async function compareSchulze(opts = {}) {
  let dz = SITE.dz, now = Date.now(), out = ["", "=== Winds aloft vs Mark Schulze ==="], runsP = Promise.all(RUN_DOMAINS.map(async (d) => [d, await runMeta(d)])).then(Object.fromEntries), rrfsP = Promise.all([rrfsAnswer(dz.lat, dz.lon), runMeta(OPEN_METEO_RRFS_MODEL)]), raw;
  try {
    let res = await fetch(openMeteoWindsUrl(dz.lat, dz.lon), { headers: UA, signal: AbortSignal.timeout(2e4) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    raw = await res.json();
  } catch (e) {
    return [...out, `Open-Meteo could not be read: ${e.message}`, record({ kind: "schulze", at: new Date(now).toISOString(), error: `open-meteo: ${e.message}`, dz: `${SITE.dz.lat},${SITE.dz.lon}`, omRuns: await runsP })];
  }
  let normalised;
  try {
    normalised = normalizeOpenMeteo(coerceOpenMeteoTimes(raw), now);
  } catch (e) {
    return [...out, `Open-Meteo's answer could not be read: ${e.message}`, record({ kind: "schulze", at: new Date(now).toISOString(), error: `open-meteo: unreadable body: ${e.message}`, dz: `${SITE.dz.lat},${SITE.dz.lon}`, omRuns: await runsP })];
  }
  let { samples, validMs, schulze: hisWay } = normalised, levels = interpolateWindsAloft(samples, dz.elevationFt, WINDS_ALOFT_LEVELS_AGL), asSchulzeLevels = hisWay.groundFtMsl != null ? interpolateAsSchulze(hisWay.levels, hisWay.groundFtMsl, WINDS_ALOFT_LEVELS_AGL) : [];
  if (validMs == null || levels.length === 0)
    return [...out, "Open-Meteo answered with no usable hour.", record({ kind: "schulze", at: new Date(now).toISOString(), error: "open-meteo: no usable hour", dz: `${SITE.dz.lat},${SITE.dz.lon}`, omRuns: await runsP })];
  let appHour = new Date(validMs).getUTCHours(), [rrfsRaw, rrfsRun] = await rrfsP, defaultCloud = cloudAt(normalizeOpenMeteoClouds(coerceOpenMeteoTimes(raw)), validMs), rrfs = rrfsLogOf(rrfsRaw, rrfsRun, now, validMs, levels, dz.elevationFt, defaultCloud), hourInProgress = Math.floor(now / 36e5) * 36e5, gapHours = Math.round((validMs - hourInProgress) / 36e5), [m0, m1] = opts.oneRequest ? gapHours === 1 ? [null, await schulze(1)] : [await schulze(0), null] : await Promise.all([schulze(0), schulze(1)]), ms = [m0, m1].find((m) => m != null && Number(m.validtime) === appHour) ?? null;
  out.push(
    `app valid ${new Date(validMs).toISOString()} (now ${new Date(now).toISOString()}); Schulze offsets 0\u2192${m0?.validtime ?? (opts.oneRequest && gapHours === 1 ? "not asked" : "unreachable")}Z 1\u2192${m1?.validtime ?? (opts.oneRequest && gapHours !== 1 ? "not asked" : "unreachable")}Z`
  );
  let appHourLabel = `${String(appHour).padStart(2, "0")}Z`, unaligned;
  if (m0 != null && Number(m0.validtime) !== appHour) {
    let rows2 = [];
    for (let l of levels) {
      let k = String(l.altitudeFtAgl);
      k in m0.direction && rows2.push({
        ft: l.altitudeFtAgl,
        dDir: (l.directionDeg - m0.direction[k] + 540) % 360 - 180,
        dSpd: l.speedKt - m0.speed[k]
      });
    }
    let worst = rows2.reduce((w, r) => Math.max(w, Math.abs(r.dDir)), 0);
    out.push(
      `unaligned at this minute: Schulze's page shows ${m0.validtime}Z, this card ${appHourLabel}; largest row difference between those two tables ${worst}\xB0`
    ), unaligned = { hoursDiffer: !0, maxDir: worst, rows: rows2 };
  } else m0 != null && (out.push(`unaligned at this minute: both show ${m0.validtime}Z`), unaligned = { hoursDiffer: !1, maxDir: null });
  let base = {
    kind: "schulze",
    at: new Date(now).toISOString(),
    appHour: appHourLabel,
    pageHour: m0 ? `${m0.validtime}Z` : null,
    ...opts.oneRequest ? { oneRequest: !0 } : {},
    gapHours,
    minute: new Date(now).getUTCMinutes(),
    // The point both sides were read at, from 2026-10-08, when SITE.dz moved
    // from the field south-west of the runway (40.8675,-96.11) to the
    // landing area: the model's ground differs between them, and with it the
    // Surface row's path and the datum gap. Records without it are the old
    // point's.
    dz: `${SITE.dz.lat},${SITE.dz.lon}`,
    unaligned,
    omRuns: await runsP,
    rrfs
  };
  if (out.push(
    rrfs.error != null ? `RRFS (${rrfs.model}) at the same hour: ${rrfs.error}` : `RRFS (${rrfs.model}) minus the default table, same hour (${rrfs.samples} samples, ${rrfs.levels} rows): ` + (rrfs.rows ?? []).map((r) => `${r.ft}: ${r.dDir}\xB0/${r.dSpd} kt`).join("  ")
  ), rrfs.cloud) {
    let c = (x) => `${x.total ?? "-"}% (low ${x.low ?? "-"}, mid ${x.mid ?? "-"}, high ${x.high ?? "-"})`;
    out.push(`cloud cover, same hour: RRFS ${c(rrfs.cloud.rrfs)} \xB7 default ${c(rrfs.cloud.default)}`);
  }
  if (ms == null)
    return [...out, "No Schulze table for the same hour; nothing compared.", record({ ...base, aligned: null })];
  let surface = samples.find((x) => x.isSurface) ?? null, ourKt = surface ? Math.round(surface.speedKt * 10) / 10 : null;
  out.push(
    `ground row: this dashboard ${surface ? `${surface.directionDeg}\xB0 / ${ourKt} kt (${Math.round(surface.speedKt * 1.852 * 10) / 10} km/h)` : "\u2014"} \xB7 Schulze's groundDir/groundSpd ${ms.groundDir}\xB0 / ${ms.groundSpd} kt`
  );
  let rawMismatch = rawGap(appRawLevels(samples, dz.elevationFt), schulzeRawLevels(ms)).mismatch;
  out.push(
    "app raw samples (ft AGL: dir/kt): " + samples.map((x) => `${Math.round(x.heightFtMsl - dz.elevationFt)}: ${x.directionDeg}/${x.speedKt}`).join("  ")
  ), out.push(
    "Schulze raw levels (ft AGL: dir/kt): " + ms.altFtRaw.filter((a) => a <= 14e3).map((a) => `${a}: ${ms.directionRaw[a]}/${ms.speedRaw[a]}`).join("  ")
  ), out.push("ft AGL   app dir/kt/\xB0C   Schulze dir/kt/\xB0C   \u0394dir  \u0394kt  \u0394\xB0C");
  let maxDir = 0, maxSpd = 0, rows = [];
  for (let l of levels) {
    let k = String(l.altitudeFtAgl);
    if (!(k in ms.direction)) continue;
    let { dDir, dSpd, dT } = rowDiff(l, ms, k);
    rows.push({ ft: l.altitudeFtAgl, dDir, dSpd, dT }), maxDir = Math.max(maxDir, Math.abs(dDir)), maxSpd = Math.max(maxSpd, Math.abs(dSpd)), out.push(
      `${k.padStart(6)}   ${`${l.directionDeg}/${l.speedKt}/${l.tempC ?? "-"}`.padEnd(15)} ${`${ms.direction[k]}/${ms.speed[k]}/${ms.temp[k]}`.padEnd(19)} ${String(dDir).padStart(4)} ${String(dSpd).padStart(4)}  ${dT == null ? "-" : dT.toFixed(1)}`
    );
  }
  out.push(`largest difference: ${maxDir}\xB0 direction, ${maxSpd} kt speed`);
  let asSchulzeRows = [];
  for (let l of asSchulzeLevels) {
    let k = String(l.altitudeFtAgl);
    k in ms.direction && asSchulzeRows.push({ ft: l.altitudeFtAgl, ...rowDiff(l, ms, k) });
  }
  return out.push(
    "built as Schulze (his levels, his ground, his Surface rule): " + asSchulzeRows.map((r) => `${r.ft}: ${r.dDir}\xB0/${r.dSpd} kt`).join("  ")
  ), out.push(
    record({
      ...base,
      aligned: { rows },
      asSchulze: { rows: asSchulzeRows },
      rawMismatch,
      ground: { ourKt, ourShownKt: levels.find((l) => l.altitudeFtAgl === 0)?.speedKt ?? null, theirKt: ms.groundSpd }
    })
  ), out;
}

// src/domain/schulzeSchedule.ts
var dayMs = (ymd) => Date.parse(`${ymd}T00:00:00Z`), SCHULZE_ONE_REQUEST_FROM = "2027-01-22";
function requestsPerRunOn(ms) {
  return ms >= dayMs(SCHULZE_ONE_REQUEST_FROM) ? 1 : 2;
}

// scripts/schulzeCompareMain.ts
var LIMIT_MS = 12e4, timer = setTimeout(() => {
  console.error(`schulze comparison: over ${LIMIT_MS / 1e3} s, stopped`), process.exit(1);
}, LIMIT_MS);
compareSchulze({ oneRequest: requestsPerRunOn(Date.now()) === 1 }).then(
  (lines) => {
    clearTimeout(timer), process.stdout.write(lines.join(`
`) + `
`);
  },
  (e) => {
    console.error(e), process.exit(1);
  }
);
