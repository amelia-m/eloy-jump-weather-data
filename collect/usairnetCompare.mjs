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
var FT_PER_M = 3.280839895, M_PER_SM = 1609.344, HPA_PER_INHG = 33.8639, ktToMph = (kt) => kt * 1.150779;
var mToFt = (m) => m * FT_PER_M, mToSm = (m) => m / M_PER_SM, hpaToInHg = (hpa) => hpa / HPA_PER_INHG, cToF = (c) => c * 9 / 5 + 32;
function compass(deg2) {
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
  ][Math.round((deg2 % 360 + 360) % 360 / 22.5) % 16];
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
function ceilingState(c) {
  return ceilingFromLayers(c.skyLayers, c.skyFromText === !0).state;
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
function ddhhmmToEpoch(code, referenceMs) {
  let dd = Number(code.slice(0, 2)), hh = Number(code.slice(2, 4)), mm = Number(code.slice(4, 6));
  if (dd < 1 || dd > 31 || hh > 23 || mm > 59 || !Number.isFinite(referenceMs)) return null;
  let ref = new Date(referenceMs), best = null;
  for (let monthDelta of [-1, 0, 1]) {
    let t = Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth() + monthDelta, dd, hh, mm);
    new Date(t).getUTCDate() === dd && (best == null || Math.abs(t - referenceMs) < Math.abs(best - referenceMs)) && (best = t);
  }
  return best;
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

// src/domain/flightCategory.ts
var RANK = { VFR: 0, MVFR: 1, IFR: 2, LIFR: 3 };
function flightCategory(ceilingFtAgl, visibilitySm) {
  if (visibilitySm == null) {
    let byCeiling = ceilingCategory(ceilingFtAgl);
    return byCeiling === "VFR" ? null : byCeiling;
  }
  return [ceilingCategory(ceilingFtAgl), visibilityCategory(visibilitySm)].reduce((worst, c) => RANK[c] > RANK[worst] ? c : worst);
}
function ceilingCategory(ft) {
  return ft == null ? "VFR" : ft < 500 ? "LIFR" : ft < 1e3 ? "IFR" : ft <= 3e3 ? "MVFR" : "VFR";
}
function visibilityCategory(sm) {
  return sm < 1 ? "LIFR" : sm < 3 ? "IFR" : sm <= 5 ? "MVFR" : "VFR";
}
function observedFlightCategory(c) {
  return ceilingState(c) === "known" ? flightCategory(c.ceilingFtAgl, c.visibilitySm) : withoutCeiling(c.visibilitySm);
}
function withoutCeiling(visibilitySm) {
  let byVisibility = flightCategory(null, visibilitySm);
  return byVisibility === "VFR" ? null : byVisibility;
}

// src/domain/sun.ts
function sunTimes(lat, lon, date) {
  let dayIndex = Math.round(date.getTime() / DAY_MS - 0.5 + lon / 360), jd0 = 24405875e-1 + dayIndex;
  return {
    sunrise: (dayIndex * 1440 + eventMinutesUtc(!0, jd0, lat, lon)) * 6e4,
    sunset: (dayIndex * 1440 + eventMinutesUtc(!1, jd0, lat, lon)) * 6e4
  };
}
var DAY_MS = 864e5;
var rad2 = Math.PI / 180, deg = 180 / Math.PI;
function eventMinutesUtc(rise, jd0, lat, lon) {
  let first = minutesAt(rise, jd0, lat, lon);
  return minutesAt(rise, jd0 + first / 1440, lat, lon);
}
function minutesAt(rise, jd, lat, lon) {
  let t = (jd - 2451545) / 36525, { eqTimeMin, declDeg } = sunPosition(t), latR = lat * rad2, decR = declDeg * rad2, cosHa = Math.cos(90.833 * rad2) / (Math.cos(latR) * Math.cos(decR)) - Math.tan(latR) * Math.tan(decR), haDeg = Math.acos(Math.max(-1, Math.min(1, cosHa))) * deg;
  return 720 - 4 * (lon + (rise ? haDeg : -haDeg)) - eqTimeMin;
}
function sunPosition(t) {
  let l0 = ((280.46646 + t * (36000.76983 + t * 3032e-7)) % 360 + 360) % 360, m = 357.52911 + t * (35999.05029 - 1537e-7 * t), e = 0.016708634 - t * (42037e-9 + 1267e-10 * t), c = Math.sin(m * rad2) * (1.914602 - t * (4817e-6 + 14e-6 * t)) + Math.sin(2 * m * rad2) * (0.019993 - 101e-6 * t) + Math.sin(3 * m * rad2) * 289e-6, omega = 125.04 - 1934.136 * t, lambda = l0 + c - 569e-5 - 478e-5 * Math.sin(omega * rad2), obliq = 23 + (26 + (21.448 - t * (46.815 + t * (59e-5 - t * 1813e-6))) / 60) / 60 + 256e-5 * Math.cos(omega * rad2), declDeg = Math.asin(Math.sin(obliq * rad2) * Math.sin(lambda * rad2)) * deg, y = Math.tan(obliq * rad2 / 2);
  return y *= y, { eqTimeMin: (y * Math.sin(2 * l0 * rad2) - 2 * e * Math.sin(m * rad2) + 4 * e * y * Math.sin(m * rad2) * Math.cos(2 * l0 * rad2) - 0.5 * y * y * Math.sin(4 * l0 * rad2) - 1.25 * e * e * Math.sin(2 * m * rad2)) * deg * 4, declDeg };
}

// src/domain/localClock.ts
function zoneOffsetMin(ms, zone) {
  let parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric"
  }).formatToParts(new Date(ms)), get = (t) => Number(parts.find((p) => p.type === t).value), asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return Math.round((asUtc - Math.floor(ms / 6e4) * 6e4) / 6e4);
}
function localDate(ms, zone) {
  let parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    year: "numeric",
    month: "numeric",
    day: "numeric"
  }).formatToParts(new Date(ms)), get = (t) => Number(parts.find((p) => p.type === t).value);
  return [get("year"), get("month") - 1, get("day")];
}
function resolveLocalClock(clock, nearMs, zone) {
  let m = /^(\d{1,2}):(\d{2})\s*([AP]M)$/i.exec(clock.trim());
  if (!m) return null;
  let hour = Number(m[1]) % 12;
  m[3].toUpperCase() === "PM" && (hour += 12);
  let minute = Number(m[2]), [y, mo, d] = localDate(nearMs, zone), best = null;
  for (let dd of [d - 1, d, d + 1]) {
    let wall = Date.UTC(y, mo, dd, hour, minute), ms = wall - zoneOffsetMin(wall, zone) * 6e4;
    ms = wall - zoneOffsetMin(ms, zone) * 6e4, (best == null || Math.abs(ms - nearMs) < Math.abs(best - nearMs)) && (best = ms);
  }
  return best;
}

