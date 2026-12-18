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
var FT_PER_M = 3.280839895, M_PER_SM = 1609.344, HPA_PER_INHG = 33.8639;
var mToFt = (m) => m * FT_PER_M, mToSm = (m) => m / M_PER_SM, hpaToInHg = (hpa) => hpa / HPA_PER_INHG;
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
var round = (n, places = 0) => {
  let f = 10 ** places;
  return Math.round(n * f) / f;
};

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
  let { site, stations } = config, station2 = stations.reporting, iem = station2.feeds.find((f) => f.feed === "iem"), nws = station2.feeds.find((f) => f.feed === "nws");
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
      ...nws ? { nwsId: nws.id } : {},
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

// src/domain/hourlySky.ts
function weatherLabel(values) {
  let words = (s) => (s ?? "").replace(/_/g, " ").trim(), parts = (values ?? []).filter((v) => words(v.weather) !== "").map((v) => [words(v.coverage), words(v.intensity), words(v.weather)].filter((w) => w !== "").join(" "));
  return parts.length > 0 ? parts.join(", ") : null;
}

// src/domain/normalize.ts
var CEILING_COVERS = ["BKN", "OVC", "VV"], NO_CLOUD_COVERS = ["SKC", "CLR", "NSC", "NCD"];
function ceilingFromLayers(layers, ordered) {
  if (layers.length === 0) return { ftAgl: null, state: "unreported" };
  let ceilings = layers.filter((l) => CEILING_COVERS.includes(l.cover));
  if (ceilings.length === 0) return { ftAgl: null, state: "known" };
  if (ordered) {
    let first = ceilings[0];
    return first.baseFtAgl == null ? { ftAgl: null, state: "height-unknown" } : { ftAgl: first.baseFtAgl, state: "known" };
  }
  return ceilings.some((l) => l.baseFtAgl == null) ? { ftAgl: null, state: "height-unknown" } : { ftAgl: Math.min(...ceilings.map((l) => l.baseFtAgl)), state: "known" };
}
var SKY_COVERS = ["SKC", "CLR", "NSC", "NCD", "FEW", "SCT", "BKN", "OVC", "VV"];
function skyCoverOf(s) {
  let c = (s ?? "").trim().toUpperCase();
  return SKY_COVERS.includes(c) ? c : null;
}
function decodedSkyLayers(layers) {
  let out = [];
  for (let l of layers) {
    let cover = skyCoverOf(l.cover);
    if (cover == null) return [];
    out.push({ cover, baseFtAgl: l.baseFtAgl });
  }
  return out;
}
var SKY_GROUP = /^(SKC|CLR|NSC|NCD|FEW|SCT|BKN|OVC|VV)(\d{3}|\/\/\/)?(CB|TCU)?$/;
function parseSkyGroups(raw) {
  let body = raw.split(" RMK ")[0], layers = [];
  for (let token of body.split(/\s+/)) {
    let m = SKY_GROUP.exec(token);
    if (!m) continue;
    let height = m[2];
    layers.push({
      cover: m[1],
      baseFtAgl: height != null && height !== "///" ? Number(height) * 100 : null
    });
  }
  return layers;
}
var SKY_BASE_SLACK_FT = 60;
function compareSkyDecodes(fromText, fromDecode) {
  return fromText.length === 0 && fromDecode.length === 0 ? "not-reported" : fromText.length === 0 ? "text-empty" : fromDecode.length === 0 ? "decode-empty" : fromText.length === fromDecode.length && fromText.every((l, i) => {
    let d = fromDecode[i];
    return NO_CLOUD_COVERS.includes(l.cover) ? NO_CLOUD_COVERS.includes(d.cover) : l.cover !== d.cover ? !1 : l.baseFtAgl == null || d.baseFtAgl == null ? l.baseFtAgl === d.baseFtAgl : Math.abs(l.baseFtAgl - d.baseFtAgl) <= SKY_BASE_SLACK_FT;
  }) ? "agrees" : "decode-differs";
}
function normalizeNwsObservation(obs, fallbackStationId) {
  let p = obs.properties, raw = p.rawMessage ?? "", rawSky = parseSkyGroups(raw), decodedSky = decodedSkyLayers(
    (p.cloudLayers ?? []).map((l) => ({
      cover: l.amount,
      baseFtAgl: l.base?.value != null ? Math.round(mToFt(l.base.value)) : null
    }))
  ), skyLayers = rawSky.length > 0 ? rawSky : decodedSky, skyDecode = compareSkyDecodes(rawSky, decodedSky), ceiling = ceilingFromLayers(skyLayers, rawSky.length > 0).ftAgl, temps = tempsFromRaw(raw) ?? { tempC: p.temperature?.value ?? null, dewpointC: p.dewpoint?.value ?? null }, textWind = windFromRaw(raw), textVisibilitySm = visibilityFromRaw(raw), wxString = (p.presentWeather ?? []).map((w) => w.rawString).filter((s) => !!s).join(" ") || null;
  return {
    station: stationIdFromUrl(p.station) ?? fallbackStationId,
    observedAt: Date.parse(p.timestamp),
    raw,
    wind: textWind ?? {
      // Calm has no direction (SurfaceWind): NWS's decode gives calm 0°,
      // which no card shows, and the IEM path already nulls it.
      directionDeg: p.windSpeed?.value != null && round(convertObsSpeed(p.windSpeed)) === 0 ? null : p.windDirection?.value ?? null,
      // null = wind speed not reported (NWS sends value:null when the sensor
      // reading fails QC); a genuine calm comes through as 0.
      speedKt: p.windSpeed?.value != null ? round(convertObsSpeed(p.windSpeed)) : null,
      gustKt: p.windGust?.value != null ? round(convertObsSpeed(p.windGust)) : null
    },
    // To the sixteenth of a mile the METAR's fractions are in (1/4 SM is
    // 402 m; NWS encodes 10 SM as 16090 m, a sixteenth short), as IEM's
    // decode keeps them; rounded to a tenth, 1/4 SM read 0.3.
    visibilitySm: textVisibilitySm ?? (p.visibility?.value != null ? Math.round(mToSm(p.visibility.value) * 16) / 16 : null),
    skyLayers,
    skyFromText: rawSky.length > 0,
    ceilingFtAgl: ceiling,
    skyDecode,
    tempC: temps.tempC,
    dewpointC: temps.dewpointC,
    // Prefer the altimeter setting parsed from the raw METAR; fall back to
    // the API's barometricPressure (Pa → inHg) only if the raw text lacks an
    // A/Q group. Despite its name it carries the altimeter setting, not the
    // station pressure: KPMV's A2993 came back as 101360 Pa, 29.93 inHg,
    // read 2026-10-09, where the station pressure at 1,204 ft is near 28.6.
    altimeterInHg: altimeterFromRaw(raw) ?? (p.barometricPressure?.value != null ? round2(p.barometricPressure.value / 3386.389) : null),
    wxString
  };
}
function stationIdFromUrl(url) {
  if (!url) return null;
  let parts = url.split("/").filter(Boolean);
  return parts.length ? parts[parts.length - 1] : null;
}
function convertObsSpeed(q) {
  let v = q.value ?? 0;
  return q.unitCode && /m_s|m\/s/i.test(q.unitCode) ? v * 1.943844 : v / 1.852;
}
function altimeterFromRaw(raw) {
  let a = /\bA(\d{2})(\d{2})\b/.exec(raw);
  if (a) return +`${a[1]}.${a[2]}`;
  let q = /\bQ(\d{3,4})\b/.exec(raw);
  return q ? round2(hpaToInHg(Number(q[1]))) : null;
}
var metarBody = (raw) => raw.split(/\sRMK\s/)[0];
function windFromRaw(raw) {
  let m = metarBody(raw).match(/(?:^|\s)(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT(?=\s|$)/);
  if (!m) return null;
  let speedKt = Number(m[2]);
  return {
    directionDeg: m[1] === "VRB" || speedKt === 0 ? null : Number(m[1]),
    speedKt,
    gustKt: m[3] !== void 0 ? Number(m[3]) : null
  };
}
function visibilityFromRaw(raw) {
  let m = metarBody(raw).match(/(?:^|\s)(?:(\d{1,2}) )?(\d{1,2})(?:\/(\d{1,2}))?SM(?=\s|$)/);
  if (!m) return null;
  let whole = m[1] !== void 0 ? Number(m[1]) : 0, part = m[3] !== void 0 ? Number(m[2]) / Number(m[3]) : Number(m[2]);
  if (m[1] !== void 0 && m[3] === void 0) return null;
  let sm = whole + part;
  return Number.isFinite(sm) ? sm : null;
}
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
  let available = Math.floor((end - start) / 36e5) + 1, count = Math.min(maxHours, Math.max(0, available)), out = [];
  for (let i = 0; i < count; i++) {
    let t = start + i * 36e5;
    out.push({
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
  return out;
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
var round2 = (n) => Math.round(n * 100) / 100, OPEN_METEO_PRESSURE_LEVELS = [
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

// src/domain/iem.ts
var fToC = (f) => round((f - 32) * 5 / 9, 1);
function normalizeIemCurrent(rec, stationId) {
  let observedAt = rec.utc_valid ? Date.parse(rec.utc_valid) : NaN;
  if (!Number.isFinite(observedAt)) return null;
  let raw = rec.raw ?? "", rawSky = parseSkyGroups(raw), decodedSky = decodedSkyLayers(
    [1, 2, 3, 4].map((i) => ({
      cover: rec[`skyc${i}`],
      baseFtAgl: rec[`skyl${i}`] ?? null
    })).filter((l) => l.cover != null && l.cover.trim() !== "")
  ), skyLayers = rawSky.length > 0 ? rawSky : decodedSky, ceiling = ceilingFromLayers(skyLayers, rawSky.length > 0).ftAgl, temps = tempsFromRaw(raw) ?? {
    tempC: rec.tmpf != null ? fToC(rec.tmpf) : null,
    dewpointC: rec.dwpf != null ? fToC(rec.dwpf) : null
  }, speed = rec.sknt ?? null, gust = rec.gust == null || rec.gust === "" ? null : Number(rec.gust), wx = Array.isArray(rec.wxcodes) ? rec.wxcodes.join(" ") : rec.wxcodes;
  return {
    station: stationId,
    observedAt,
    raw,
    source: "iem",
    wind: {
      // Calm and variable have no direction (see SurfaceWind).
      directionDeg: speed === 0 || rec.drct == null || /\bVRB\d/.test(raw) ? null : rec.drct,
      speedKt: speed,
      gustKt: gust != null && Number.isFinite(gust) ? gust : null
    },
    visibilitySm: rec.vsby ?? null,
    skyLayers,
    skyFromText: rawSky.length > 0,
    ceilingFtAgl: ceiling,
    skyDecode: compareSkyDecodes(rawSky, decodedSky),
    tempC: temps.tempC,
    dewpointC: temps.dewpointC,
    altimeterInHg: altimeterFromRaw(raw) ?? rec.alti ?? null,
    wxString: wx || null
  };
}
function chooseObservation(iem, nws) {
  let tag = (c, source) => ({ ...c, source });
  return iem && (!nws || iem.observedAt >= nws.observedAt) ? { current: tag(iem, "iem"), source: "iem", otherObservedAt: nws?.observedAt ?? null } : nws ? { current: tag(nws, "nws"), source: "nws", otherObservedAt: iem?.observedAt ?? null } : null;
}
function observationUrls(station2) {
  let { iemId, iemNetwork, nwsId } = station2;
  return {
    ...iemId !== void 0 && iemNetwork !== void 0 ? { iem: `https://mesonet.agron.iastate.edu/api/1/currents.json?station=${encodeURIComponent(iemId)}&network=${encodeURIComponent(iemNetwork)}` } : {},
    ...nwsId !== void 0 ? { nws: `https://api.weather.gov/stations/${encodeURIComponent(nwsId)}/observations/latest` } : {}
  };
}

// src/domain/surfaceWindSources.ts
var SURFACE_WIND_RECORD_VERSION = 3, finite = (v) => typeof v == "number" && Number.isFinite(v) ? v : null, iso = (ms) => new Date(ms).toISOString();
function openMeteoSeries(s) {
  let times = s?.time ?? [], out = [];
  return times.forEach((sec, i) => {
    finite(sec) != null && out.push({
      t: iso(sec * 1e3),
      dir: finite(s?.wind_direction_10m?.[i]),
      spd: finite(s?.wind_speed_10m?.[i]),
      gust: finite(s?.wind_gusts_10m?.[i])
    });
  }), out;
}
function openMeteoCurrent(raw) {
  let c = raw.current, t = finite(c?.time);
  return !c || t == null ? null : {
    t: iso(t * 1e3),
    dir: finite(c.wind_direction_10m),
    spd: finite(c.wind_speed_10m),
    gust: finite(c.wind_gusts_10m),
    intervalS: finite(c.interval)
  };
}
function openMeteoRunMeta(raw) {
  let t = (s) => finite(s) == null ? null : iso(s * 1e3);
  return {
    init: t(raw.last_run_initialisation_time),
    modified: t(raw.last_run_modification_time),
    avail: t(raw.last_run_availability_time),
    stepS: finite(raw.temporal_resolution_seconds)
  };
}
function maxAgeSeconds(cacheControl) {
  let m = cacheControl?.match(/(?:^|[,\s])max-age=(\d+)/);
  return m ? Number(m[1]) : null;
}
function sameWindSeries(a, b) {
  return a.length === b.length && a.every((x, i) => x.t === b[i].t && x.dir === b[i].dir && x.spd === b[i].spd && x.gust === b[i].gust);
}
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
function shownAt(r, src) {
  return src === "metar" ? r.metar?.wind ?? null : src === "omCurrent" ? r.om?.current ?? null : windAtTime(seriesOf(r, src), Date.parse(r.at), RULES[src]);
}
var angular = (a, b) => ((a - b + 540) % 360 + 360) % 360 - 180;
function maxWindDiff(a, b) {
  let byT = new Map(b.map((w) => [w.t, w])), dir = 0, spd = 0, gust = 0, matched = 0;
  for (let x of a) {
    let y = byT.get(x.t);
    y && (matched += 1, x.dir != null && y.dir != null && (dir = Math.max(dir, Math.abs(angular(x.dir, y.dir)))), x.spd != null && y.spd != null && (spd = Math.max(spd, Math.round(Math.abs(x.spd - y.spd) * 10) / 10)), x.gust != null && y.gust != null && (gust = Math.max(gust, Math.round(Math.abs(x.gust - y.gust) * 10) / 10)));
  }
  return { dir, spd, gust, matched };
}
function hasWind(series) {
  return series.some((s) => s.some((w) => w.dir != null || w.spd != null));
}
function compareWindResponses(pairs) {
  if (pairs.every(([a, b]) => sameWindSeries(a, b))) return { same: !0 };
  let d = pairs.map(([a, b]) => maxWindDiff(a, b)), present = (w) => [w.dir, w.spd, w.gust].map((v) => v == null ? "-" : "+").join(""), shapeDiffers = pairs.some(
    ([a, b]) => a.length !== b.length || a.some((x, i) => x.t !== b[i].t || present(x) !== present(b[i]))
  );
  return {
    same: !1,
    diff: {
      dir: Math.max(...d.map((x) => x.dir)),
      spd: Math.max(...d.map((x) => x.spd)),
      gust: Math.max(...d.map((x) => x.gust)),
      ...shapeDiffers ? { shapeDiffers: !0 } : {}
    }
  };
}

// scripts/surfaceWindSample.ts
var UA = "eloy-jump-weather-data (github.com/amelia-m/eloy-jump-weather-data) surface-wind-compare", { dz } = SITE, station = SITE.metarStation, feeds = observationUrls(station), HOUR = 36e5, OM_DOMAINS = ["ncep_hrrr_conus", "ncep_hrrr_conus_15min", OPEN_METEO_RRFS_MODEL], say = (lines) => {
  process.stdout.write(lines.join(`
`) + `
`);
}, msg = (e) => e instanceof Error ? e.message : String(e), RUN_BUDGET_MS = 4e4, PER_TRY_MS = 12e3, deadline = 0;
async function get(url, accept = "application/json") {
  let lastErr = new Error("no time left in the run");
  for (let attempt = 0; attempt < 3; attempt++) {
    attempt > 0 && await new Promise((r) => setTimeout(r, 1e3));
    let left = deadline - Date.now();
    if (left < 1e3) break;
    let res;
    try {
      res = await fetch(url, {
        headers: { "User-Agent": UA, Accept: accept },
        signal: AbortSignal.timeout(Math.min(PER_TRY_MS, left))
      });
    } catch (e) {
      lastErr = e;
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${new URL(url).host}`);
    return res;
  }
  let cause = lastErr instanceof Error && lastErr.cause ? ` (${msg(lastErr.cause)})` : "";
  throw new Error(`${new URL(url).host}: ${msg(lastErr)}${cause}`);
}
function bounded(p) {
  let timer2, late = new Promise((_, reject) => {
    timer2 = setTimeout(
      () => reject(new Error("ran past the run\u2019s time budget")),
      Math.max(0, deadline - Date.now()) + 1e3
    );
  });
  return Promise.race([p, late]).finally(() => clearTimeout(timer2));
}
var r1 = (v) => v == null ? null : Math.round(v * 10) / 10;
function omUrl(model) {
  let vars = "wind_speed_10m,wind_direction_10m,wind_gusts_10m";
  return `https://api.open-meteo.com/v1/forecast?latitude=${dz.lat}&longitude=${dz.lon}&current=${vars}&hourly=${vars}&minutely_15=${vars}&past_hours=2&forecast_hours=3&past_minutely_15=8&forecast_minutely_15=5&wind_speed_unit=kn&timeformat=unixtime&timezone=UTC` + (model ? `&models=${model}` : "");
}
async function sampleSurfaceWind() {
  let at = (/* @__PURE__ */ new Date()).toISOString(), atMs = Date.parse(at);
  deadline = atMs + RUN_BUDGET_MS;
  let rec = {
    kind: "surfacewind",
    v: SURFACE_WIND_RECORD_VERSION,
    at,
    dz: `${dz.lat},${dz.lon}`
  }, [metarR, nwsR, omR, omHrrrR, omRrfsR, ...metaR] = await Promise.allSettled([
    // The METAR as the dashboard picks it: IEM and NWS, the newer report.
    // Fetched here rather than through src/api, which reads import.meta.env
    // and so does not load under the live config (usairnetCompare does the
    // same).
    bounded((async () => {
      let [iem, nws] = await Promise.allSettled([
        // Each feed only where the station has it (`observationUrls`):
        // a feed it has not is no report, and nothing is asked.
        (async () => {
          if (feeds.iem === void 0) return null;
          let row = (await (await get(feeds.iem)).json()).data?.find((x) => x.station === station.iemId);
          return row ? normalizeIemCurrent(row, station.id) : null;
        })(),
        (async () => {
          if (feeds.nws === void 0) return null;
          let res = await get(feeds.nws, "application/geo+json");
          return normalizeNwsObservation(await res.json(), station.id);
        })()
      ]), iemCur = iem.status === "fulfilled" ? iem.value : null, nwsCur = nws.status === "fulfilled" ? nws.value : null, chosen = chooseObservation(iemCur, nwsCur);
      if (!chosen)
        throw new Error(
          `iem: ${iem.status === "rejected" ? msg(iem.reason) : "no report"}; nws: ${nws.status === "rejected" ? msg(nws.reason) : "no report"}`
        );
      let c = chosen.current;
      return {
        source: chosen.source,
        obsAt: new Date(c.observedAt).toISOString(),
        wind: {
          t: new Date(c.observedAt).toISOString(),
          dir: c.wind.directionDeg,
          spd: c.wind.speedKt,
          gust: c.wind.gustKt
        },
        group: metarWindGroup(c.raw),
        iemObsAt: iemCur ? new Date(iemCur.observedAt).toISOString() : null,
        nwsObsAt: nwsCur ? new Date(nwsCur.observedAt).toISOString() : null
      };
    })()),
    // The NWS gridpoint, as fetchHourly reads it, and the hourly product's
    // timestamps beside it.
    bounded((async () => {
      let point = await (await get(`https://api.weather.gov/points/${dz.lat},${dz.lon}`, "application/geo+json")).json(), [grid, hourly] = await Promise.allSettled([
        get(point.properties.forecastGridData, "application/geo+json"),
        get(point.properties.forecastHourly, "application/geo+json")
      ]);
      if (grid.status === "rejected") throw grid.reason;
      let res = grid.value, fetchedAt = (/* @__PURE__ */ new Date()).toISOString(), raw = await res.json(), hourlyUpdateTime = null, hourlyGeneratedAt = null;
      if (hourly.status === "fulfilled") {
        let p = (await hourly.value.json()).properties;
        hourlyUpdateTime = p?.updateTime ?? null, hourlyGeneratedAt = p?.generatedAt ?? null;
      }
      let hourStart = Math.floor(atMs / HOUR) * HOUR, hours = normalizeGridpoint(raw).filter((h) => h.time >= hourStart - 2 * HOUR && h.time <= hourStart + 2 * HOUR).map((h) => ({ t: new Date(h.time).toISOString(), dir: h.windDirectionDeg, spd: r1(h.windSpeedKt), gust: r1(h.windGustKt) }));
      return {
        fetchedAt,
        updateTime: raw.properties.updateTime ?? null,
        lastModified: res.headers.get("last-modified"),
        expires: res.headers.get("expires"),
        maxAgeS: maxAgeSeconds(res.headers.get("cache-control")),
        hourlyUpdateTime,
        hourlyGeneratedAt,
        hours
      };
    })()),
    bounded((async () => {
      let res = await get(omUrl());
      return { res, fetchedAt: (/* @__PURE__ */ new Date()).toISOString(), raw: await res.json() };
    })()),
    bounded((async () => await (await get(omUrl("ncep_hrrr_conus"))).json())()),
    // The same request of the RRFS: three surface variables, one call.
    bounded((async () => await (await get(omUrl(OPEN_METEO_RRFS_MODEL))).json())()),
    ...OM_DOMAINS.map(
      (d) => bounded(
        (async () => openMeteoRunMeta(
          await (await get(`https://api.open-meteo.com/data/${d}/static/meta.json`)).json()
        ))()
      )
    )
  ]);
  metarR.status === "fulfilled" ? rec.metar = metarR.value : rec.metarError = msg(metarR.reason), nwsR.status === "fulfilled" ? rec.nws = nwsR.value : rec.nwsError = msg(nwsR.reason), omHrrrR.status === "rejected" && (rec.omHrrrError = msg(omHrrrR.reason));
  let rrfsSeries = null;
  if (omRrfsR.status === "rejected") rec.rrfsError = msg(omRrfsR.reason);
  else
    try {
      let r = omRrfsR.value, rc = openMeteoCurrent(r), got = { current: rc ? [rc] : [], hourly: openMeteoSeries(r.hourly), m15: openMeteoSeries(r.minutely_15) };
      hasWind([got.current, got.hourly, got.m15]) ? (rrfsSeries = got, rec.rrfs = { hourly: got.hourly }) : rec.rrfsError = "no wind values in the response";
    } catch (e) {
      rec.rrfsError = `unreadable response: ${msg(e)}`;
    }
  if (omR.status === "fulfilled")
    try {
      let { raw, res, fetchedAt } = omR.value, current = openMeteoCurrent(raw), hourly = openMeteoSeries(raw.hourly), m15 = openMeteoSeries(raw.minutely_15);
      if (!hasWind([current ? [current] : [], hourly, m15])) throw new Error("no wind values in the response");
      let sameAsHrrr = null, hrrrMaxDiff;
      if (omHrrrR.status === "fulfilled")
        try {
          let h = omHrrrR.value, hc = openMeteoCurrent(h), hHourly = openMeteoSeries(h.hourly), hM15 = openMeteoSeries(h.minutely_15);
          if (!hasWind([hc ? [hc] : [], hHourly, hM15]))
            rec.omHrrrError = "no wind values in the response";
          else {
            let cmp = compareWindResponses([
              [current ? [current] : [], hc ? [hc] : []],
              [hourly, hHourly],
              [m15, hM15]
            ]);
            sameAsHrrr = cmp.same, hrrrMaxDiff = cmp.diff;
          }
        } catch (e) {
          rec.omHrrrError = `unreadable response: ${msg(e)}`;
        }
      rec.om = {
        fetchedAt,
        generationMs: raw.generationtime_ms ?? null,
        gridLat: raw.latitude ?? null,
        gridLon: raw.longitude ?? null,
        elevationM: raw.elevation ?? null,
        current,
        hourly,
        m15,
        lastModified: res.headers.get("last-modified"),
        cacheControl: res.headers.get("cache-control"),
        sameAsHrrr,
        ...hrrrMaxDiff ? { hrrrMaxDiff } : {},
        // The day this turns true, Open-Meteo's default has become the
        // RRFS; null when the RRFS's answer could not be compared.
        sameAsRrfs: rrfsSeries ? compareWindResponses([
          [current ? [current] : [], rrfsSeries.current],
          [hourly, rrfsSeries.hourly],
          [m15, rrfsSeries.m15]
        ]).same : null
      };
    } catch (e) {
      delete rec.om, rec.omError = `unreadable response: ${msg(e)}`;
    }
  else
    rec.omError = msg(omR.reason);
  let omMeta = {};
  OM_DOMAINS.forEach((d, i) => {
    let m = metaR[i];
    omMeta[d] = m.status === "fulfilled" ? m.value : null, m.status === "rejected" && ((rec.omMetaErrors ??= {})[d] = msg(m.reason));
  }), rec.omMeta = omMeta;
  let fmt = (w) => w == null ? "\u2014" : `${w.dir ?? "VRB/calm"}\xB0 ${w.spd ?? "?"} kt${w.gust != null ? ` G${w.gust}` : ""} @${w.t.slice(11, 16)}Z`, hourNear = rec.om?.hourly.reduce(
    (b, w) => b == null || Math.abs(Date.parse(w.t) - atMs) < Math.abs(Date.parse(b.t) - atMs) ? w : b,
    null
  ), nwsHour = rec.nws?.hours.find((h) => Date.parse(h.t) === Math.floor(atMs / HOUR) * HOUR);
  say([
    "",
    `=== surface wind at ${dz.lat},${dz.lon}, run ${at.slice(0, 19)}Z ===`,
    `METAR ${station.id} (${rec.metar?.source ?? "\u2014"}): ${rec.metar ? `${rec.metar.group ?? "?"} ${fmt(rec.metar.wind)}` : rec.metarError}`,
    `NWS gridpoint hour: ${rec.nws ? fmt(nwsHour) : rec.nwsError}  updateTime ${rec.nws?.updateTime ?? "\u2014"}  hourly product updateTime ${rec.nws?.hourlyUpdateTime ?? "\u2014"}`,
    `Open-Meteo hourly (nearest): ${rec.om ? fmt(hourNear) : rec.omError}`,
    `Open-Meteo current: ${rec.om ? fmt(rec.om.current) : rec.omError}  same as HRRR: ${rec.om?.sameAsHrrr ?? rec.omHrrrError ?? "-"}  same as RRFS: ${rec.om?.sameAsRrfs ?? rec.rrfsError ?? "-"}`,
    `Open-Meteo RRFS hourly (nearest): ${rec.rrfs ? fmt(shownAt(rec, "rrfsHourly")) : rec.rrfsError}`,
    ...OM_DOMAINS.map((d) => `  ${d}: init ${omMeta[d]?.init ?? "\u2014"} avail ${omMeta[d]?.avail ?? "\u2014"}`),
    `@@parity ${JSON.stringify(rec)}`
  ]);
}

// scripts/surfaceWindSampleMain.ts
var LIMIT_MS = 6e4, timer = setTimeout(() => {
  console.error(`surface-wind sample: over ${LIMIT_MS / 1e3} s, stopped`), process.exit(1);
}, LIMIT_MS);
sampleSurfaceWind().then(
  () => {
    clearTimeout(timer);
  },
  (e) => {
    console.error(e), process.exit(1);
  }
);