// src/domain/usairnet.ts
function pageText(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, "|").replace(/&deg;/g, "\xB0").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s*\|\s*(\|\s*)+/g, "|").replace(/[ \t]+/g, " ");
}
function parseUsairnet(html, station2) {
  let text = pageText(html), start = text.indexOf(`(${station2})`);
  if (start < 0) return null;
  let rest = text.slice(start), end = rest.indexOf("Current Conditions at", 10), block = end > 0 ? rest.slice(0, end) : rest;
  return block.includes("|Observed ") ? parseModernBlock(block) : parseLegacyBlock(block);
}
var num = (block, re) => {
  let m = block.match(re);
  return m ? Number(m[1]) : null;
}, str = (block, re) => block.match(re)?.[1]?.trim() ?? null;
function parseModernBlock(block) {
  let obs = block.match(/\|Observed (?:[A-Z][a-z]{2} \d{1,2}, )?(\d{1,2}):(\d{2}) ([AP]M)/);
  if (!obs) return null;
  let asOf = `${Number(obs[1])}:${obs[2]} ${obs[3]}`, head = block.match(/\(\w{4}\)\|(-?\d+)°F\|(.*?)\|Observed /), windText = str(block, /Wind Data\|(.*?)\|?(?:Cloud level|$)/), calm = windText != null && /^Calm\b/i.test(windText), speed = windText?.match(/^(\d+) mph/), dir = windText?.match(/\|(\d+)° from/), gust = windText?.match(/\|Gust (\d+)/), rule = str(block, /Flight rule\|([^|]+)/)?.match(/^(\w+)(?: (.*))?$/);
  return {
    asOf,
    tempF: head ? Number(head[1]) : null,
    condition: head ? head[2].split("|").map((s) => s.trim()).join(", ") : null,
    humidityPct: num(block, /Rel\. humidity\|(\d+)%/),
    dewpointF: num(block, /Dew point\|(-?\d+)°F/),
    visibilityMi: milesFrom(str(block, /Visibility\|([\d./ ]+?) mi\b/)),
    pressureInHg: num(block, /Pressure\|([\d.]+) inHg/),
    flightRule: rule?.[1] ?? null,
    flightRuleNote: rule?.[2] ?? null,
    windMph: calm ? 0 : speed ? Number(speed[1]) : null,
    windGustMph: gust ? Number(gust[1]) : null,
    windDirDeg: dir ? Number(dir[1]) : null,
    windText,
    clouds: cloudsInOneWording(str(block, /Cloud level\(s\): ([^|]+)/)),
    sunrise: str(block, /\|Sunrise\|(\d{1,2}:\d{2} [AP]M)/),
    sunset: str(block, /\|Sunset\|(\d{1,2}:\d{2} [AP]M)/),
    rawMetar: str(block, /Raw METAR\|([^|]+)/)
  };
}
function cloudsInOneWording(line) {
  return line == null ? null : /^No cloud detected/i.test(line) ? "Clear" : /^Not reported$/i.test(line) ? "(not reported)" : line.split(/;\s*|,\s*/).map((l) => l.replace(/ AGL$/, "").replace(/^Solid Overcast/, "Overcast").trim()).filter(Boolean).join(", ");
}
function parseLegacyBlock(block) {
  let asOf = str(block, /as of (\d{1,2}:\d{2} [AP]M)/);
  if (!asOf) return null;
  let head = block.match(/\(\w{4}\)\|(-?\d+)°\|(.*?)\|as of/), windText = str(block, /Wind Data\|(.*?)\|?(?:Cloud Level|$)/), calm = windText != null && /^Calm\b/i.test(windText), wind = windText?.match(/^(\d+) MPH(?:\|Gust: (\d+) MPH)?(?:\|(\d+)°)?/);
  return {
    asOf,
    tempF: head ? Number(head[1]) : null,
    condition: head ? head[2].split("|").map((s) => s.trim()).join(", ") : null,
    humidityPct: num(block, /Rel\. Humidity: (\d+)%/),
    dewpointF: num(block, /Dew Point: (-?\d+)°F/),
    visibilityMi: milesFrom(str(block, /Visibility: ([\d./ ]+?) Miles?/)),
    pressureInHg: num(block, /Pressure: ([\d.]+) in/),
    flightRule: str(block, /Flight Rule: (\w+)/),
    flightRuleNote: null,
    windMph: calm ? 0 : wind ? Number(wind[1]) : null,
    windGustMph: wind?.[2] != null ? Number(wind[2]) : null,
    windDirDeg: wind?.[3] != null ? Number(wind[3]) : null,
    windText,
    clouds: cloudsInOneWording(str(block, /Cloud Level\(s\): ([^|]+)/)),
    // "|Sunrise:|7:13 AM": the bar keeps this from matching "Civil Sunrise:".
    sunrise: str(block, /\|Sunrise:\|(\d{1,2}:\d{2} [AP]M)/),
    sunset: str(block, /\|Sunset:\|(\d{1,2}:\d{2} [AP]M)/),
    rawMetar: null
  };
}
function metarObservedMs(raw, nearMs) {
  let m = raw?.match(/^\w{4} (\d{6})Z/);
  return m ? ddhhmmToEpoch(m[1], nearMs) : null;
}
function milesFrom(text) {
  let m = text?.trim().match(/^(?:(\d+(?:\.\d+)?)|(?:(\d+) )?(\d+)\/(\d+))$/);
  return m ? m[1] != null ? Number(m[1]) : Number(m[2] ?? 0) + Number(m[3]) / Number(m[4]) : null;
}
function sameDirection(a, b) {
  return a == null || b == null ? a == null && b == null : ((a - b) % 360 + 360) % 360 === 0;
}
function pageTextNear(html, station2, max = 300) {
  let text = pageText(html).replace(/\s+/g, " "), at = text.indexOf(`(${station2})`);
  return text.slice(Math.max(0, at), Math.max(0, at) + max).trim();
}
var COVER_WORD = {
  FEW: "Few",
  SCT: "Scattered",
  BKN: "Broken",
  OVC: "Overcast",
  VV: "Obscured",
  CLR: "Clear",
  SKC: "Clear",
  NSC: "Clear",
  NCD: "Clear"
};
function cloudsInTheirWords(layers) {
  if (layers.length === 0) return "(not reported)";
  let clouds = layers.filter((l) => l.baseFtAgl != null);
  return clouds.length === 0 ? "Clear" : clouds.map((l) => `${COVER_WORD[l.cover] ?? l.cover} at ${l.baseFtAgl} ft`).join(", ");
}
function ceilingFromTheirClouds(clouds) {
  if (!clouds) return null;
  let lowest = null;
  for (let m of clouds.matchAll(/(Broken|Overcast|Obscured) at (\d+) ft/g)) {
    let ft = Number(m[2]);
    (lowest == null || ft < lowest) && (lowest = ft);
  }
  return lowest;
}
function comparableDirection(speedKt, directionDeg) {
  return speedKt === 0 ? null : directionDeg;
}

// src/config/usStates.ts
var US_STATE_NAMES = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  DC: "District of Columbia",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming"
};
function stateOfIemNetwork(network) {
  let code = network === void 0 ? void 0 : /^([A-Z]{2})_ASOS$/.exec(network)?.[1];
  return code !== void 0 && code in US_STATE_NAMES ? code : void 0;
}

// src/config/awcTaf.ts
function awcTafFor(station2) {
  return { label: `AWC TAF \xB7 ${station2}`, url: `https://aviationweather.gov/data/taf/?ids=${station2}` };
}

// src/domain/chartSupplement.ts
var AIRAC_REF = Date.UTC(2026, 0, 22, 9, 1), EDITION_REF = Date.UTC(2026, 8, 3, 9, 1);

// src/config/sources.ts
var TRAFFIC_MAP_QUERY = `lat=${SITE.dz.lat}&lon=${SITE.dz.lon}&zoom=10&baseMap=VFR_Sectional`;
var OBSERVATION_SOURCES = [
  ...SITE.metarStation.iemId !== void 0 && SITE.metarStation.iemNetwork !== void 0 ? [
    {
      label: `IEM observation \xB7 ${SITE.metarStation.iemId}`,
      url: `https://mesonet.agron.iastate.edu/sites/site.php?station=${SITE.metarStation.iemId}&network=${SITE.metarStation.iemNetwork}`
    }
  ] : [],
  ...SITE.metarStation.nwsId !== void 0 ? [
    {
      label: `NWS observation \xB7 ${SITE.metarStation.nwsId}`,
      url: `https://forecast.weather.gov/data/obhistory/${SITE.metarStation.nwsId}.html`
    }
  ] : []
], AWC_TAF_PRIMARY = SITE.tafStations[0] ? awcTafFor(SITE.tafStations[0].id) : void 0, RADAR_SOURCE = SITE.radarSite ? { label: `NWS radar \xB7 ${SITE.radarSite.id}`, url: `https://radar.weather.gov/station/${SITE.radarSite.id}/standard` } : void 0;
function usairnetSource(station2) {
  let state = stateOfIemNetwork(station2.iemNetwork);
  if (state !== void 0)
    return { label: `usairnet \xB7 ${station2.id}`, url: `https://www.usairnet.com/cgi-bin/launch/code.cgi?state=${state}&sta=${station2.id}` };
}
var USAIRNET_SOURCE = usairnetSource(SITE.metarStation), DATA_SOURCES = {
  /** Gridded hourly forecast for the drop zone (the original NOAA graph). */
  nwsForecast: {
    label: "NWS forecast \xB7 NOAA",
    url: `https://forecast.weather.gov/MapClick.php?lat=${SITE.dz.lat}&lon=${SITE.dz.lon}`
  },
  /** Winds aloft (10 to 180 m and pressure-level winds), the drift estimate worked from
   *  them, and the 10-day outlook's day rows. Its terms
   *  (open-meteo.com/en/licence, read 2026-10-08) put the data under CC BY
   *  4.0: credit, a link to the licence, a note of what was changed, and a
   *  link to Open-Meteo beside wherever its data are shown. Each card that
   *  shows them links this, licence included, in its "Data:" footer; what
   *  this app changes is OpenMeteoCredit, on the page footer, #parity, and
   *  #wind-errors, each saying what that page does with the data. */
  openMeteo: {
    label: "Open-Meteo",
    url: "https://open-meteo.com/",
    licence: { label: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" }
  },
  /** Mark Schulze's Winds Aloft — same Open-Meteo source; cross-reference.
   *  The page reads `lat` and `lon` from its query string and asks the
   *  browser for the reader's own position only when they are missing
   *  (getPos_maptest.js, read 2026-09-26), so the bare URL opened on
   *  wherever the reader was standing, not the drop zone. */
  markschulze: {
    label: "Winds Aloft \xB7 Mark Schulze",
    url: `https://www.markschulze.net/winds/?lat=${SITE.dz.lat}&lon=${SITE.dz.lon}`
  },
  /** The VFR sectional chart around the drop zone on SkyVector, the chart a
   *  pilot plans the jump run on: airspace, the airport, and what is near it.
   *  Read from SkyVector's own script on 2026-10-03: its Link button writes
   *  `ll` (the centre), `chart` (the chart's protoid) and `zoom` (its scale),
   *  and zooming in lowers the scale to a minimum of 1, so 2 is one step out
   *  from the closest view; its chart service names protoid 301 "World VFR"
   *  (type vfr) at the drop zone's coordinates. The view itself was not
   *  seen in a browser when this was written: on 2026-10-03 the sandbox's
   *  browser could not load https pages (it can since 2026-10-17, CLAUDE.md,
   *  "The deployed site in a browser"; nothing here records a look since). */
  skyvector: {
    label: "Sectional chart \xB7 SkyVector",
    url: `https://skyvector.com/?ll=${SITE.dz.lat},${SITE.dz.lon}&chart=301&zoom=2`
  },
  /** FAA's VFR sectional as a tile service, published by FAA Aeronautical
   *  Information Services on ArcGIS (the item page this links; the tiles the
   *  Sectional card shows come from `FAA_SECTIONAL_TILES`). */
  faaSectional: {
    label: "FAA VFR sectional",
    url: "https://faa.maps.arcgis.com/home/item.html?id=6ab79dc5de5743adb3e3b6e3c803aa59"
  },
  /** The aerial image under the jump-run line on the Drift card: the US
   *  Geological Survey's National Map orthoimagery, a work of the US
   *  government (the tiles come from `DZ_IMAGERY_TILES`). The label is the
   *  service's own credit line ("USDA, USGS The National Map:
   *  Orthoimagery. Data refreshed June, 2024", its MapServer description,
   *  read 2026-11-24). */
  usgsImagery: {
    label: "USDA, USGS The National Map: Orthoimagery",
    url: "https://www.usgs.gov/programs/national-geospatial-program/national-map"
  },
  /** Live air traffic around the drop zone on adsb.lol, a community-run
   *  ADS-B network whose data is open (ODbL). Groundwork for a receiver at
   *  the field, which would cover the jump plane low over it: see
   *  docs/adsb-receiver.md. The query (`TRAFFIC_MAP_QUERY`)
   *  was read from its map's own script on 2026-10-03. A link and not an
   *  embedded frame: the map's aircraft feed answers only with a
   *  cookie its own page sets, without SameSite=None, so inside a frame on
   *  this site the browser would not send it and the map would show no
   *  aircraft (checked 2026-10-03: the feed returned 207 and no body without
   *  the cookie, 200 and data with it). */
  adsbTraffic: {
    label: "Live traffic \xB7 adsb.lol",
    url: `https://adsb.lol/?${TRAFFIC_MAP_QUERY}`
  },
  /** The same query on adsb.fi's globe, a second volunteer network, for when
   *  adsb.lol is down. Its page sits behind Cloudflare's bot check, so it
   *  could not be read from a script: the query is upstream tar1090's
   *  (wiedehopf/tar1090 on GitHub, html/script.js and html/layers.js, read
   *  2026-10-04, where the sectional layer is unconditional). Opened in a
   *  browser by the maintainer on 2026-10-08, it showed the VFR sectional
   *  centred on the drop zone. tar1090 falls back to a street map, silently,
   *  on a base map its deployment lacks, so the card's text still says only
   *  what the link asks for. Not drawn on this card: its aircraft feed
   *  sends no CORS header for this site (checked 2026-10-04). Whether its
   *  map would work in a frame was not checkable. */
  adsbFiTraffic: {
    label: "Live traffic \xB7 adsb.fi",
    url: `https://globe.adsb.fi/?${TRAFFIC_MAP_QUERY}`
  },
  /** TAF — fetched from the NWS text-products API; link is the NOAA viewer
   *  showing every station in the fallback chain. */
  taf: {
    label: "NWS TAF",
    url: `https://aviationweather.gov/data/taf/?ids=${SITE.tafStations.map((s) => s.id).join("%2C")}`
  },
  /** The NWS National Blend of Models' hourly station bulletin (NBH), the
   *  Ceiling & sky card's lowest cloud base, read through the relay from
   *  NOAA's open data bucket. The link is MDL's page for the text
   *  bulletins, which names the products and where their files are; no
   *  page opens on one station. */
  nbm: {
    label: "NWS NBM hourly bulletin",
    url: "https://www.weather.gov/mdl/nbm_text"
  },
  /** The same page for the three-hourly bulletin (NBS), which reaches three
   *  days; since 2026-11-12. */
  nbs: {
    label: "NWS NBM three-hourly bulletin",
    url: "https://www.weather.gov/mdl/nbm_text"
  },
  /** Sunrise/sunset computed locally via the NOAA solar-position algorithm. */
  computed: {
    label: "Computed locally \xB7 NOAA solar algorithm",
    url: "https://gml.noaa.gov/grad/solcalc/calcdetails.html"
  }
};
var NEARBY_METAR_IDS = NEARBY_METAR_STATIONS.map((s) => s.id);

// scripts/collectorClient.ts
function clientName(job) {
  return `eloy-jump-weather-data (github.com/amelia-m/eloy-jump-weather-data) ${job}`;
}

// scripts/usairnetCompare.ts
var station = SITE.metarStation.id, UA = clientName("usairnet-compare"), ZONE = SITE.timeZone, USAIRNET_URL = usairnetSource(SITE.metarStation)?.url, DZ_POINT = `${SITE.dz.lat},${SITE.dz.lon}`, record = (obj) => `@@parity ${JSON.stringify({ ...obj, dz: DZ_POINT })}`;
function humidityPct(tempC, dewpointC) {
  let e = (t) => Math.exp(17.625 * t / (243.04 + t));
  return Math.round(100 * e(dewpointC) / e(tempC));
}
var localClock = (ms) => new Date(ms).toLocaleTimeString("en-US", { timeZone: ZONE, hour: "numeric", minute: "2-digit" }), show = (v) => v == null || v === "" ? "\u2014" : String(v);
async function compareUsairnet() {
  let startedAt = (/* @__PURE__ */ new Date()).toISOString(), out = ["", `=== ${station}: dashboard vs usairnet ===`], { iemId } = SITE.metarStation, feeds = observationUrls(SITE.metarStation), [iemRes, nwsRes] = await Promise.allSettled([
    (async () => {
      if (feeds.iem === void 0) return null;
      let res = await fetch(feeds.iem, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: AbortSignal.timeout(2e4) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      let rec = (await res.json()).data?.find((r) => r.station === iemId);
      return rec ? normalizeIemCurrent(rec, station) : null;
    })(),
    (async () => {
      if (feeds.nws === void 0) return null;
      let res = await fetch(feeds.nws, {
        headers: { "User-Agent": UA, Accept: "application/geo+json" },
        signal: AbortSignal.timeout(2e4)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return normalizeNwsObservation(await res.json(), station);
    })()
  ]), iemCur = iemRes.status === "fulfilled" ? iemRes.value : null, nwsCur = nwsRes.status === "fulfilled" ? nwsRes.value : null, feedErr = (r) => r.status === "rejected" ? r.reason.message : null, chosen = chooseObservation(iemCur, nwsCur);
  if (!chosen) {
    let msg = `iem: ${feedErr(iemRes) ?? "no report"}; nws: ${feedErr(nwsRes) ?? "no report"}`;
    return [...out, `neither observation feed could be read (${msg})`, record({ kind: "usairnet", at: startedAt, error: msg })];
  }
  let ours = chosen.current, iemObsAt = iemCur ? new Date(iemCur.observedAt).toISOString() : null, nwsObsAt = nwsCur ? new Date(nwsCur.observedAt).toISOString() : null, theirs, theirHtml = "";
  try {
    if (USAIRNET_URL === void 0) throw new Error(`no usairnet page known for ${station}: no IEM network names its state`);
    let res = await fetch(USAIRNET_URL, {
      headers: { "User-Agent": UA, Accept: "text/html" },
      signal: AbortSignal.timeout(2e4)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    theirHtml = await res.text(), theirs = parseUsairnet(theirHtml, station);
  } catch (e) {
    return [...out, `usairnet could not be read: ${e.message}`, record({ kind: "usairnet", at: startedAt, error: `usairnet: ${e.message}` })];
  }
  if (theirs == null) {
    let pageText2 = pageTextNear(theirHtml, station);
    return [
      ...out,
      "usairnet page did not parse (markup changed?); nothing compared.",
      `page text: ${pageText2 || "(empty)"}`,
      record({ kind: "usairnet", at: startedAt, v: 5, error: "usairnet: page did not parse", pageText: pageText2 })
    ];
  }
  let nwsNewestAt = null;
  try {
    let res = await fetch(`https://api.weather.gov/stations/${station}/observations?limit=1`, {
      headers: { "User-Agent": UA, Accept: "application/geo+json" },
      signal: AbortSignal.timeout(2e4)
    });
    res.ok && (nwsNewestAt = (await res.json()).features?.[0]?.properties?.timestamp ?? null);
  } catch {
  }
  let rawFileObsAt = null;
  try {
    let res = await fetch(`https://tgftp.nws.noaa.gov/data/observations/metar/stations/${station}.TXT`, {
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(2e4)
    }), m = res.ok ? (await res.text()).match(/^(\d{4})\/(\d{2})\/(\d{2}) (\d{2}):(\d{2})/) : null;
    m && (rawFileObsAt = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00.000Z`);
  } catch {
  }
  out.push(`dashboard report (via ${chosen.source.toUpperCase()}): ${ours.raw || "(no METAR text)"}`), out.push(
    `feeds: IEM ${iemObsAt?.slice(11, 16) ?? `none (${feedErr(iemRes) ?? "no report"})`} \xB7 NWS latest ${nwsObsAt?.slice(11, 16) ?? `none (${feedErr(nwsRes) ?? "no report"})`} \xB7 NOAA raw file ${rawFileObsAt?.slice(11, 16) ?? "unread"}`
  ), out.push(`observed: dashboard ${localClock(ours.observedAt)} \xB7 usairnet as of ${theirs.asOf} (both ${ZONE})`), theirs.rawMetar && out.push(`usairnet's METAR: ${theirs.rawMetar}`), theirs.flightRuleNote && out.push(`usairnet's flight rule is qualified: ${theirs.flightRule} ${theirs.flightRuleNote}`);
  let theirObsMs = metarObservedMs(theirs.rawMetar, ours.observedAt) ?? resolveLocalClock(theirs.asOf, ours.observedAt, ZONE), sameReport = theirObsMs != null ? theirObsMs === ours.observedAt : localClock(ours.observedAt) === theirs.asOf, obsGapMin = theirObsMs == null ? null : Math.round((ours.observedAt - theirObsMs) / 6e4), startedMs = Date.parse(startedAt);
  out.push(
    sameReport ? "same observation on both sides" : `DIFFERENT observation times \u2014 ${obsGapMin == null ? "one side" : obsGapMin > 0 ? `usairnet is ${obsGapMin} min` : `the dashboard is ${-obsGapMin} min`} behind; the rows below compare two reports`
  ), out.push(
    `ages at sampling: dashboard report ${Math.round((startedMs - ours.observedAt) / 6e4)} min` + (theirObsMs != null ? `, usairnet report ${Math.round((startedMs - theirObsMs) / 6e4)} min` : "") + (nwsNewestAt ? `; newest in NWS's list ${new Date(nwsNewestAt).toISOString().slice(11, 16)}Z` : "")
  );
  let rows = [], angular = (a, b) => (a - b + 540) % 360 - 180, row = (name, a, b, kind = "number") => {
    let na = typeof a == "number" ? a : typeof a == "string" && a !== "" && !Number.isNaN(Number(a)) ? Number(a) : null, nb = typeof b == "number" ? b : typeof b == "string" && b !== "" && !Number.isNaN(Number(b)) ? Number(b) : null, delta = kind === "text" || na == null || nb == null ? null : kind === "angle" ? angular(na, nb) : Math.round((na - nb) * 100) / 100, same = kind === "angle" ? sameDirection(na, nb) : show(a) === show(b);
    rows.push([name, show(a), show(b), delta, same]);
  };
  row("temperature \xB0F", ours.tempC == null ? null : Math.round(cToF(ours.tempC)), theirs.tempF), row("dew point \xB0F", ours.dewpointC == null ? null : Math.round(cToF(ours.dewpointC)), theirs.dewpointF), row(
    "humidity % (derived)",
    ours.tempC != null && ours.dewpointC != null ? humidityPct(ours.tempC, ours.dewpointC) : null,
    theirs.humidityPct
  ), row("visibility mi", ours.visibilitySm, theirs.visibilityMi), row("pressure inHg", ours.altimeterInHg == null ? null : ours.altimeterInHg.toFixed(2), theirs.pressureInHg?.toFixed(2)), row("wind mph", ours.wind.speedKt == null ? null : Math.round(ktToMph(ours.wind.speedKt)), theirs.windMph), row("wind gust mph", ours.wind.gustKt == null ? null : Math.round(ktToMph(ours.wind.gustKt)), theirs.windGustMph), row("wind dir \xB0", comparableDirection(ours.wind.speedKt, ours.wind.directionDeg), theirs.windDirDeg, "angle"), row("clouds", cloudsInTheirWords(ours.skyLayers), theirs.clouds, "text"), row("ceiling ft (theirs implied)", ours.ceilingFtAgl, ceilingFromTheirClouds(theirs.clouds)), row("flight rule", observedFlightCategory(ours) ?? "(withheld)", theirs.flightRule, "text");
  let sun = sunTimes(SITE.dz.lat, SITE.dz.lon, /* @__PURE__ */ new Date()), minutesOfDay = (clock) => {
    let m = clock?.match(/^(\d{1,2}):(\d{2}) ([AP]M)$/);
    return m ? (Number(m[1]) % 12 + (m[3] === "PM" ? 12 : 0)) * 60 + Number(m[2]) : null;
  };
  row("sunrise (min past midnight)", minutesOfDay(localClock(sun.sunrise)), minutesOfDay(theirs.sunrise)), row("sunset (min past midnight)", minutesOfDay(localClock(sun.sunset)), minutesOfDay(theirs.sunset));
  let agree = 0, fields = [];
  out.push("field                          dashboard                       usairnet             \u0394");
  for (let [name, a, b, delta, same] of rows)
    same && (agree += 1), fields.push(delta == null ? { name, same } : { name, same, delta }), out.push(`${same ? " " : "\u2260"} ${name.padEnd(28)} ${a.padEnd(31)} ${b.padEnd(20)} ${delta ?? ""}`);
  out.push(`${agree} of ${rows.length} fields agree${sameReport ? "" : " (different reports, so differences are expected)"}`);
  let off = (name) => {
    let r = rows.find((x) => x[0] === name);
    return r && r[1] !== "\u2014" && r[2] !== "\u2014" ? Math.abs(Number(r[1]) - Number(r[2])) : null;
  };
  return ((off("temperature \xB0F") ?? 0) === 1 || (off("dew point \xB0F") ?? 0) === 1) && out.push("note: a 1 \xB0F gap in temperature or dew point is the METAR body\u2019s whole degrees against the T group\u2019s tenths, which the dashboard reads"), out.push(
    record({
      kind: "usairnet",
      at: startedAt,
      sameReport,
      // 2: usairnet's page parsed for gusts, present weather and "Solid
      // Overcast", and a calm wind compared as no direction. 3: fractional
      // visibility parsed, 360° and 0° compared as one direction, and the
      // app's sunset by NOAA's method. 4: usairnet's redesigned page read
      // (2026-10-26; no run parsed it from 2026-10-09 13:24Z), with its
      // raw METAR kept. 5: the record names its drop zone (`dz`,
      // 2026-12-23). The summary leaves the rows each version changed out
      // of older records (FIELD_SINCE_VERSION).
      v: 5,
      theirRaw: theirs.rawMetar,
      theirRuleNote: theirs.flightRuleNote,
      ourObsAt: new Date(ours.observedAt).toISOString(),
      ourSource: chosen.source,
      rawFileObsAt,
      theirWind: theirs.windText,
      iemObsAt,
      nwsObsAt,
      theirObsAt: theirObsMs == null ? null : new Date(theirObsMs).toISOString(),
      obsGapMin,
      nwsNewestAt,
      fields
    })
  ), out;
}

// scripts/usairnetCompareMain.ts
var LIMIT_MS = 12e4, timer = setTimeout(() => {
  console.error(`usairnet comparison: over ${LIMIT_MS / 1e3} s, stopped`), process.exit(1);
}, LIMIT_MS);
compareUsairnet().then(
  (lines) => {
    clearTimeout(timer), process.stdout.write(lines.join(`
`) + `
`);
  },
  (e) => {
    console.error(e), process.exit(1);
  }
);
