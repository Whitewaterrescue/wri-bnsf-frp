System.register(["jimu-core/emotion","jimu-core","jimu-arcgis","esri/layers/GraphicsLayer","esri/layers/FeatureLayer","esri/Graphic","esri/geometry/Polyline","esri/geometry/Point","esri/geometry/geometryEngine"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_Graphic__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_Graphic__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_core__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_Graphic__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_Graphic__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/spill-trace-snake/src/trace-engine.ts"
/*!***********************************************************************!*\
  !*** ./your-extensions/widgets/spill-trace-snake/src/trace-engine.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BUILTIN_OPEN_BOUNDARIES: () => (/* binding */ BUILTIN_OPEN_BOUNDARIES),
/* harmony export */   CHANNEL_REROUTES: () => (/* binding */ CHANNEL_REROUTES),
/* harmony export */   DEFAULT_CONFIG: () => (/* binding */ DEFAULT_CONFIG),
/* harmony export */   DEFAULT_OPENWATER: () => (/* binding */ DEFAULT_OPENWATER),
/* harmony export */   ENGINE_VERSION: () => (/* binding */ ENGINE_VERSION),
/* harmony export */   REMOVED_IMPOUNDMENT_COMIDS: () => (/* binding */ REMOVED_IMPOUNDMENT_COMIDS),
/* harmony export */   acceptsOpenWater: () => (/* binding */ acceptsOpenWater),
/* harmony export */   activeReroutes: () => (/* binding */ activeReroutes),
/* harmony export */   calculateDepthManning: () => (/* binding */ calculateDepthManning),
/* harmony export */   computeOpenWater: () => (/* binding */ computeOpenWater),
/* harmony export */   computeTrace: () => (/* binding */ computeTrace),
/* harmony export */   convexHull: () => (/* binding */ convexHull),
/* harmony export */   daWeightedQ: () => (/* binding */ daWeightedQ),
/* harmony export */   estimateBoomNeeds: () => (/* binding */ estimateBoomNeeds),
/* harmony export */   estimateGeometryPayton: () => (/* binding */ estimateGeometryPayton),
/* harmony export */   estimateShorelineBoom: () => (/* binding */ estimateShorelineBoom),
/* harmony export */   excludedImpoundments: () => (/* binding */ excludedImpoundments),
/* harmony export */   fetchCurrentStations: () => (/* binding */ fetchCurrentStations),
/* harmony export */   fetchOpenWaterData: () => (/* binding */ fetchOpenWaterData),
/* harmony export */   fetchTraceData: () => (/* binding */ fetchTraceData),
/* harmony export */   haversineM: () => (/* binding */ haversineM),
/* harmony export */   isCoastalBody: () => (/* binding */ isCoastalBody),
/* harmony export */   isOpenWaterBody: () => (/* binding */ isOpenWaterBody),
/* harmony export */   isRiverAreaEstuary: () => (/* binding */ isRiverAreaEstuary),
/* harmony export */   jobsonPassageHours: () => (/* binding */ jobsonPassageHours),
/* harmony export */   jobsonVelocities: () => (/* binding */ jobsonVelocities),
/* harmony export */   markDomainSeams: () => (/* binding */ markDomainSeams),
/* harmony export */   markOpenBoundaries: () => (/* binding */ markOpenBoundaries),
/* harmony export */   mergeUpstreamAnchor: () => (/* binding */ mergeUpstreamAnchor),
/* harmony export */   nearestOnRings: () => (/* binding */ nearestOnRings),
/* harmony export */   nhdStatus: () => (/* binding */ nhdStatus),
/* harmony export */   pointInDomain: () => (/* binding */ pointInDomain),
/* harmony export */   pointInRings: () => (/* binding */ pointInRings),
/* harmony export */   queryCoastalWaterbodyNear: () => (/* binding */ queryCoastalWaterbodyNear),
/* harmony export */   queryOpenWaterNear: () => (/* binding */ queryOpenWaterNear),
/* harmony export */   queryWaterDomain: () => (/* binding */ queryWaterDomain),
/* harmony export */   queryWaterbody: () => (/* binding */ queryWaterbody),
/* harmony export */   rankSnapCandidates: () => (/* binding */ rankSnapCandidates),
/* harmony export */   rebaseOpenWaterData: () => (/* binding */ rebaseOpenWaterData),
/* harmony export */   resetNhdBreaker: () => (/* binding */ resetNhdBreaker),
/* harmony export */   resolveTraceMode: () => (/* binding */ resolveTraceMode),
/* harmony export */   ringsBbox: () => (/* binding */ ringsBbox),
/* harmony export */   runOpenWater: () => (/* binding */ runOpenWater),
/* harmony export */   runOpenWaterContinuation: () => (/* binding */ runOpenWaterContinuation),
/* harmony export */   runTrace: () => (/* binding */ runTrace),
/* harmony export */   sanitizeEromQa: () => (/* binding */ sanitizeEromQa),
/* harmony export */   tidalFrontTimes: () => (/* binding */ tidalFrontTimes),
/* harmony export */   toGeoJson: () => (/* binding */ toGeoJson),
/* harmony export */   toOpenWaterGeoJson: () => (/* binding */ toOpenWaterGeoJson)
/* harmony export */ });
// @ts-nocheck
/**
 * trace-engine.js — National spill trajectory engine (JS port of spill_trace.py)
 * ==============================================================================
 *
 * Faithful port of the Python oracle. Dependency-free ESM: runs in plain Node
 * (>=18, global fetch) for golden testing and in the browser inside the ExB
 * widget. NO @arcgis imports here — the widget wraps this module and supplies
 * layer access through injectable providers:
 *
 *   config.widthProvider(envelope)  -> [{lat, lon, width}]   (GLOW midpoints in bbox)
 *   config.siteProviders            -> [{name, buffer_m, fetch: async () => [{name, lat, lon, ...extra}]}]
 *   config.receptorProviders        -> same shape as siteProviders
 *
 * Port gotchas honored (see README):
 *   1. geoserver CQL BBOX is lat,lon axis order (EPSG:4269 / WFS 2.0)
 *   2. HR NHDPlusID != MR comid — widths sampled spatially, never ID-joined
 *   3. impoundment = wbareatype in (LakePond, Reservoir)
 *   4. width override sampled in windows; failure degrades to formula widths
 *   5. NLDI/geoserver empty-200 -> retry 3x with backoff
 *   6. snap click to streamorde >= minStreamOrder
 *   7. National Map NHD polygons: 15 s budget + 5-min breaker + NHDPlus MR
 *      mirror on the USGS geoserver (v1.12.2) — see nhdFeatures()
 *   8. NLDI gauge lookup (nwissite) on its own budget; if it fails the trace
 *      continues WITHOUT live gauges (EROM monthly modeled flow) and says so
 *      in the warnings (v1.12.3, 2026-10-23 USGS NLDI outage hung every trace)
 *
 * Corridor mode (v1.6): US federal services (NLDI/NHDPlus/NWIS) end at the
 * border. config.corridors lists precomputed corridor files (see
 * corridors/build_corridors.py) — a stationed centerline + authored hydraulic
 * attributes + a flow model bound to ECCC (Water Survey of Canada) gauges.
 * A click that lands within a corridor's snap_m runs entirely on corridor
 * data; corridors chain downstream via continues_to (Brunette -> Fraser),
 * with short confluence gaps bridged by a straight connector that inherits
 * the DOWNSTREAM corridor's hydraulics. All physics (computeTrace) is shared
 * with the US path.
 */
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
const ENGINE_VERSION = "1.12.3";
const NLDI_BASE = "https://api.water.usgs.gov/nldi";
const GEOSERVER = "https://api.water.usgs.gov/geoserver/wmadata/ows";
const NWIS_IV = "https://waterservices.usgs.gov/nwis/iv/";
const NWIS_SITE = "https://waterservices.usgs.gov/nwis/site/";
const NWIS_STAT = "https://waterservices.usgs.gov/nwis/stat/";
const ECCC_API = "https://api.weather.gc.ca/collections";
/**
 * NHDPlus MR waterbody flags lag reality — reaches through REMOVED dams still
 * carry wbareatype LakePond and would false-stop the clock. Known removals
 * are excluded here (extendable per-run via config.impoundExcludeComids).
 */
const REMOVED_IMPOUNDMENT_COMIDS = new Set([
    // Milltown Dam, Clark Fork at Bonner MT — removed 2008-2010 (reported by Cody 2026-07-07)
    24293120, 24293122, 24293124,
    // --- v1.11 sweep (2026-09-14). Every comid below was confirmed against a
    // live wmadata:nhdflowline_network query as still carrying wbareatype
    // 'LakePond'. Reaches were only added where the removal is documented AND
    // the reach sits in the former pool: Bull Run (OR), Lake Walcott (ID) and
    // Flathead (MT) came back in the same sweep and are REAL — left alone.
    // Rogue (Savage Rapids/Gold Ray), Hood (Powerdale) and Penobscot
    // (Veazie/Great Works) came back clean — NHD already updated, nothing to add.
    // Elwha Dam, Elwha River WA — removed 2012 (former Lake Aldwell)
    23997058, 23997060, 23997062,
    // Glines Canyon Dam, Elwha River WA — removed 2014 (former Lake Mills)
    23997112, 23997114, 23997116, 23997118, 23997120, 23997122, 23997158,
    // Klamath River CA/OR — J.C. Boyle, Copco 1 & 2, Iron Gate, removed 2023-24.
    // NOTE: the NHD *polygon* layer is stale here too (Iron Gate 3.8 km² and
    // Copco Lake 4.0 km² still present), so these also need nearRiverReach to
    // treat them as free-flowing or a pool click still dispatches open water.
    359311, 359315, 359319, 359321, 359327, 359331, 359333,
    362867, 362869, 362871, 362875, 362881, 362883, 362889, 362893, 362895,
    362899, 362909, 362917, 362919, 362923, 362927,
    // ...and the tributary arms that lay inside those pools
    359309, // unnamed, in John C Boyle Reservoir
    362855, 362861, 362873, // unnamed + Scotch Creek, in Iron Gate Reservoir
    362851, 364747, 362853, // Camp Creek + Scotch Creek arms, Iron Gate
    // Jenny Creek 359325 is flagged LakePond with no pool polygon and no
    // documented removal — deliberately NOT excluded (an isolated reach cannot
    // reach impoundStopKm anyway, and a stale stop is the safe failure mode).
    // Condit Dam, White Salmon River WA — removed 2011 (former Northwestern Lake)
    24504802, 24504804, 24504806,
]);
/** Removed-dam comids for this run: the built-in list plus per-run additions. */
function excludedImpoundments(cfg) {
    return new Set([...REMOVED_IMPOUNDMENT_COMIDS, ...(cfg.impoundExcludeComids || [])]);
}
/**
 * Channel reroutes (v1.12). NHDPlus MR's main path (divergence=1) is sometimes the WRONG
 * channel: at New Harmony IN the main path is the ~13 km dry historic meander ("Wabash River
 * Old Channel") and the live river is the 3.30 km divergence=2 cutoff 10382133. NLDI DM
 * navigation follows the main path, so the DM comid set is spliced: `drop` leaves, `add`
 * joins with geometry + VAAs from the same vaaBatch call. Ordering needs no special code:
 * assembleTrace sorts by hydroseq and NHDPlus guarantees hydroseq(split) > hydroseq(add) >
 * hydroseq(rejoin) on every downstream path, main or minor -- the splice checks it anyway
 * and restores the main path if the check fails. Extendable per-run via config.reroutes;
 * config.applyReroutes=false gives the raw NLDI path (before/after tests).
 */
const CHANNEL_REROUTES = [
    {
        id: "new-harmony-cutoff",
        name: "New Harmony cutoff",
        river: "Wabash River, IL/IN",
        note: "Confirmed live 2026-09-23. USGS 03378500 is indexed to the split comid and stays on the trace.",
        split: 10382125, // last shared comid above the divergence (DA 75,586 km2)
        rejoin: 10382139, // first shared comid below (hydroseq 430001319)
        drop: [10382127, 10381745, 10381761, 10382129, 10382131, 935120060, 935120059,
            10383145, 10382141, 10381785, 10382135],
        add: [10382133], // divergence 2, streamorde 4, 3.30 km, hydroseq 430001367
    },
];
/** Reroutes for this run: the built-in table plus per-run additions (none when disabled). */
function activeReroutes(cfg) {
    return cfg.applyReroutes === false ? [] : [...CHANNEL_REROUTES, ...(cfg.reroutes || [])];
}
const DEFAULT_CONFIG = {
    maxDistanceKm: 300,
    maxHours: 24,
    resolutionM: 100.0,
    safetyFactor: 1.5,
    manningN: 0.045,
    minStreamOrder: 4,
    widthProvider: null, // async (env {xmin,ymin,xmax,ymax}) => [{lat, lon, width}]
    widthSampleRadiusM: 800,
    widthWindowPoints: 100, // trace points per override sampling window (~10 km)
    siteProviders: [],
    receptorProviders: [],
    upstreamGaugeKm: 30, // search UM this far for an upstream anchor gauge; 0 = off
    gaugeLookupTimeoutMs: 25000, // v1.12.3: per-try budget for the NLDI gauge lookup (2 tries)
    qInterp: "drainage-area", // 'drainage-area' (Q jumps at confluences) | 'distance' (legacy linear smear)
    gaugeStatFallback: true, // gauge IV feed down -> period-of-record median daily flow (Payton's get_discharge pattern)
    impoundStopKm: 2.0,
    impoundExcludeComids: [], // extra removed-dam comids beyond REMOVED_IMPOUNDMENT_COMIDS
    reroutes: [], // extra channel reroutes (CHANNEL_REROUTES shape), v1.12
    applyReroutes: true, // false = raw NLDI DM path (before/after comparisons)
    snapPreferM: 300, // prefer a main-path / highest-order reach within this of the click
    snapMetric: "segment", // 'segment' (point-to-segment) | 'vertex' (v1.0: every 3rd vertex; parity fixtures)
    jobsonQaMinSpecificRatio: 0.2, // EROM rows below this x trace-median specific flow are rebuilt (side channels)
    corridors: [], // corridor docs or URLs (Canadian rivers, see corridors/)
    corridorGapMaxM: 2000, // max confluence gap bridged when chaining corridors
    timingModel: "hydraulic", // 'hydraulic' (V=Q/A x safety) | 'jobson' (USGS WRIR 96-4013 dye-study regressions)
    asOf: null, // 'YYYY-MM-DD' historical Q; null = live
    verbose: true,
    openWater: {}, // overrides for DEFAULT_OPENWATER (v1.7 lake/reservoir mode)
};
/** Open-water (lake/reservoir) mode — GNOME-style particle transport
 *  (NOAA Tech Doc NOS OR&R 40, public domain). Validated in openwater-spike/. */
const DEFAULT_OPENWATER = {
    enabled: true, // lake-click dispatch + impoundment continuation
    minLakeSqKm: 1.0, // PIP hits smaller than this stay on the river path
    // (guards removed-dam relic polygons, farm ponds)
    riverOverrideM: 400, // non-impounded reach this close → river mode wins
    // (dam tailraces sit inside reservoir polygons)
    riverAreaDispatchSqKm: 10, // v1.10: FTYPE 460 river-Area polygons this big are
    // estuaries in practice (Duluth's St. Louis Bay is a
    // 30 km² unnamed 460 with no Waterbody polygon at
    // all) — dispatch/continue open water there; 0 = off
    nParticles: 1000,
    durationHr: 24, // sim length from water entry (continuations too)
    timestepS: 900,
    windageMin: 0.01, // GNOME 1–4% of U10, uniform per particle
    windageMax: 0.04,
    windagePersistS: 900,
    diffusionM2s: 1.0, // lakes/protected water (GNOME "low"); coastal = 10
    refloatHalfLifeHr: 1.0,
    continueAtImpoundment: true,
    shoreGapSegs: 3, // beached-cluster merge tolerance (shoreline segments)
    maxShoreImpacts: 10,
    seed: 12345, // deterministic replays; runRecord carries it
    // coastal (Tier 3): estuary/sound clicks blend CO-OPS tidal-current
    // predictions from the nearest stations into the advection
    coastalCurrents: true,
    currentStationsMax: 3,
    currentStationMaxKm: 15,
    coastalDiffusionM2s: 10, // GNOME coastal default (lakes stay at 1)
    // v1.11 domain: NHD splits water into abutting polygons, and one polygon's
    // edge is not a shoreline. The domain is every water polygon near the run;
    // segments with domain water on the far side are seams, not land.
    domainSearchKm: 40, // envelope radius for neighbouring polygons
    domainMaxPolys: 12, // cap (biggest first; the click's own is kept)
    domainMinSqKm: 1.0, // ignore ponds this small unless they are marine
    seamProbeM: 150, // probe offset for the water-on-the-far-side test
    seamCoincidenceM: 80, // ...and the neighbour's edge must be this close
    // (or overlap), so a narrow spit is not jumped
    // v1.11 open boundaries: edges where the DATA ends, not the water — the
    // US/Canada line through the Strait of Juan de Fuca and the Great Lakes.
    // Particles crossing one leave the modeled domain instead of beaching.
    openBoundaries: [], // authored polyline docs or URLs (see marine/)
    openBoundaryTolM: 300, // segment within this of an authored line = open
    openBoundaryMinSegM: 2000, // ...or longer than this. NHD coast at ~30 m
    // simplification never exceeds ~1.3 km/segment;
    // marine data edges run 3-29 km. 0 = off.
};
// ---------------------------------------------------------------- helpers
const R_EARTH = 6371008.8;
function haversineM(lat1, lon1, lat2, lon2) {
    const p1 = (lat1 * Math.PI) / 180;
    const p2 = (lat2 * Math.PI) / 180;
    const dp = p2 - p1;
    const dl = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.pow(Math.sin(dp / 2), 2) + Math.cos(p1) * Math.cos(p2) * Math.pow(Math.sin(dl / 2), 2);
    return 2 * R_EARTH * Math.asin(Math.sqrt(a));
}
/** Payton's width/depth formulas (fallback when no GLOW data). Verbatim. */
function estimateGeometryPayton(drainageAreaSqMi) {
    let width, depth;
    if (drainageAreaSqMi < 100) {
        width = 10.0 * Math.pow(drainageAreaSqMi / 50, 0.5);
        depth = 0.5 * Math.pow(drainageAreaSqMi / 50, 0.3);
    }
    else if (drainageAreaSqMi < 1000) {
        width = 50.0 * Math.pow(drainageAreaSqMi / 500, 0.5);
        depth = 1.5 * Math.pow(drainageAreaSqMi / 500, 0.3);
    }
    else {
        width = 150.0 * Math.pow(drainageAreaSqMi / 5000, 0.4);
        depth = 3.0 * Math.pow(drainageAreaSqMi / 5000, 0.3);
    }
    return [width, depth];
}
/**
 * Manning's depth via bisection (Python used scipy brentq on [0.1, 20]).
 * The residual is monotonically increasing in depth, so bisection converges to
 * the same root. Replicates brentq's failure mode: no sign change across the
 * bracket -> null (caller falls back to formula depth).
 */
function calculateDepthManning(Qm3s, widthM, slope, n = 0.045) {
    if (Qm3s <= 0 || widthM <= 0 || slope <= 0.00001)
        return null;
    const residual = (depth) => {
        if (depth <= 0.01)
            return -Qm3s;
        const A = widthM * depth;
        const P = widthM + 2 * depth;
        const R = A / P;
        return (1 / n) * A * Math.pow(R, 2 / 3) * Math.sqrt(slope) - Qm3s;
    };
    let lo = 0.1, hi = 20.0;
    let flo = residual(lo), fhi = residual(hi);
    if (flo === 0)
        return lo;
    if (fhi === 0)
        return hi;
    if (flo * fhi > 0)
        return null; // brentq raises -> Python returns None
    for (let i = 0; i < 100; i++) {
        const mid = 0.5 * (lo + hi);
        const fm = residual(mid);
        if (fm === 0 || (hi - lo) / 2 < 1e-10)
            return mid;
        if (flo * fm < 0) {
            hi = mid;
            fhi = fm;
        }
        else {
            lo = mid;
            flo = fm;
        }
    }
    return 0.5 * (lo + hi);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** v1.12.2: optional UI hook — config.onProgress(message) fires at each network phase
 *  so a widget can say what it is waiting on instead of spinning silently. Never throws,
 *  never affects results. */
function progressFn(cfg) {
    const f = cfg && cfg.onProgress;
    if (typeof f !== "function")
        return () => { };
    return (msg) => { try {
        f(msg);
    }
    catch ( /* a UI hook must never break a trace */_c) { /* a UI hook must never break a trace */ } };
}
/** GET/POST with retry — NLDI/geoserver intermittently return empty 200 bodies. */
function getJson(url_1) {
    return __awaiter(this, arguments, void 0, function* (url, { params = null, data = null, tries = 3, timeoutMs = 90000 } = {}) {
        let last = null;
        for (let attempt = 0; attempt < tries; attempt++) {
            try {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), timeoutMs);
                let resp;
                try {
                    if (data !== null) {
                        resp = yield fetch(url, {
                            method: "POST",
                            headers: { "Content-Type": "application/x-www-form-urlencoded" },
                            body: new URLSearchParams(data).toString(),
                            signal: ctrl.signal,
                        });
                    }
                    else {
                        const qs = params ? "?" + new URLSearchParams(params).toString() : "";
                        resp = yield fetch(url + qs, { signal: ctrl.signal });
                    }
                }
                finally {
                    clearTimeout(timer);
                }
                if (!resp.ok)
                    throw new Error(`HTTP ${resp.status}`);
                return yield resp.json(); // empty body -> SyntaxError -> retry
            }
            catch (e) {
                last = e;
                yield sleep(1500 * (attempt + 1));
            }
        }
        throw new Error(`${url} failed after ${tries} tries: ${last}`);
    });
}
function getText(url_1, params_1) {
    return __awaiter(this, arguments, void 0, function* (url, params, timeoutMs = 30000) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), timeoutMs);
        try {
            const resp = yield fetch(url + "?" + new URLSearchParams(params).toString(), { signal: ctrl.signal });
            return yield resp.text();
        }
        finally {
            clearTimeout(timer);
        }
    });
}
// ---------------------------------------------------------------- data fetch
/**
 * Rank snap candidates (v1.12, pure -- unit-tested). Within `preferM` of the click prefer a
 * main-path reach (divergence != 2), then the highest stream order, then the nearest; beyond
 * `preferM` the nearest wins as before. A big river's parallel side channel carries the full
 * main-stem DA but ~1% of the EROM flow (Wabash at Grayville: order 4, qe_ma 309 vs 31,538),
 * which inflated Jobson velocities 5x for the first 11 km when a mid-channel click snapped to
 * it. `bypassed` = reroute drop comids (a dry channel is never a spill start); `restored` =
 * reroute add comids, treated as main path even though NHDPlus flags them divergence=2.
 */
function rankSnapCandidates(cands, preferM, bypassed = new Set(), restored = new Set()) {
    const live = cands.filter((c) => !bypassed.has(Number(c.comid)));
    if (!live.length)
        return null;
    live.sort((a, b) => a.d - b.d);
    const nearest = live[0];
    const near = live.filter((c) => c.d <= (preferM || 0));
    if (near.length < 2)
        return { pick: nearest, alt: null };
    const minor = (c) => (Number(c.divergence) === 2 && !restored.has(Number(c.comid)) ? 1 : 0);
    near.sort((a, b) => {
        var _c, _d;
        return (minor(a) - minor(b))
            || (((_c = b.streamorde) !== null && _c !== void 0 ? _c : 0) - ((_d = a.streamorde) !== null && _d !== void 0 ? _d : 0))
            || (a.d - b.d);
    });
    return { pick: near[0], alt: near[0].comid !== nearest.comid ? nearest : null };
}
/** Snap to a reach with streamorde >= minOrder (geoserver bbox search); v1.12 measures
 *  point-to-segment distance and prefers the main channel (see rankSnapCandidates). */
function snapComid(lat_1, lon_1, minOrder_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, minOrder, opts = {}) {
        var _c, _d, _e, _f;
        const box = 0.2;
        // NOTE: EPSG:4269 under WFS 2.0 uses lat,lon axis order in CQL BBOX
        const j = yield getJson(GEOSERVER, {
            data: {
                service: "WFS", version: "2.0.0", request: "GetFeature",
                typeName: "wmadata:nhdflowline_network", outputFormat: "application/json",
                cql_filter: `streamorde >= ${minOrder} AND BBOX(the_geom,` +
                    `${lat - box},${lon - box},${lat + box},${lon + box})`,
                count: "500",
            },
        });
        const cands = [];
        for (const f of j.features || []) {
            const g = f.geometry;
            if (!g)
                continue;
            const paths = g.type === "LineString" ? [g.coordinates] : g.coordinates;
            let near;
            if (opts.metric === "vertex") {
                // v1.0 metric, kept for the parity fixtures (the Python oracle samples vertices):
                // on a long straight MR reach this can miss the truly nearest reach by kilometres.
                let d = Infinity;
                for (const path of paths)
                    for (let i = 0; i < path.length; i += 3)
                        d = Math.min(d, haversineM(lat, lon, path[i][1], path[i][0]));
                near = Number.isFinite(d) ? { dist_m: d } : null;
            }
            else {
                near = nearestOnRings(paths, lat, lon); // point-to-segment, not every-3rd-vertex
            }
            if (!near)
                continue;
            const p = f.properties;
            cands.push({ comid: Number(p.comid), gnis_name: (_c = p.gnis_name) !== null && _c !== void 0 ? _c : null,
                streamorde: (_d = p.streamorde) !== null && _d !== void 0 ? _d : null, divergence: (_e = p.divergence) !== null && _e !== void 0 ? _e : 0, d: near.dist_m });
        }
        const ranked = rankSnapCandidates(cands, (_f = opts.preferM) !== null && _f !== void 0 ? _f : 0, opts.bypassed, opts.restored);
        if (ranked) {
            const { pick, alt } = ranked;
            const altInfo = alt ? { comid: alt.comid, streamorde: alt.streamorde, divergence: alt.divergence,
                dist_m: Math.round(alt.d) } : null;
            if (alt && opts.log) {
                opts.log(`  snap: preferred comid ${pick.comid} (order ${pick.streamorde}, div ${pick.divergence}, `
                    + `${Math.round(pick.d)} m) over nearest ${alt.comid} (order ${alt.streamorde}, div ${alt.divergence}, `
                    + `${Math.round(alt.d)} m)`);
            }
            return [pick.comid, pick.gnis_name, pick.d, altInfo];
        }
        return [yield nldiPositionComid(lat, lon), null, null, null];
    });
}
function nldiPositionComid(lat, lon) {
    return __awaiter(this, void 0, void 0, function* () {
        const j = yield getJson(`${NLDI_BASE}/linked-data/comid/position`, {
            params: { coords: `POINT(${lon} ${lat})` }, timeoutMs: 30000,
        });
        return Number(j.features[0].properties.identifier);
    });
}
function nldiDmFlowlines(comid, distanceKm) {
    return __awaiter(this, void 0, void 0, function* () {
        const j = yield getJson(`${NLDI_BASE}/linked-data/comid/${comid}/navigation/DM/flowlines`, {
            params: { distance: String(Math.trunc(distanceKm)) },
        });
        const geoms = new Map(); // comid -> [paths] ([[lon,lat],...])
        for (const f of j.features || []) {
            const cid = Number(f.properties.nhdplus_comid);
            const g = f.geometry;
            if (g.type === "LineString")
                geoms.set(cid, [g.coordinates]);
            else if (g.type === "MultiLineString")
                geoms.set(cid, g.coordinates);
        }
        return geoms;
    });
}
function nldiGauges(comid_1, distanceKm_1, mode_1) {
    return __awaiter(this, arguments, void 0, function* (comid, distanceKm, mode, { timeoutMs = 90000, tries = 3 } = {}) {
        const j = yield getJson(`${NLDI_BASE}/linked-data/comid/${comid}/navigation/${mode}/nwissite`, {
            params: { distance: String(Math.trunc(distanceKm)) }, timeoutMs, tries,
        });
        const out = [];
        for (const f of j.features || []) {
            const sid = (f.properties.identifier || "").replace("USGS-", "");
            if (sid.length > 15)
                continue; // coordinate-style IDs (notebook rule)
            out.push({
                station_id: sid,
                name: f.properties.name || "Unknown",
                lat: f.geometry.coordinates[1],
                lon: f.geometry.coordinates[0],
            });
        }
        return out;
    });
}
/**
 * Merge the nearest upstream main-stem gauge into the located-gauge list as a
 * virtual gauge at the spill point (trace_dist 0). Without this, clicking just
 * DOWNSTREAM of a gauge drops it from the DM navigation and the next gauge's Q
 * is back-clamped onto the first reach — wildly wrong when that gauge sits
 * below a major confluence (Gallatin below Logan -> Missouri at Toston).
 * Q is transferred by drainage-area ratio (standard USGS transfer), which also
 * keeps the anchor honest when the UM path crosses a confluence: the ratio
 * scales a tributary gauge back up to the flow at the click.
 * No-op when an on-trace gauge already sits within anchorSkipM of the start
 * (it already anchors the boundary), the station is already located, or the
 * DA transfer is outside its credible range.
 */
function mergeUpstreamAnchor(gd, up, spillDaSqmi, { anchorSkipM = 500, daRatioMax = 4 } = {}) {
    var _c;
    if (!up || !(up.discharge >= 0) || !(up.drainage_area > 0) || !(spillDaSqmi > 0))
        return false;
    if (gd.some((g) => g.station_id === up.station_id))
        return false;
    if (gd.some((g) => g.trace_dist <= anchorSkipM))
        return false;
    const ratio = spillDaSqmi / up.drainage_area;
    if (ratio < 1 / daRatioMax || ratio > daRatioMax)
        return false;
    const [w, dep] = estimateGeometryPayton(spillDaSqmi);
    gd.push({
        station_id: up.station_id, name: up.name, lat: up.lat, lon: up.lon,
        discharge: up.discharge * ratio, drainage_area: spillDaSqmi,
        q_source: up.q_source || "iv",
        area: w * dep, trace_dist: 0.0,
        upstream_anchor: true,
        anchor_gauge_q_cfs: up.discharge, anchor_gauge_da_sqmi: up.drainage_area,
        anchor_upstream_m: (_c = up.upstream_m) !== null && _c !== void 0 ? _c : null,
    });
    gd.sort((a, b) => a.trace_dist - b.trace_dist);
    return true;
}
/** VAAs for a list of COMIDs from USGS geoserver (batched POST). */
function vaaBatch(comids) {
    return __awaiter(this, void 0, void 0, function* () {
        var _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        const out = new Map();
        const CHUNK = 150;
        for (let i = 0; i < comids.length; i += CHUNK) {
            const chunk = comids.slice(i, i + CHUNK);
            const j = yield getJson(GEOSERVER, {
                data: {
                    service: "WFS", version: "2.0.0", request: "GetFeature",
                    typeName: "wmadata:nhdflowline_network",
                    outputFormat: "application/json",
                    cql_filter: `comid IN (${chunk.join(",")})`,
                },
            });
            for (const f of j.features || []) {
                const p = f.properties;
                // geometry kept (v1.12) so a reroute can splice a reach that NLDI DM never returned;
                // same [paths] shape as nldiDmFlowlines ([[lon,lat],...] per path)
                const g = f.geometry;
                const geom = !g ? null
                    : g.type === "LineString" ? [g.coordinates]
                        : g.type === "MultiLineString" ? g.coordinates : null;
                // EROM monthly modeled flow (gauge-adjusted, cfs) — ungauged fallback + Jobson Qa
                const qe = {};
                for (let m = 1; m <= 12; m++) {
                    const k = `qe_${String(m).padStart(2, "0")}`;
                    qe[m] = (_c = p[k]) !== null && _c !== void 0 ? _c : null;
                }
                out.set(Number(p.comid), {
                    hydroseq: (_d = p.hydroseq) !== null && _d !== void 0 ? _d : null,
                    streamorde: (_e = p.streamorde) !== null && _e !== void 0 ? _e : null,
                    slope: (_f = p.slope) !== null && _f !== void 0 ? _f : null,
                    totdasqkm: (_g = p.totdasqkm) !== null && _g !== void 0 ? _g : null,
                    ftype: (_h = p.ftype) !== null && _h !== void 0 ? _h : null,
                    fcode: (_j = p.fcode) !== null && _j !== void 0 ? _j : null,
                    gnis_name: (_k = p.gnis_name) !== null && _k !== void 0 ? _k : null,
                    // LakePond/Reservoir = impounded; StreamRiver = braided free-flowing
                    wbareatype: (_l = p.wbareatype) !== null && _l !== void 0 ? _l : null,
                    ve_ma: (_m = p.ve_ma) !== null && _m !== void 0 ? _m : null,
                    qe_ma: (_o = p.qe_ma) !== null && _o !== void 0 ? _o : null, // EROM mean annual flow (cfs) — Jobson Qa
                    qe_monthly: qe,
                    // NHDPlus divergence: 0 = none, 1 = main path, 2 = minor path of a split
                    divergence: (_p = p.divergence) !== null && _p !== void 0 ? _p : 0,
                    geom,
                });
            }
        }
        return out;
    });
}
/** Discharge (cfs) + drainage area (sq mi) per gauge via plain NWIS REST.
 *  statFallback (v1.5, Payton's get_discharge pattern): gauges whose IV feed
 *  is down/negative get the period-of-record MEDIAN daily flow (stat service
 *  p50, needs >3 years of record) for the run date's calendar day, flagged
 *  q_source='stat-p50' so the run can warn it isn't live conditions. */
function gaugeInfo(stationIds_1) {
    return __awaiter(this, arguments, void 0, function* (stationIds, asOf = null, statFallback = false) {
        var _c, _d;
        const info = new Map();
        if (!stationIds.length)
            return info;
        const sites = stationIds.join(",");
        // drainage areas (rdb, expanded output)
        try {
            const text = yield getText(NWIS_SITE, { format: "rdb", sites, siteOutput: "expanded" });
            const lines = text.split("\n").filter((l) => l && !l.startsWith("#"));
            if (lines.length >= 2) {
                const hdr = lines[0].split("\t");
                const iSite = hdr.indexOf("site_no");
                const iDa = hdr.indexOf("drain_area_va"); // -1 if absent
                for (const line of lines.slice(2)) {
                    const parts = line.split("\t");
                    if (parts.length <= Math.max(iSite, iDa > -1 ? iDa : 0))
                        continue;
                    let da = null;
                    if (iDa > -1) {
                        const v = parseFloat(parts[iDa]);
                        da = Number.isFinite(v) ? v : null;
                    }
                    info.set(parts[iSite], { drainage_area: da });
                }
            }
        }
        catch ( /* ignore — matches Python */_e) { /* ignore — matches Python */ }
        // discharge
        const params = { format: "json", sites, parameterCd: "00060" };
        if (asOf) {
            params.startDT = asOf;
            params.endDT = asOf;
        }
        else
            params.period = "P1D";
        try {
            // v1.12: two attempts, not one. Back-to-back traces (validation suites, a responder
            // re-clicking) hit NWIS throttling; a single failed attempt silently dropped EVERY gauge
            // and the run fell to the no-gauge EROM path with no warning.
            const j = yield getJson(NWIS_IV, { params, timeoutMs: 60000, tries: 2 });
            for (const ts of ((_c = j === null || j === void 0 ? void 0 : j.value) === null || _c === void 0 ? void 0 : _c.timeSeries) || []) {
                const sid = ts.sourceInfo.siteCode[0].value;
                const vals = ts.values[0].value;
                if (!vals || !vals.length)
                    continue;
                const q = parseFloat(vals[vals.length - 1].value);
                if (q >= 0) {
                    if (!info.has(sid))
                        info.set(sid, {});
                    info.get(sid).discharge = q;
                    info.get(sid).q_source = "iv";
                }
            }
        }
        catch ( /* ignore — matches Python */_f) { /* ignore — matches Python */ }
        // median-daily-flow fallback for gauges the IV pass didn't cover
        if (statFallback) {
            const missing = stationIds.filter((s) => { var _c; return ((_c = info.get(s)) === null || _c === void 0 ? void 0 : _c.discharge) === undefined; });
            const [month, day] = asOf
                ? [parseInt(asOf.slice(5, 7), 10), parseInt(asOf.slice(8, 10), 10)]
                : [new Date().getMonth() + 1, new Date().getDate()];
            const STAT_CHUNK = 10; // stat service 400s above 10 sites per request
            for (let c = 0; c < missing.length; c += STAT_CHUNK) {
                try {
                    const text = yield getText(NWIS_STAT, {
                        format: "rdb", sites: missing.slice(c, c + STAT_CHUNK).join(","), parameterCd: "00060",
                        statReportType: "daily", statTypeCd: "p50",
                    });
                    const lines = text.split("\n").filter((l) => l && !l.startsWith("#"));
                    if (lines.length >= 2) {
                        const hdr = lines[0].split("\t");
                        const col = (name) => hdr.indexOf(name);
                        const [iSite, iMon, iDay, iCount, iP50] = ["site_no", "month_nu", "day_nu", "count_nu", "p50_va"].map(col);
                        for (const line of lines.slice(2)) {
                            const p = line.split("\t");
                            if (p.length <= Math.max(iSite, iMon, iDay, iCount, iP50))
                                continue;
                            const sid = p[iSite];
                            if (((_d = info.get(sid)) === null || _d === void 0 ? void 0 : _d.discharge) !== undefined)
                                continue; // first matching series wins
                            if (parseInt(p[iMon], 10) !== month || parseInt(p[iDay], 10) !== day)
                                continue;
                            if (!(parseInt(p[iCount], 10) > 3))
                                continue; // Payton's record-length rule
                            const q = parseFloat(p[iP50]);
                            if (!(q >= 0))
                                continue;
                            if (!info.has(sid))
                                info.set(sid, {});
                            info.get(sid).discharge = q;
                            info.get(sid).q_source = "stat-p50";
                        }
                    }
                }
                catch ( /* stat service down -> this chunk's gauges stay dropped, as before */_g) { /* stat service down -> this chunk's gauges stay dropped, as before */ }
            }
        }
        return info;
    });
}
// ---------------------------------------------------------------- trace assembly
/** Order segments downstream (hydroseq desc), orient, trim to spill point,
 *  emit ~resolutionM spaced points carrying VAA attributes. */
function assembleTrace(lat, lon, geoms, vaa, resolutionM, log) {
    var _c;
    const segs = [];
    for (const [cid, paths] of geoms) {
        const v = vaa.get(cid);
        if (!v || v.hydroseq === null || v.hydroseq === undefined)
            continue;
        const coords = paths.flat(); // flatten multiline into one vertex list
        if (coords.length < 2)
            continue;
        segs.push(Object.assign({ comid: cid, coords }, v));
    }
    segs.sort((a, b) => b.hydroseq - a.hydroseq); // downstream = decreasing hydroseq
    // orient each segment so it flows start->end, chaining ends to starts
    let prevEnd = null;
    for (const s of segs) {
        let c = s.coords;
        if (prevEnd !== null) {
            const dStart = haversineM(prevEnd[1], prevEnd[0], c[0][1], c[0][0]);
            const dEnd = haversineM(prevEnd[1], prevEnd[0], c[c.length - 1][1], c[c.length - 1][0]);
            if (dEnd < dStart)
                c = c.slice().reverse();
        }
        s.coords = c;
        prevEnd = c[c.length - 1];
    }
    // trim the first segment to start at the vertex nearest the spill point
    if (segs.length) {
        const c0 = segs[0].coords;
        let minI = 0, minD = Infinity;
        for (let i = 0; i < c0.length; i++) {
            const d = haversineM(lat, lon, c0[i][1], c0[i][0]);
            if (d < minD) {
                minD = d;
                minI = i;
            }
        }
        const trimmed = c0.slice(minI);
        segs[0].coords = trimmed.length ? trimmed : [c0[c0.length - 1]];
    }
    // flatten to attributed points, downsample to resolutionM
    let pts = [];
    for (const s of segs) {
        let slope = s.slope;
        if (slope === null || slope === undefined || slope < 0)
            slope = 0.001; // -9998 = missing
        for (const p of s.coords) {
            pts.push({
                lon: p[0], lat: p[1],
                drainage_area_km2: s.totdasqkm || 0,
                slope,
                ftype: s.ftype, wbareatype: s.wbareatype,
                comid: s.comid,
                gnis_name: s.gnis_name,
                qe_ma: s.qe_ma, qe_monthly: s.qe_monthly,
                divergence: s.divergence || 0,
                streamorde: (_c = s.streamorde) !== null && _c !== void 0 ? _c : null,
            });
        }
    }
    if (pts.length > 1) {
        const keep = [pts[0]];
        let cum = 0.0;
        let last = pts[0];
        for (let i = 1; i < pts.length; i++) {
            const p = pts[i];
            cum += haversineM(last.lat, last.lon, p.lat, p.lon);
            last = p;
            if (cum >= resolutionM) {
                keep.push(p);
                cum = 0.0;
            }
        }
        pts = keep;
    }
    log(`  trace: ${segs.length} segments -> ${pts.length} points (${segs.length ? segs[0].gnis_name : "?"} ...)`);
    return [pts, segs.length ? segs[0].gnis_name : null];
}
/**
 * DA-weighted discharge interpolator (v1.4): Q as a piecewise-linear function
 * of drainage area between gauges, DA-ratio extrapolated outside the gauge
 * range (uniform-yield assumption — same semantics as the single-gauge path).
 * Because DA jumps at confluences, the Q jump lands AT the confluence instead
 * of smearing linearly over the inter-gauge distance; it also can't back-clamp
 * a post-confluence gauge's full Q onto a small upstream tributary.
 * Gauges whose NWIS DA breaks downstream monotonicity are dropped (NWIS and
 * NHDPlus delineations disagree occasionally). Returns null when fewer than 2
 * monotonic gauges remain — caller falls back to distance interpolation.
 */
function daWeightedQ(gd) {
    const kept = [];
    for (const g of gd) {
        if (!(g.drainage_area > 0) || !(g.discharge >= 0))
            continue;
        if (kept.length && g.drainage_area <= kept[kept.length - 1].drainage_area)
            continue;
        kept.push(g);
    }
    if (kept.length < 2)
        return null;
    const fQ = interpClamped(kept.map((g) => g.drainage_area), kept.map((g) => g.discharge));
    const da0 = kept[0].drainage_area, q0 = kept[0].discharge;
    const daN = kept[kept.length - 1].drainage_area, qN = kept[kept.length - 1].discharge;
    return {
        kept,
        q: (da) => {
            if (!(da > 0))
                return 1.0;
            if (da <= da0)
                return q0 * (da / da0);
            if (da >= daN)
                return qN * (da / daN);
            return fQ(da);
        },
    };
}
/** Clamped linear interpolation (scipy interp1d with clamped fill_value). */
function interpClamped(xs, ys) {
    return (x) => {
        if (x <= xs[0])
            return ys[0];
        if (x >= xs[xs.length - 1])
            return ys[ys.length - 1];
        let i = 1;
        while (xs[i] < x)
            i++;
        const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]);
        return ys[i - 1] + t * (ys[i] - ys[i - 1]);
    };
}
// ---------------------------------------------------------------- corridors (v1.6)
//
// A corridor doc (built offline by corridors/build_corridors.py):
//   { id, name, snap_m, continues_to, tidal_from_km, impoundments:[{from_km,
//     to_km, name}], warnings:[...], attrs:{da_km2|slope|width_m|depth_m:
//     [[km, value], ...]}, flow:{provider, ...}, station_km:[...],
//     vertices:[[lon,lat], ...] }
// Flow providers:
//   eccc-live-sum  — sum live ECCC discharge over flow.stations (each
//                    {id, name, da_km2}); DA-ratio transferred along the
//                    corridor. asOf uses the ECCC daily-mean archive.
//   monthly-median — flow.monthly_median_m3s[month] at flow.ref_da_km2
//                    (rivers with no active gauge, e.g. the Brunette).
const CORRIDOR_CACHE = new Map(); // url -> corridor doc
function loadCorridors(list, log) {
    return __awaiter(this, void 0, void 0, function* () {
        const out = [];
        for (const entry of list || []) {
            if (entry && typeof entry === "object" && entry.vertices) {
                out.push(entry);
                continue;
            }
            const url = typeof entry === "string" ? entry : entry === null || entry === void 0 ? void 0 : entry.url;
            if (!url)
                continue;
            if (!CORRIDOR_CACHE.has(url)) {
                try {
                    CORRIDOR_CACHE.set(url, yield getJson(url, { timeoutMs: 30000 }));
                }
                catch (e) {
                    log(`  corridor load FAILED (${url}): ${String(e).slice(0, 80)}`);
                    CORRIDOR_CACHE.set(url, null);
                }
            }
            const doc = CORRIDOR_CACHE.get(url);
            if (doc)
                out.push(doc);
        }
        return out;
    });
}
/** Clamped linear interpolation over authored [[km, value], ...] breakpoints. */
function corridorAttr(bps, km, fallback = 0) {
    if (!bps || !bps.length)
        return fallback;
    if (km <= bps[0][0])
        return bps[0][1];
    const last = bps[bps.length - 1];
    if (km >= last[0])
        return last[1];
    for (let i = 1; i < bps.length; i++) {
        if (bps[i][0] >= km) {
            const t = (km - bps[i - 1][0]) / (bps[i][0] - bps[i - 1][0]);
            return bps[i - 1][1] + t * (bps[i][1] - bps[i - 1][1]);
        }
    }
    return last[1];
}
function nearestCorridorVertex(lat, lon, corr) {
    let best = Infinity, idx = 0;
    const v = corr.vertices;
    for (let i = 0; i < v.length; i++) {
        const d = haversineM(lat, lon, v[i][1], v[i][0]);
        if (d < best) {
            best = d;
            idx = i;
        }
    }
    return { idx, distM: best };
}
/** Point attributes sampled from a corridor at its native stationing (km). */
function corridorPoint(corr, lon, lat, km, connector = false) {
    const a = corr.attrs || {};
    const impound = (corr.impoundments || []).find((z) => km >= z.from_km && km <= z.to_km);
    return {
        lon, lat,
        drainage_area_km2: corridorAttr(a.da_km2, km, 0),
        slope: Math.max(corridorAttr(a.slope, km, 0.001), 0.00001),
        corridor_width_m: corridorAttr(a.width_m, km, 0),
        depth_override: corridorAttr(a.depth_m, km, 0),
        tidal: corr.tidal_from_km !== null && corr.tidal_from_km !== undefined && km >= corr.tidal_from_km,
        ftype: connector ? "CorridorConnector" : "Corridor",
        wbareatype: impound ? "Reservoir" : "StreamRiver",
        comid: null,
        gnis_name: impound ? (impound.name || corr.name) : corr.name,
        qe_ma: null, qe_monthly: null,
        divergence: 0,
        corridor_id: corr.id,
        corridor_km: km,
    };
}
/** Live/median discharge for a corridor's flow model.
 *  Returns { qM3s, daKm2, source, note } or null (caller warns + errors). */
function corridorFlow(corr, asOf, log) {
    return __awaiter(this, void 0, void 0, function* () {
        var _c, _d;
        const flow = corr.flow || {};
        const month = asOf ? parseInt(asOf.slice(5, 7), 10) : new Date().getMonth() + 1;
        const medians = flow.monthly_median_m3s || null;
        const median = medians && medians[String(month)] > 0
            ? { qM3s: medians[String(month)], daKm2: flow.ref_da_km2, source: "monthly-median",
                note: flow.source_note || null }
            : null;
        if (flow.provider === "eccc-live-sum") {
            let qSum = 0, daSum = 0;
            const live = [], down = [];
            for (const st of flow.stations || []) {
                try {
                    let q = null;
                    if (asOf) {
                        const j = yield getJson(`${ECCC_API}/hydrometric-daily-mean/items`, {
                            params: { STATION_NUMBER: st.id, DATE: asOf, f: "json", limit: "5", skipGeometry: "true" },
                            timeoutMs: 30000,
                        });
                        for (const f of j.features || []) {
                            const v = (_c = f.properties) === null || _c === void 0 ? void 0 : _c.DISCHARGE;
                            if (v !== null && v !== undefined && v >= 0) {
                                q = Number(v);
                                break;
                            }
                        }
                    }
                    else {
                        const j = yield getJson(`${ECCC_API}/hydrometric-realtime/items`, {
                            params: {
                                STATION_NUMBER: st.id, f: "json", limit: "48",
                                sortby: "-DATETIME", skipGeometry: "true",
                                properties: "DISCHARGE,DATETIME,STATION_NUMBER",
                            },
                            timeoutMs: 30000,
                        });
                        for (const f of j.features || []) {
                            const v = (_d = f.properties) === null || _d === void 0 ? void 0 : _d.DISCHARGE;
                            if (v !== null && v !== undefined && v >= 0) {
                                q = Number(v);
                                break;
                            }
                        }
                    }
                    if (q !== null) {
                        qSum += q;
                        daSum += st.da_km2 || 0;
                        live.push(st.id);
                    }
                    else
                        down.push(st.id);
                }
                catch (e) {
                    down.push(st.id);
                    log(`  ECCC gauge ${st.id} failed: ${String(e).slice(0, 60)}`);
                }
            }
            // stations without per-station da_km2: usable only when ALL report live
            if (live.length === (flow.stations || []).length && !(daSum > 0))
                daSum = flow.ref_da_km2 || 0;
            if (live.length && daSum > 0) {
                return {
                    qM3s: qSum, daKm2: daSum, source: "eccc-iv",
                    note: `ECCC live: ${live.join("+")}` + (down.length ? ` (feed down: ${down.join(",")})` : ""),
                };
            }
            if (median) {
                log(`  ECCC feed down for ${corr.id} — falling back to monthly median`);
                return Object.assign(Object.assign({}, median), { note: `ECCC feed DOWN (${down.join(",")}) — ${median.note || "historical monthly median"}` });
            }
            return null;
        }
        if (flow.provider === "monthly-median")
            return median;
        return median; // unknown provider — best effort
    });
}
// ---- tidal corridor support (v1.8, Tier 2) ----------------------------------
//
// A corridor may carry a `tidal` block:
//   { from_km, provider: 'iwls-wlp-slope', station_code, station_name,
//     u_max_ms, phase_lag_min, phase_uncert_min, note }
// The predicted water-level curve at the station is differentiated to a
// normalized signed tide signal T(t) in [-1,1]; along-channel tidal velocity
// is u(t) = -u_max·T(t) (rising level = flood = upstream = negative). This is
// the standing-wave assumption — `phase_lag_min` shifts it for progressive
// reaches, and `phase_uncert_min` feeds the earliest-credible envelope run.
// Amplitude is AUTHORED (warned): tides are deterministic, the amplitude is
// the calibration knob.
const IWLS_API = "https://api-iwls.dfo-mpo.gc.ca/api/v1";
function fetchIwlsTidalSeries(tidalCfg, asOf, maxHours, log) {
    return __awaiter(this, void 0, void 0, function* () {
        var _c, _d;
        const sts = yield getJson(`${IWLS_API}/stations`, {
            params: { code: tidalCfg.station_code }, timeoutMs: 30000,
        });
        if (!Array.isArray(sts) || !sts.length)
            throw new Error(`IWLS station ${tidalCfg.station_code} not found`);
        const st = sts[0];
        const t0Ms = asOf ? Date.parse(asOf + "T00:00:00Z") : Date.now();
        const iso = (ms) => new Date(ms).toISOString().replace(/\.\d+Z/, "Z");
        const raw = yield getJson(`${IWLS_API}/stations/${st.id}/data`, {
            params: {
                "time-series-code": "wlp",
                from: iso(t0Ms - 3 * 3600e3),
                to: iso(t0Ms + (2 * maxHours + 12) * 3600e3),
            },
            timeoutMs: 45000,
        });
        if (!Array.isArray(raw) || raw.length < 20)
            throw new Error("IWLS wlp series empty");
        // resample to 15-min buckets, central-difference slope, normalize to [-1,1]
        const BUCKET = 900e3;
        const buckets = new Map();
        for (const r of raw) {
            const t = Date.parse(r.eventDate);
            const k = Math.round(t / BUCKET);
            if (!buckets.has(k))
                buckets.set(k, Number(r.value));
        }
        const ks = [...buckets.keys()].sort((a, b) => a - b);
        const slopes = [];
        for (let i = 1; i < ks.length - 1; i++) {
            if (ks[i + 1] - ks[i - 1] !== 2)
                continue; // gap — skip
            slopes.push({ t: ks[i] * BUCKET, s: (buckets.get(ks[i + 1]) - buckets.get(ks[i - 1])) / (2 * 900) });
        }
        if (slopes.length < 10)
            throw new Error("IWLS series too gappy for slope");
        const maxAbs = Math.max(...slopes.map((x) => Math.abs(x.s)));
        if (!(maxAbs > 0))
            throw new Error("IWLS series is flat");
        const lagMs = (tidalCfg.phase_lag_min || 0) * 60e3;
        const uMax = tidalCfg.u_max_ms;
        // series value = along-channel tidal velocity (+downstream); T(t)=slope(t+lag)
        const series = slopes.map((x) => ({ t: x.t - lagMs, u: -uMax * (x.s / maxAbs), v: 0 }));
        log(`  tidal: IWLS ${tidalCfg.station_code} ${st.officialName} — ${series.length} pts, u_max ${uMax} m/s, lag ${tidalCfg.phase_lag_min || 0} min`);
        return {
            series,
            t0Ms,
            station_code: tidalCfg.station_code,
            station_name: tidalCfg.station_name || st.officialName,
            u_max_ms: uMax,
            phase_lag_min: tidalCfg.phase_lag_min || 0,
            phase_uncert_min: (_c = tidalCfg.phase_uncert_min) !== null && _c !== void 0 ? _c : 60,
            from_km: (_d = tidalCfg.from_km) !== null && _d !== void 0 ? _d : 0,
            source: tidalCfg.provider || "iwls-wlp-slope",
            note: tidalCfg.note || null,
        };
    });
}
/**
 * 1-D leading-edge front through tidal rows: s' = vNet(s) + uTide(t), floored
 * at the head of tide (flood can push the front back, not above the tidal
 * zone). Returns FIRST-PASSAGE hours per df index (Infinity = never reached
 * within maxHours) — first-passage is monotonic in distance, so hourly
 * markers and site ETAs stay well-defined. Exported for unit tests.
 *
 *   vNetAt(s): net downstream velocity (m/s) at trace distance s (meters)
 *   uTideAt(hr): along-channel tidal velocity (+downstream) at sim-hour hr
 */
function tidalFrontTimes(df, i0, entryHr, vNetAt, uTideAt, maxHours, dtS = 300) {
    const n = df.length;
    const times = new Array(n).fill(null);
    const sStart = i0 > 0 ? df[i0 - 1].cum_dist : 0;
    let s = sStart;
    let j = i0;
    const tEnd = maxHours * 3600;
    for (let t = entryHr * 3600; t <= tEnd && j < n; t += dtS) {
        const v = vNetAt(s) + uTideAt(t / 3600);
        s = Math.max(sStart, s + v * dtS);
        while (j < n && s >= df[j].cum_dist) {
            times[j] = (t + dtS) / 3600;
            j++;
        }
    }
    for (let k = i0; k < n; k++)
        if (times[k] === null)
            times[k] = Infinity;
    return times;
}
/**
 * Corridor-mode fetchTraceData: rows + virtual gauges from corridor docs.
 * Mirrors the US path's output shape exactly, so computeTrace is unchanged.
 */
function fetchCorridorTraceData(lat, lon, corr, allCorridors, cfg, log) {
    return __awaiter(this, void 0, void 0, function* () {
        const byId = new Map(allCorridors.map((c) => [c.id, c]));
        // 1. downstream chain, cycle-guarded
        const chain = [corr];
        const seen = new Set([corr.id]);
        let cur = corr;
        while (cur.continues_to && byId.has(cur.continues_to) && !seen.has(cur.continues_to)) {
            cur = byId.get(cur.continues_to);
            chain.push(cur);
            seen.add(cur.id);
        }
        // 2. assemble attributed points: click -> corridor end, then chained
        //    corridors from their join vertex, bridging gaps with connectors
        const { idx: startIdx, distM: snapDistM } = nearestCorridorVertex(lat, lon, corr);
        const pts = [];
        const corridorMeta = [];
        for (let ci = 0; ci < chain.length; ci++) {
            const c = chain[ci];
            let fromIdx;
            if (ci === 0)
                fromIdx = startIdx;
            else {
                const prev = pts[pts.length - 1];
                const { idx, distM } = nearestCorridorVertex(prev.lat, prev.lon, c);
                if (distM > cfg.corridorGapMaxM) {
                    log(`  corridor chain stops: ${chain[ci - 1].id} -> ${c.id} gap ${(distM / 1000).toFixed(2)} km > max`);
                    break;
                }
                // straight connector through the confluence gap, attributed with the
                // DOWNSTREAM corridor's hydraulics at the join (it is that river's water)
                if (distM > 30) {
                    const joinKm = c.station_km[idx];
                    const [jLon, jLat] = c.vertices[idx];
                    const steps = Math.max(1, Math.ceil(distM / cfg.resolutionM));
                    for (let s = 1; s <= steps; s++) {
                        const t = s / steps;
                        pts.push(corridorPoint(c, prev.lon + (jLon - prev.lon) * t, prev.lat + (jLat - prev.lat) * t, joinKm, true));
                    }
                    log(`  connector: ${chain[ci - 1].id} -> ${c.id} (${Math.round(distM)} m, ${c.name} hydraulics)`);
                }
                fromIdx = idx;
            }
            const firstPt = pts.length;
            for (let i = fromIdx; i < c.vertices.length; i++) {
                pts.push(corridorPoint(c, c.vertices[i][0], c.vertices[i][1], c.station_km[i]));
            }
            corridorMeta.push({ id: c.id, name: c.name, from_km: c.station_km[fromIdx], first_pt: firstPt });
        }
        if (pts.length < 2)
            throw new Error("corridor trace too short");
        // downsample to cfg.resolutionM (corridor vertices are ~50 m)
        let sampled = [pts[0]];
        let acc = 0;
        for (let i = 1; i < pts.length; i++) {
            acc += haversineM(pts[i - 1].lat, pts[i - 1].lon, pts[i].lat, pts[i].lon);
            if (acc >= cfg.resolutionM || i === pts.length - 1) {
                sampled.push(pts[i]);
                acc = 0;
            }
        }
        // 3. rows — same shape/derived fields as the US path
        const rows = sampled.map((p) => (Object.assign({}, p)));
        const n = rows.length;
        rows[0].distance = 0.0;
        for (let i = 1; i < n; i++) {
            rows[i].distance = haversineM(rows[i - 1].lat, rows[i - 1].lon, rows[i].lat, rows[i].lon);
        }
        let cum = 0.0;
        for (const r of rows) {
            cum += r.distance;
            r.cum_dist = cum;
        }
        for (const r of rows) {
            r.drainage_area_sqmi = r.drainage_area_km2 * 0.386102;
            r.formula_width = estimateGeometryPayton(r.drainage_area_sqmi)[0];
            r.braided = false;
            // authored corridor width is trusted: no GLOW cap, but keep the same
            // 51-pt trailing smoothing so breakpoint steps don't kink the velocity
            r.width_m = r.corridor_width_m;
            r.width_final_raw = r.corridor_width_m > 0 ? r.corridor_width_m : r.formula_width;
        }
        {
            const W = 51;
            let sum = 0;
            for (let i = 0; i < n; i++) {
                sum += rows[i].width_final_raw;
                if (i >= W)
                    sum -= rows[i - W].width_final_raw;
                rows[i].width_final = sum / Math.min(i + 1, W);
            }
        }
        // 4. virtual gauges: entry + exit of each chained corridor, DA-ratio
        //    transferred from that corridor's flow reference. Feeds the standard
        //    DA-weighted interpolation — flow jumps land AT the confluence.
        const CFS_PER_M3S = Math.pow(3.281, 3);
        const gd = [];
        const corridorWarnings = [];
        const flowNotes = [];
        for (const meta of corridorMeta) {
            const c = byId.get(meta.id);
            const f = yield corridorFlow(c, cfg.asOf, log);
            if (!f) {
                corridorWarnings.push(`${c.name}: no flow data available (gauge feed down, no fallback) — flow assumed from drainage area only.`);
                continue;
            }
            const daRefSqmi = f.daKm2 * 0.386102;
            const crows = rows.filter((r) => r.corridor_id === meta.id && r.ftype === "Corridor");
            if (!crows.length)
                continue;
            for (const at of [crows[0], crows[crows.length - 1]]) {
                const daSqmi = at.drainage_area_sqmi;
                if (!(daSqmi > 0) || !(daRefSqmi > 0))
                    continue;
                const q = f.qM3s * CFS_PER_M3S * (daSqmi / daRefSqmi);
                if (gd.some((g) => Math.abs(g.trace_dist - at.cum_dist) < 1))
                    continue;
                const [w, dep] = estimateGeometryPayton(daSqmi);
                gd.push({
                    station_id: `${meta.id}:${f.source}`,
                    name: `${c.name} (${f.note || f.source})`,
                    lat: at.lat, lon: at.lon,
                    discharge: q, drainage_area: daSqmi,
                    q_source: f.source,
                    area: w * dep, trace_dist: at.cum_dist,
                });
            }
            if (f.source !== "eccc-iv") {
                corridorWarnings.push(`${c.name}: flow is a HISTORICAL MONTHLY MEDIAN (${f.note || "archived record"}) — NOT live conditions.`);
            }
            flowNotes.push(`${c.name}: ${f.qM3s.toFixed(2)} m3/s at ref DA ${Math.round(f.daKm2)} km2 (${f.source})`);
            for (const wtext of c.warnings || []) {
                if (!corridorWarnings.includes(wtext))
                    corridorWarnings.push(wtext);
            }
        }
        gd.sort((a, b) => a.trace_dist - b.trace_dist);
        for (const g of gd) {
            log(`  corridor gauge ${g.station_id.padEnd(28)} ${String(Math.round(g.discharge)).padStart(9)} cfs @ ${(g.trace_dist / 1000).toFixed(1).padStart(6)} km (${g.q_source})`);
        }
        // 5. site/receptor features — identical to the US path
        const fetchSets = (providers) => __awaiter(this, void 0, void 0, function* () {
            return Promise.all((providers || []).map((p) => __awaiter(this, void 0, void 0, function* () {
                var _c;
                return ({
                    buffer_m: (_c = p.buffer_m) !== null && _c !== void 0 ? _c : 400,
                    feats: yield p.fetch(),
                });
            })));
        });
        const [siteSets, receptorSets] = yield Promise.all([fetchSets(cfg.siteProviders), fetchSets(cfg.receptorProviders)]);
        const riverName = corridorMeta.map((m) => byId.get(m.id).name).join(" → ");
        log(`  corridor trace: ${riverName}, ${n} points, ${(rows[n - 1].cum_dist / 1000).toFixed(1)} km, ${gd.length} virtual gauges`);
        // 6. tidal series (v1.8) — first corridor in the chain with a tidal block.
        // Failure degrades to steady net-drift timing with the legacy warning.
        let tidal = null;
        const tidalCorr = corridorMeta.map((m) => byId.get(m.id)).find((c) => c.tidal && c.tidal.station_code);
        if (tidalCorr) {
            try {
                tidal = yield fetchIwlsTidalSeries(tidalCorr.tidal, cfg.asOf || null, cfg.maxHours, log);
            }
            catch (e) {
                corridorWarnings.push(`Tide feed unavailable (${String(e).slice(0, 70)}) — tidal reach ETAs are NET-DRIFT ONLY; ` +
                    `flood tides can stall or reverse transport, treat as bands of ± several hours.`);
                log(`  tidal fetch FAILED: ${e}`);
            }
        }
        return {
            lat, lon, comid: null, snapName: corr.name, snapDistM, riverName,
            rows, gd, siteSets, receptorSets, tidal,
            asOf: cfg.asOf || "live",
            fetchedAt: new Date().toISOString(),
            corridorWarnings,
            corridorMeta: {
                chain: corridorMeta.map((m) => ({ id: m.id, from_km: Math.round(m.from_km * 100) / 100 })),
                flow: flowNotes,
            },
        };
    });
}
// ---------------------------------------------------------------- main model
//
// Split into two stages so the expensive part is cacheable:
//   fetchTraceData(lat, lon, config)  — ALL network I/O: trace geometry, VAAs,
//     width sampling, gauges + flows, site/receptor features. Safety factor,
//     max hours etc. do NOT affect this stage.
//   computeTrace(data, config)        — pure math: Q interp, Manning depth,
//     velocity x safety, impoundment, travel time, hourly markers, site ETAs.
//     Deterministic and re-runnable on the same data (fields are overwritten,
//     rows are never structurally mutated).
// runTrace() composes the two — identical behavior to the original.
function fetchTraceData(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}) {
        const cfg = Object.assign(Object.assign({}, DEFAULT_CONFIG), config);
        const log = cfg.verbose ? (...a) => console.log(...a) : () => { };
        const progress = progressFn(cfg);
        const nhdHits0 = nhdState.mirrorHits;
        log(`fetchTraceData(${lat.toFixed(4)}, ${lon.toFixed(4)})  asOf=${cfg.asOf || "live"}`);
        // 0. corridor mode (v1.6): if the click lands on a configured corridor
        // (Canadian rivers — no NLDI/NHDPlus/NWIS coverage), run on corridor data.
        if (cfg.corridors && cfg.corridors.length) {
            progress("Loading corridor files…");
            const docs = yield loadCorridors(cfg.corridors, log);
            let best = null;
            for (const c of docs) {
                const { distM } = nearestCorridorVertex(lat, lon, c);
                if (distM <= (c.snap_m || 500) && (!best || distM < best.distM))
                    best = { c, distM };
            }
            if (best) {
                log(`  corridor match: ${best.c.id} (${Math.round(best.distM)} m from centerline)`);
                return fetchCorridorTraceData(lat, lon, best.c, docs, cfg, log);
            }
        }
        // 1. trace geometry (one NLDI call) + VAA batch join
        const rr = activeReroutes(cfg);
        progress("Locating the nearest reach (USGS NLDI / geoserver)…");
        const [comid, snapName, snapD, snapAlt] = yield snapComid(lat, lon, cfg.minStreamOrder, {
            preferM: cfg.snapPreferM, metric: cfg.snapMetric, log,
            bypassed: new Set(rr.flatMap((r) => r.drop)), restored: new Set(rr.flatMap((r) => r.add)),
        });
        log(`  COMID ${comid}` + (snapName ? ` (${snapName}, snapped ${(snapD / 1000).toFixed(2)} km)` : ""));
        progress(`Walking the downstream network from ${snapName || "comid " + comid} (USGS NLDI)…`);
        const geoms = yield nldiDmFlowlines(comid, cfg.maxDistanceKm);
        log(`  NLDI DM flowlines: ${geoms.size}`);
        // 1b. channel reroutes (v1.12) -- drop the wrong channel BEFORE the VAA batch, fetch the
        // right one's geometry + VAAs in that same batch, splice, then let assembleTrace order by
        // hydroseq. Fail-safe: any doubt about order or geometry restores the MR main path.
        const pending = [];
        for (const r of rr) {
            const hit = r.drop.filter((c) => geoms.has(c));
            if (!hit.length)
                continue; // the trace never enters this bypass
            if (r.drop.includes(comid)) {
                log(`  reroute skipped: ${r.name} -- start comid ${comid} is on the bypassed reach`);
                continue;
            }
            const removed = new Map(hit.map((c) => [c, geoms.get(c)]));
            for (const c of hit)
                geoms.delete(c);
            pending.push({ r, removed, hit });
        }
        progress(`Joining reach attributes for ${geoms.size} reaches (USGS geoserver)…`);
        const vaa = yield vaaBatch([...geoms.keys(), ...pending.flatMap((p) => p.r.add)]);
        const reroutes = [];
        for (const { r, removed, hit } of pending) {
            const hs = (c) => (vaa.get(c) && vaa.get(c).hydroseq != null ? vaa.get(c).hydroseq : null);
            const okGeom = r.add.every((c) => vaa.get(c) && vaa.get(c).geom && vaa.get(c).geom.length);
            const okOrder = r.add.every((c) => hs(c) !== null
                && (hs(r.split) === null || hs(c) < hs(r.split))
                && (hs(r.rejoin) === null || hs(c) > hs(r.rejoin)));
            if (!okGeom || !okOrder) {
                for (const [c, g] of removed)
                    geoms.set(c, g);
                log(`  reroute NOT applied: ${r.name} -- ${okGeom ? "hydroseq order check failed" : "added comid geometry missing"}; MR main path kept`);
                continue;
            }
            for (const c of r.add)
                geoms.set(c, vaa.get(c).geom);
            reroutes.push({ id: r.id, name: r.name, dropped: hit.length, added: r.add.length });
            log(`  reroute applied: ${r.name}, -${hit.length} comids +${r.add.length}`);
        }
        const [pts, riverName] = assembleTrace(lat, lon, geoms, vaa, cfg.resolutionM, log);
        if (pts.length < 2)
            throw new Error("trace too short");
        // per-point arrays (mirrors the DataFrame)
        const n = pts.length;
        const rows = pts.map((p) => (Object.assign({}, p)));
        rows[0].distance = 0.0;
        for (let i = 1; i < n; i++) {
            rows[i].distance = haversineM(rows[i - 1].lat, rows[i - 1].lon, rows[i].lat, rows[i].lon);
        }
        let cum = 0.0;
        for (const r of rows) {
            cum += r.distance;
            r.cum_dist = cum;
        }
        for (const r of rows)
            r.drainage_area_sqmi = r.drainage_area_km2 * 0.386102;
        // 2. widths: formula baseline, optional override provider, 2x cap, backward smoothing
        for (const r of rows) {
            r.formula_width = estimateGeometryPayton(r.drainage_area_sqmi)[0];
            r.width_m = 0.0;
        }
        // braided-reach flag: any NHDPlus divergence within ~1 km (10 rows) — GLOW widths
        // there measure total wetted width across bars, inflating A and killing velocity
        {
            const W = 10;
            for (let i = 0; i < n; i++) {
                let braided = false;
                for (let k = Math.max(0, i - W); k <= Math.min(n - 1, i + W); k++) {
                    if (rows[k].divergence > 0) {
                        braided = true;
                        break;
                    }
                }
                rows[i].braided = braided;
            }
            const nb = rows.filter((r) => r.braided).length;
            if (nb)
                log(`  braided flag: ${nb}/${n} trace points near channel divergences (GLOW override disabled there)`);
        }
        if (cfg.widthProvider) {
            progress("Sampling channel widths (width override layer)…");
            // HR NHDPlusID != MR comid — sample spatially, in windows; never let the
            // override kill the run (degrade to formula widths).
            let mids = [];
            try {
                const STEP = cfg.widthWindowPoints;
                const pad = 0.03;
                for (let i0 = 0; i0 < n; i0 += STEP) {
                    const win = rows.slice(i0, i0 + STEP);
                    const env = {
                        xmin: Math.min(...win.map((r) => r.lon)) - pad,
                        ymin: Math.min(...win.map((r) => r.lat)) - pad,
                        xmax: Math.max(...win.map((r) => r.lon)) + pad,
                        ymax: Math.max(...win.map((r) => r.lat)) + pad,
                    };
                    const feats = yield cfg.widthProvider(env); // [{lat, lon, width}]
                    mids.push(...feats);
                }
            }
            catch (e) {
                log(`  WIDTH OVERRIDE FAILED (${String(e).slice(0, 80)}) - falling back to formula widths`);
                mids = [];
            }
            if (mids.length) {
                for (const r of rows) {
                    if (r.braided) {
                        r.width_m = 0.0;
                        continue;
                    } // formula width on braided reaches
                    let bestD = Infinity, bestW = 0;
                    for (const m of mids) {
                        const d = haversineM(r.lat, r.lon, m.lat, m.lon);
                        if (d < bestD) {
                            bestD = d;
                            bestW = m.width || 0;
                        }
                    }
                    r.width_m = bestD <= cfg.widthSampleRadiusM ? bestW : 0.0;
                }
                const matched = rows.filter((r) => r.width_m > 0).length;
                log(`  GLOW spatial sample: ${mids.length} HR segments, widths matched at ${matched}/${n} trace points`);
            }
        }
        for (const r of rows) {
            r.width_final_raw =
                r.width_m > 0 && r.width_m <= r.formula_width * 2.0 ? r.width_m : r.formula_width;
        }
        // pandas rolling(window=51, min_periods=1).mean() — trailing window
        {
            const W = 51;
            let sum = 0;
            for (let i = 0; i < n; i++) {
                sum += rows[i].width_final_raw;
                if (i >= W)
                    sum -= rows[i - W].width_final_raw;
                rows[i].width_final = sum / Math.min(i + 1, W);
            }
        }
        // 3. discharge inputs: NLDI downstream gauges -> NWIS Q (+DA), located on trace
        progress("Finding downstream gauges (USGS NLDI)…");
        // v1.12.3: the gauge lookup is not a dependency. When NLDI's nwissite endpoint
        // is down/slow the trace continues with no live gauges -> the EROM monthly
        // modeled-flow path below, with a warning, instead of failing the whole trace.
        let gauges = [], gaugeNote = null;
        const gaugeBudget = { timeoutMs: cfg.gaugeLookupTimeoutMs || 25000, tries: 2 };
        try {
            gauges = yield nldiGauges(comid, cfg.maxDistanceKm, "DM", gaugeBudget);
        }
        catch (e) {
            gaugeNote = "Live USGS gauge lookup unavailable (NLDI not responding) — flow is MODELED " +
                "(EROM monthly / drainage area), not from live gauges. Re-run when USGS recovers for a gauge-based trace.";
            log(`  DM gauge lookup failed (${String(e).slice(0, 100)}) — continuing WITHOUT live gauges`);
        }
        // upstream-anchor candidates: nearest UM gauges (fixes the discontinuity when
        // the click is just below a gauge and DM navigation no longer sees it)
        let upCands = [];
        if (cfg.upstreamGaugeKm > 0 && !gaugeNote) { // same service: skip it when DM just failed
            try {
                const dmIds = new Set(gauges.map((g) => g.station_id));
                upCands = (yield nldiGauges(comid, cfg.upstreamGaugeKm, "UM", gaugeBudget))
                    .filter((u) => !dmIds.has(u.station_id))
                    .map((u) => (Object.assign(Object.assign({}, u), { upstream_m: haversineM(lat, lon, u.lat, u.lon) })))
                    .filter((u) => u.upstream_m <= cfg.upstreamGaugeKm * 1000)
                    .sort((a, b) => a.upstream_m - b.upstream_m);
            }
            catch (e) {
                log(`  UM gauge lookup failed (${String(e).slice(0, 80)}) — no upstream anchor`);
            }
        }
        const allIds = [...new Set([...gauges, ...upCands].map((g) => g.station_id))];
        progress(`Reading live flows at ${allIds.length} gauge(s) (USGS NWIS)…`);
        const ginfo = yield gaugeInfo(allIds, cfg.asOf, cfg.gaugeStatFallback);
        const gd = [];
        for (const g of gauges) {
            const i = ginfo.get(g.station_id) || {};
            if (i.discharge === undefined || !i.drainage_area)
                continue;
            let bestD = Infinity, idx = 0;
            for (let k = 0; k < n; k++) {
                const d = haversineM(rows[k].lat, rows[k].lon, g.lat, g.lon);
                if (d < bestD) {
                    bestD = d;
                    idx = k;
                }
            }
            if (bestD > 5000)
                continue; // gauge not on our trace corridor
            const [w, dep] = estimateGeometryPayton(i.drainage_area);
            gd.push(Object.assign(Object.assign({}, g), { discharge: i.discharge, drainage_area: i.drainage_area, q_source: i.q_source || "iv", area: w * dep, trace_dist: rows[idx].cum_dist }));
        }
        gd.sort((a, b) => a.trace_dist - b.trace_dist);
        // median-flow gauges are a rescue, not a supplement: with ANY live gauge on
        // the trace, live-only interpolation beats splicing a historical median into
        // the profile (median != today's flow in runoff or drought). They engage
        // only on a full feed outage or a pre-IV-era asOf date.
        if (gd.some((g) => g.q_source === "iv") && gd.some((g) => g.q_source === "stat-p50")) {
            const dropped = gd.filter((g) => g.q_source === "stat-p50").map((g) => g.station_id);
            log(`  median-fallback gauges suppressed (live gauges available): ${dropped.join(", ")}`);
            for (let i = gd.length - 1; i >= 0; i--)
                if (gd[i].q_source === "stat-p50")
                    gd.splice(i, 1);
        }
        const spillDaSqmi = rows[0].drainage_area_sqmi;
        for (const u of upCands) {
            const i = ginfo.get(u.station_id) || {};
            if (i.discharge === undefined || !i.drainage_area)
                continue;
            // same rescue-only rule for the upstream anchor: no median anchors when
            // live gauges are on the trace
            if ((i.q_source || "iv") === "stat-p50" && gd.some((g) => g.q_source === "iv"))
                continue;
            if (mergeUpstreamAnchor(gd, Object.assign(Object.assign({}, u), { discharge: i.discharge, drainage_area: i.drainage_area, q_source: i.q_source || "iv" }), spillDaSqmi)) {
                log(`  upstream anchor ${u.station_id} ${u.name.slice(0, 30)}: ${Math.round(i.discharge)} cfs ` +
                    `@ ${(u.upstream_m / 1000).toFixed(1)} km upstream -> ${Math.round(i.discharge * (spillDaSqmi / i.drainage_area))} cfs ` +
                    `at spill point (DA x${(spillDaSqmi / i.drainage_area).toFixed(2)})`);
                break;
            }
            // an on-trace gauge near the start already anchors the boundary — stop looking
            if (gd.some((g) => !g.upstream_anchor && g.trace_dist <= 500))
                break;
        }
        for (const g of gd) {
            log(`  gauge ${g.station_id} ${g.name.slice(0, 38).padEnd(38)} ${String(Math.round(g.discharge)).padStart(8)} cfs @ ${(g.trace_dist / 1000).toFixed(1).padStart(6)} km${g.upstream_anchor ? " (upstream anchor)" : ""}${g.q_source === "stat-p50" ? " (MEDIAN fallback)" : ""}`);
        }
        // 4. site/receptor features (fetched in parallel; joined in computeTrace)
        progress("Loading strategy sites and receptors…");
        const fetchSets = (providers) => __awaiter(this, void 0, void 0, function* () {
            return Promise.all((providers || []).map((p) => __awaiter(this, void 0, void 0, function* () {
                var _c;
                return ({
                    buffer_m: (_c = p.buffer_m) !== null && _c !== void 0 ? _c : 400,
                    feats: yield p.fetch(), // [{name, lat, lon, ...extra}]
                });
            })));
        });
        const [siteSets, receptorSets] = yield Promise.all([fetchSets(cfg.siteProviders), fetchSets(cfg.receptorProviders)]);
        // v1.9 coastal handoff: when the flowline network ends short of the
        // requested distance (a river reaching tidewater), probe the terminal point
        // against the NHD waterbody service so computeTrace can seed a coastal
        // open-water continuation (mirrors the reservoir impoundment stop).
        // v1.10: also arms for terminal LAKES (Great Lakes are LakePond 390, Great
        // Salt Lake class too) and large river-Area estuaries (St. Louis Bay 460).
        let terminalWater = null;
        try {
            const last = rows[rows.length - 1];
            const totalKm = last ? last.cum_dist / 1000 : 0;
            if (last && totalKm < cfg.maxDistanceKm * 0.95) {
                progress("Checking for open water at the end of the trace (USGS NHD)…");
                const ow = Object.assign(Object.assign({}, DEFAULT_OPENWATER), (config.openWater || {}));
                const accepts = (wb) => acceptsOpenWater(wb, ow);
                let wb = yield queryWaterbody(last.lat, last.lon, config);
                if (!accepts(wb)) {
                    // river mouths often stop a hair short of the estuary polygon - probe
                    // ~400 m further along the final segment bearing
                    const prev = rows[Math.max(0, rows.length - 2)];
                    const dLat = last.lat - prev.lat, dLon = last.lon - prev.lon;
                    const norm = Math.hypot(dLat, dLon) || 1;
                    wb = yield queryWaterbody(last.lat + (dLat / norm) * 0.004, last.lon + (dLon / norm) * 0.004, config);
                }
                if (!accepts(wb)) {
                    // delta/mudflat gap (e.g. Nooksack -> Bellingham Bay): the network can
                    // end a few km short of the marine polygon — search the area instead.
                    // Marine gaps span km of flats; a NON-marine hit this far from a true
                    // dead-end is more likely a data gap than a mouth, so cap it at 1 km.
                    wb = yield queryOpenWaterNear(last.lat, last.lon, config);
                    if (wb && !isCoastalBody(wb) && (wb.gap_m || 0) > 1000)
                        wb = null;
                }
                if (accepts(wb)) {
                    terminalWater = wb;
                    log(`  terminal open water: ${wb.name || "estuary/sea"} at ${totalKm.toFixed(1)} km` +
                        `${wb.gap_m ? ` (~${wb.gap_m} m across unnetworked flats)` : ""} (open-water continuation armed)`);
                }
            }
        }
        catch (e) {
            log(`  terminal open-water probe failed (${String(e).slice(0, 60)}) - trace unaffected`);
        }
        return {
            lat, lon, comid, snapName, snapDistM: snapD, snapAlt: snapAlt || null, riverName,
            rows, gd, siteSets, receptorSets, terminalWater, reroutes,
            nhd_mirror_note: nhdMirrorNote(nhdHits0),
            gauge_note: gaugeNote,
            asOf: cfg.asOf || "live",
            fetchedAt: new Date().toISOString(),
        };
    });
}
// ---------------------------------------------------------------- Jobson (USGS WRIR 96-4013)
//
// Dye-tracer regressions from ~980 subreaches / ~90 US rivers. Units: Da m^2,
// Q & Qa m^3/s, S dimensionless, velocities m/s. Eq 12/13 (with slope) or
// 14/15 (without). Leading edge Tl = 0.890 x Tp (eq 18). Passage: unit-peak
// concentration Cup = 857 x Tp^-0.760 x Q'a^-0.079 (Tp hours, eq 7), and
// Td10 = 2e6 / Cup seconds (eq 19) = leading edge -> 10%-of-peak trailing.
function jobsonVelocities(daM2, Qm3s, QaM3s, slope) {
    if (!(daM2 > 0) || !(Qm3s > 0) || !(QaM3s > 0))
        return null;
    const g = 9.8;
    const Dp = (Math.pow(daM2, 1.25) * Math.sqrt(g)) / QaM3s; // D'a, eq 10
    const Qp = Qm3s / QaM3s; // Q'a, eq 11
    const qOverDa = Qm3s / daM2;
    let vp, vmp;
    if (slope > 0.00001) {
        const X = Math.pow(Dp, 0.919) * Math.pow(Qp, -0.469) * Math.pow(slope, 0.159) * qOverDa;
        vp = 0.094 + 0.0143 * X; // eq 12
        vmp = 0.25 + 0.02 * X; // eq 13 (99% envelope — fastest probable)
    }
    else {
        const X = Math.pow(Dp, 0.821) * Math.pow(Qp, -0.465) * qOverDa;
        vp = 0.020 + 0.051 * X; // eq 14
        vmp = 0.2 + 0.093 * X; // eq 15
    }
    return { vp, vmp, qPrime: Qp };
}
function jobsonPassageHours(tpHours, qPrime) {
    // eq 7 + eq 19: duration from leading edge to 10%-of-peak trailing edge
    if (!(tpHours > 0) || !(qPrime > 0))
        return null;
    const cup = 857 * Math.pow(tpHours, -0.760) * Math.pow(qPrime, -0.079); // s^-1
    return 2e6 / cup / 3600;
}
/**
 * EROM Qa sanitization (v1.12). EROM flow (qe_ma, qe_01..12) is divergence-routed while
 * totdasqkm is not: a minor-path side channel carries the full main-stem drainage area with
 * ~1% of the flow. Jobson's velocity uses Da^1.25/Qa, so that row runs ~8x too fast; the
 * no-gauge EROM Q path has the same defect inverted (Q 100x low -> far too slow). Specific
 * flow (cfs per km2) along one downstream path cannot legitimately drop 5x between rows, so
 * rows below `minRatio` x the trace median (median over main-path rows) get Qa := median x DA
 * and their monthly EROM scaled by the same factor. Raw qe_ma / qe_monthly are never
 * overwritten (computeTrace must stay idempotent on cached data); results land in qa_cfs,
 * qe_month_cfs, qa_sanitized. Rows with DA but no EROM at all are filled the same way.
 */
function sanitizeEromQa(rows, month, minRatio = 0.2, log = () => { }) {
    const spec = (r) => (r.qe_ma > 0 && r.drainage_area_km2 > 0 ? r.qe_ma / r.drainage_area_km2 : null);
    const raw = (r) => {
        r.qa_cfs = r.qe_ma > 0 ? r.qe_ma : null;
        const qm = r.qe_monthly ? r.qe_monthly[month] : null;
        r.qe_month_cfs = qm > 0 ? qm : null;
        r.qa_sanitized = false;
    };
    const ref = rows.filter((r) => Number(r.divergence) !== 2 && spec(r) !== null).map(spec).sort((a, b) => a - b);
    if (ref.length < Math.max(10, rows.length * 0.2)) {
        rows.forEach(raw);
        return { n: 0, medianSpec: null, nDiv: 0 };
    }
    const med = ref[ref.length >> 1];
    let n = 0, nDiv = 0, nNone = 0;
    for (const r of rows) {
        const sp = spec(r);
        if (!(r.drainage_area_km2 > 0) || (sp !== null && sp >= minRatio * med)) {
            raw(r);
            continue;
        }
        const qa = med * r.drainage_area_km2;
        const k = r.qe_ma > 0 ? qa / r.qe_ma : null;
        const qm = r.qe_monthly ? r.qe_monthly[month] : null;
        r.qa_cfs = qa;
        r.qe_month_cfs = (k !== null && qm > 0) ? qm * k : qa;
        r.qa_sanitized = true;
        n++;
        if (Number(r.divergence) === 2)
            nDiv++;
        if (sp === null)
            nNone++;
    }
    if (n) {
        log(`  EROM Qa sanitized: ${n}/${rows.length} rows (${nDiv} divergence=2, ${nNone} no EROM) -- `
            + `specific flow < ${minRatio} x trace median ${med.toFixed(4)} cfs/km2; Qa := median x DA`);
    }
    return { n, medianSpec: med, nDiv };
}
function computeTrace(data, config = {}) {
    const cfg = Object.assign(Object.assign({}, DEFAULT_CONFIG), config);
    const log = cfg.verbose ? (...a) => console.log(...a) : () => { };
    const { comid, riverName, rows, gd, siteSets, receptorSets } = data;
    const n = rows.length;
    // 5. discharge: interpolate along trace
    // month for EROM lookups: as_of month if pinned, else current
    const eromMonth = data.asOf && data.asOf !== "live"
        ? parseInt(data.asOf.slice(5, 7), 10)
        : new Date().getMonth() + 1;
    // 5a. side-channel guard on EROM before anything reads it (v1.12)
    const qaSan = sanitizeEromQa(rows, eromMonth, cfg.jobsonQaMinSpecificRatio, log);
    let qMethod, qConfidence;
    const anchored = gd.some((g) => g.upstream_anchor);
    let qInterpUsed = null;
    if (gd.length >= 2) {
        const daQ = cfg.qInterp === "drainage-area" ? daWeightedQ(gd) : null;
        if (daQ) {
            // interpolate on the running-max DA: ArtificialPath/divergence reaches can
            // carry 0/dipping totdasqkm, which must not crater Q mid-trace
            if (daQ.kept.length < gd.length)
                log(`  DA interp: dropped ${gd.length - daQ.kept.length} gauge(s) with non-monotonic NWIS DA`);
            let runMax = 0;
            for (const r of rows) {
                runMax = Math.max(runMax, r.drainage_area_sqmi);
                r.Q_cfs = Math.max(daQ.q(runMax), 1.0);
            }
            qMethod = anchored ? "gauge-DA-interpolation+upstream-anchor" : "gauge-DA-interpolation";
            qInterpUsed = "drainage-area";
        }
        else {
            if (cfg.qInterp === "drainage-area")
                log("  DA interp unavailable (<2 monotonic gauge DAs) — falling back to distance interpolation");
            const fQ = interpClamped(gd.map((g) => g.trace_dist), gd.map((g) => g.discharge));
            for (const r of rows)
                r.Q_cfs = Math.max(fQ(r.cum_dist), 1.0);
            qMethod = anchored ? "gauge-interpolation+upstream-anchor" : "gauge-interpolation";
            qInterpUsed = "distance";
        }
        qConfidence = "HIGH";
    }
    else if (gd.length === 1) {
        const g = gd[0];
        for (const r of rows) {
            r.Q_cfs = Math.max(g.discharge * (r.drainage_area_sqmi / g.drainage_area), 1.0);
        }
        qMethod = anchored ? "upstream-anchor-DA-ratio" : "single-gauge-DA-ratio";
        qConfidence = "MEDIUM";
        log("  1 gauge: scaling by drainage-area ratio");
    }
    else {
        // EROM per-reach monthly modeled flow (gauge-adjusted; captures seasonal
        // yield — Montana June vs September differs ~5x) before the flat constant
        const eromOk = rows.filter((r) => r.qe_month_cfs > 0).length;
        if (eromOk >= rows.length * 0.8) {
            for (const r of rows) {
                const qe = r.qe_month_cfs; // sanitized (v1.12): side channels carry the main-stem yield
                r.Q_cfs = Math.max(qe > 0 ? qe : r.drainage_area_sqmi * 2.0, 1.0);
            }
            qMethod = `erom-monthly (month ${eromMonth})`;
            qConfidence = "MODERATE — modeled flow, no live gauge";
            log(`  NO gauges: EROM monthly modeled flow (month ${eromMonth}, ${eromOk}/${rows.length} reaches)`);
        }
        else {
            for (const r of rows)
                r.Q_cfs = Math.max(r.drainage_area_sqmi * 2.0, 1.0);
            qMethod = "drainage-area-constant";
            qConfidence = "LOW CONFIDENCE — NO GAUGE";
            log("  NO gauges, no EROM: Q ~ 2 cfs per sq mi drainage — LOW CONFIDENCE");
        }
    }
    // 4. Manning's depth per point (formula fallback), V = Q/A, safety factor.
    // Corridor rows may carry an authored depth_override (surveyed/charted
    // depth — e.g. tidal reaches where an energy slope is meaningless).
    const CFS_TO_M3S = Math.pow(3.281, 3);
    let ok = 0;
    for (const r of rows) {
        r.Q_m3s = r.Q_cfs / CFS_TO_M3S;
        const depthFormula = estimateGeometryPayton(r.drainage_area_sqmi)[1];
        if (r.depth_override > 0) {
            r.depth = r.depth_override;
            ok++;
            r.area = r.width_final * r.depth;
            r.velocity = (r.Q_m3s / r.area) * cfg.safetyFactor;
            continue;
        }
        const dm = calculateDepthManning(r.Q_m3s, r.width_final, r.slope, cfg.manningN);
        if (dm !== null && dm > 0.1 && dm < 20) {
            r.depth = dm;
            ok++;
        }
        else
            r.depth = depthFormula;
        r.area = r.width_final * r.depth;
        r.velocity = (r.Q_m3s / r.area) * cfg.safetyFactor;
    }
    log(`  Manning's depth: ${ok}/${n} points (${Math.round((100 * ok) / n)}%)`);
    // 5. impoundment rule: flowline passes through a LakePond/Reservoir waterbody
    // (minus known REMOVED dams whose waterbody flags linger in NHDPlus)
    const excluded = excludedImpoundments(cfg);
    let stopIdx = null, runM = 0.0;
    for (let i = 0; i < rows.length; i++) {
        const imp = (rows[i].wbareatype === "LakePond" || rows[i].wbareatype === "Reservoir") &&
            !excluded.has(rows[i].comid);
        rows[i].impounded = imp;
        if (imp) {
            runM += rows[i].distance;
            if (runM >= cfg.impoundStopKm * 1000) {
                stopIdx = i;
                break;
            }
        }
        else
            runM = 0.0;
    }
    let impoundNote = null;
    let df = rows;
    if (stopIdx !== null) {
        const name = rows[stopIdx].gnis_name || "impoundment";
        impoundNote =
            `Trace reaches an impounded reach (${name}) at ` +
                `${(rows[stopIdx].cum_dist / 1000).toFixed(1)} km — travel time beyond ` +
                `this point is NOT modeled (reservoir transit).`;
        df = rows.slice(0, stopIdx + 1);
        log(`  IMPOUNDMENT STOP: ${impoundNote}`);
    }
    // 6. travel time, cutoff, hourly markers
    const jobson = cfg.timingModel === "jobson";
    const CFS = Math.pow(3.281, 3);
    let cumT = 0.0, tPeak = 0.0, tFast = 0.0, jobsonDegraded = 0;
    for (const r of df) {
        r.seg_time = r.distance / r.velocity;
        cumT += r.seg_time;
        r.cum_time = cumT / 3600; // hydraulic (x safety) — always computed; feeds legacy mode
        if (jobson) {
            const daM2 = (r.drainage_area_km2 || 0) * 1e6;
            const QaM3s = r.qa_cfs > 0 ? r.qa_cfs / CFS : null; // sanitized EROM Qa (v1.12)
            const jv = QaM3s ? jobsonVelocities(daM2, r.Q_m3s, QaM3s, r.slope) : null;
            let vp, vmp, qPrime;
            if (jv) {
                ({ vp, vmp, qPrime } = jv);
            }
            else {
                vp = r.velocity / cfg.safetyFactor;
                vmp = vp * 2;
                qPrime = 1;
                jobsonDegraded++;
            }
            tPeak += r.distance / vp;
            tFast += r.distance / vmp;
            r.t_peak = tPeak / 3600;
            r.t_lead = 0.890 * r.t_peak; // eq 18 — most probable first arrival
            r.t_lead_min = 0.890 * (tFast / 3600); // 99% envelope — earliest credible arrival
            const td10 = jobsonPassageHours(r.t_peak, qPrime);
            r.t_clear = td10 !== null ? r.t_lead + td10 : null; // 10%-of-peak trailing edge
        }
    }
    if (jobson && jobsonDegraded)
        log(`  Jobson: ${jobsonDegraded} points lacked EROM Qa (hydraulic fallback)`);
    const timeOf = (r) => (jobson ? r.t_lead : r.cum_time);
    // 6b. tidal corridor override (v1.8): rows flagged tidal get FIRST-PASSAGE
    // times from a 1-D oscillating front (net drift + predicted tide) instead of
    // steady integration. Net velocity comes from the steady time GRADIENT, so
    // it inherits safety-factor/Jobson semantics for either timing model.
    let tidalApplied = null;
    if (data.tidal && data.tidal.series.length) {
        const i0 = df.findIndex((r) => r.tidal);
        if (i0 !== -1 && df.length > 1) {
            const td = data.tidal;
            const gradVel = (tField) => {
                var _c;
                const dist = df.map((r) => r.cum_dist);
                const segV = new Array(df.length).fill(0.1);
                for (let i = 1; i < df.length; i++) {
                    const dt = (df[i][tField] - df[i - 1][tField]) * 3600;
                    segV[i] = dt > 0 ? df[i].distance / dt : segV[i - 1];
                }
                segV[0] = (_c = segV[1]) !== null && _c !== void 0 ? _c : 0.1;
                return (s) => {
                    if (s <= dist[0])
                        return segV[0];
                    if (s >= dist[dist.length - 1])
                        return segV[segV.length - 1];
                    let lo = 0, hi = dist.length - 1;
                    while (hi - lo > 1) {
                        const m = (lo + hi) >> 1;
                        if (dist[m] <= s)
                            lo = m;
                        else
                            hi = m;
                    }
                    return segV[lo + 1];
                };
            };
            const uAt = (shiftMin, scale) => (hr) => {
                const [u] = owWindAt(td.series, td.t0Ms + (hr * 60 + shiftMin) * 60e3);
                return u * scale;
            };
            const tMain = jobson ? "t_lead" : "cum_time";
            const entryHr = i0 > 0 ? df[i0 - 1][tMain] : 0;
            const times = tidalFrontTimes(df, i0, entryHr, gradVel(tMain), uAt(0, 1), cfg.maxHours);
            // earliest-credible envelope: tide phase advanced by the authored
            // uncertainty + 10% amplitude, entered at the fast river time
            const entryFastHr = i0 > 0 ? (jobson ? df[i0 - 1].t_lead_min : df[i0 - 1].cum_time) : 0;
            const vFast = jobson ? gradVel("t_lead_min") : gradVel("cum_time");
            const timesFast = tidalFrontTimes(df, i0, entryFastHr, vFast, uAt(td.phase_uncert_min, 1.1), cfg.maxHours);
            for (let k = i0; k < df.length; k++) {
                df[k].cum_time = times[k];
                if (jobson) {
                    df[k].t_peak = times[k];
                    df[k].t_lead = times[k];
                    df[k].t_lead_min = Math.min(timesFast[k], times[k]);
                    df[k].t_clear = null; // Jobson passage regressions don't apply to tidal reaches
                }
            }
            tidalApplied = {
                station_code: td.station_code, station_name: td.station_name,
                u_max_ms: td.u_max_ms, phase_lag_min: td.phase_lag_min,
                phase_uncert_min: td.phase_uncert_min, source: td.source,
                tide_points: td.series.length, entry_hr: Math.round(entryHr * 100) / 100,
                rows_tidal: df.length - i0,
            };
            log(`  TIDAL: front integration from row ${i0} (entry ${entryHr.toFixed(2)} h), ` +
                `${td.station_name} u_max ${td.u_max_ms} m/s`);
        }
    }
    // where + when the plume enters the impoundment — seeds the open-water
    // continuation (v1.7). Timing fields exist on rows[stopIdx] because df was
    // sliced from rows (shared references) before the time cutoff below.
    let impoundStopPoint = null;
    if (stopIdx !== null) {
        const sr = rows[stopIdx];
        const etaStop = timeOf(sr);
        if (etaStop !== undefined && etaStop < cfg.maxHours) {
            impoundStopPoint = {
                lat: sr.lat, lon: sr.lon,
                eta_hr: Math.round(etaStop * 100) / 100,
                name: sr.gnis_name || "impoundment",
            };
        }
    }
    // v1.9: river ends at tidewater (terminal estuary/sea polygon) and the
    // plume gets there inside the window -> seed the open-water continuation
    // exactly like a reservoir stop. Impoundment stop wins if both apply.
    let coastalStopPoint = null;
    let coastalNote = null;
    if (!impoundStopPoint && data.terminalWater && df.length) {
        const tr = df[df.length - 1];
        const etaEnd = timeOf(tr);
        if (etaEnd !== undefined && etaEnd < cfg.maxHours) {
            const marine = isCoastalBody(data.terminalWater);
            const wbName = data.terminalWater.name || (marine ? "tidewater" : "open water");
            coastalStopPoint = {
                lat: tr.lat, lon: tr.lon,
                eta_hr: Math.round(etaEnd * 100) / 100,
                name: wbName,
                coastal: marine,
            };
            const kind = marine ? "tidewater" : "open water";
            coastalNote =
                `Trace reaches ${kind}${wbName !== kind ? ` (${wbName})` : ""} at ` +
                    `${(tr.cum_dist / 1000).toFixed(1)} km — continuing as ` +
                    (marine
                        ? `coastal open-water drift (wind + tidal currents where available).`
                        : `open-water wind drift.`) +
                    (data.terminalWater.gap_m > 250
                        ? ` Entry crosses ~${(data.terminalWater.gap_m / 1000).toFixed(1)} km of unnetworked delta/flats (transit not modeled).`
                        : "");
            log(`  COASTAL STOP: ${coastalNote}`);
        }
    }
    df = df.filter((r) => timeOf(r) < cfg.maxHours);
    const maxCumTime = df.length ? timeOf(df[df.length - 1]) : 0;
    const nearestRow = (field, target) => {
        let bestD = Infinity, i = 0;
        for (let k = 0; k < df.length; k++) {
            const d = Math.abs(df[k][field] - target);
            if (d < bestD) {
                bestD = d;
                i = k;
            } // first occurrence of min (pandas idxmin)
        }
        return i;
    };
    const hourly = [];
    for (let hour = 1; hour <= cfg.maxHours; hour++) {
        if (maxCumTime < hour && Math.abs(maxCumTime - hour) > 0.5)
            break;
        const i = nearestRow(jobson ? "t_lead" : "cum_time", hour);
        const h = {
            hour,
            lat: df[i].lat, lon: df[i].lon,
            cum_dist_km: df[i].cum_dist / 1000,
            velocity_mph: df[i].velocity * 2.23694,
        };
        if (jobson) {
            // band at this hour: bulk (peak) position .. farthest credible (99% leading)
            const iPeak = nearestRow("t_peak", hour);
            const iFar = nearestRow("t_lead_min", hour);
            h.band = {
                peak: { i: iPeak, lat: df[iPeak].lat, lon: df[iPeak].lon, cum_dist_km: df[iPeak].cum_dist / 1000 },
                fastest: { i: iFar, lat: df[iFar].lat, lon: df[iFar].lon, cum_dist_km: df[iFar].cum_dist / 1000 },
            };
        }
        hourly.push(h);
    }
    // 7. site ETAs + receptor warnings (nearest trace point within buffer);
    // features were pre-fetched into data.siteSets/receptorSets
    function proximity(set) {
        var _c;
        const feats = set.feats; // [{name, lat, lon, ...extra}]
        const buf = (_c = set.buffer_m) !== null && _c !== void 0 ? _c : 400;
        const out = [];
        for (const f of feats) {
            if (f.lat === undefined || f.lon === undefined)
                continue;
            let bestD = Infinity, i = 0;
            for (let k = 0; k < df.length; k++) {
                const d = haversineM(df[k].lat, df[k].lon, f.lat, f.lon);
                if (d < bestD) {
                    bestD = d;
                    i = k;
                }
            }
            if (bestD <= buf) {
                const { lat: _a, lon: _b } = f, rest = __rest(f, ["lat", "lon"]);
                const row = Object.assign(Object.assign({}, rest), { eta_hr: Math.round(timeOf(df[i]) * 100) / 100, dist_km: Math.round((df[i].cum_dist / 1000) * 10) / 10, offset_m: Math.round(bestD), 
                    // modeled hydraulics at the site's trace point — feeds boom sizing
                    river_width_m: Math.round(df[i].width_final * 10) / 10, velocity_ms: Math.round(df[i].velocity * 1000) / 1000, depth_m: Math.round(df[i].depth * 100) / 100 });
                if (jobson) {
                    row.eta_early_hr = Math.round(df[i].t_lead_min * 100) / 100;
                    row.eta_peak_hr = Math.round(df[i].t_peak * 100) / 100;
                    row.clear_hr = df[i].t_clear !== null ? Math.round(df[i].t_clear * 100) / 100 : null;
                }
                out.push(row);
            }
        }
        out.sort((a, b) => a.eta_hr - b.eta_hr);
        return out;
    }
    const sites = [];
    for (const s of siteSets || [])
        sites.push(...proximity(s));
    sites.sort((a, b) => a.eta_hr - b.eta_hr);
    const warnings = [impoundNote, coastalNote].filter(Boolean);
    if (tidalApplied) {
        warnings.unshift(`Tidal reach MODELED with predicted tide at ${tidalApplied.station_name} ` +
            `(authored amplitude ${tidalApplied.u_max_ms} m/s): ETAs are FIRST ARRIVAL of an oscillating ` +
            `front — product re-crosses sites on later cycles; phase uncertainty ±${tidalApplied.phase_uncert_min} min.`);
    }
    // corridor mode: authored warnings (tidal reach, no-live-gauge, arm splits)
    // + downgrade confidence when any flow input is a historical median
    if (gd.some((g) => g.q_source === "monthly-median") && qConfidence === "HIGH") {
        qConfidence = "MODERATE — includes historical-median flow (no live gauge)";
    }
    for (const w of data.corridorWarnings || [])
        warnings.push(w);
    if (data.nhd_mirror_note)
        warnings.push(data.nhd_mirror_note);
    if (qConfidence !== "HIGH")
        warnings.unshift(`Flow estimate: ${qConfidence} (${qMethod})`);
    if (data.gauge_note)
        warnings.unshift(data.gauge_note);
    {
        const statG = gd.filter((g) => g.q_source === "stat-p50");
        if (statG.length) {
            warnings.unshift(`Gauge feed down: ${statG.map((g) => g.station_id).join(", ")} using ` +
                `period-of-record MEDIAN flow for this date — NOT live conditions`);
        }
    }
    for (const s of receptorSets || []) {
        for (const r of proximity(s)) {
            warnings.push(`Receptor '${r.name}' ~${r.offset_m} m off trace at hr ${r.eta_hr} (${r.dist_km} km downstream)`);
        }
    }
    const distanceKm = df.length ? df[df.length - 1].cum_dist / 1000 : 0;
    const avgVel = df.length ? df.reduce((s, r) => s + r.velocity, 0) / df.length : 0;
    const glowMatched = rows.filter((r) => r.width_m > 0).length;
    const braidedN = rows.filter((r) => r.braided).length;
    // provenance — enough to reconstruct any output in an after-action review
    const runRecord = {
        engine_version: ENGINE_VERSION,
        generated_at: new Date().toISOString(),
        data_fetched_at: data.fetchedAt || null,
        spill_point: { lat: data.lat, lon: data.lon },
        snap: { comid, river: riverName, snapped_from_m: data.snapDistM !== undefined ? Math.round(data.snapDistM || 0) : null,
            alternative: data.snapAlt || null },
        channel_reroutes: data.reroutes || [],
        timing_model: cfg.timingModel,
        safety_factor: cfg.safetyFactor,
        max_hours: cfg.maxHours,
        as_of: data.asOf || "live",
        q_method: qMethod,
        q_confidence: qConfidence,
        q_interp: qInterpUsed,
        gauges: gd.map((g) => (Object.assign({ station_id: g.station_id, name: g.name, discharge_cfs: g.discharge, trace_km: Math.round(g.trace_dist / 100) / 10, q_source: g.q_source || "iv" }, (g.upstream_anchor ? {
            upstream_anchor: true,
            anchor_gauge_q_cfs: g.anchor_gauge_q_cfs,
            anchor_gauge_da_sqmi: g.anchor_gauge_da_sqmi,
            anchor_upstream_km: g.anchor_upstream_m !== null ? Math.round(g.anchor_upstream_m / 100) / 10 : null,
        } : {})))),
        erom_month: qMethod.startsWith("erom") ? eromMonth : null,
        width_source: { glow_matched_points: glowMatched, total_points: rows.length, braided_points_formula_width: braidedN },
        jobson_degraded_points: jobson ? jobsonDegraded : null,
        erom_qa_sanitized_points: qaSan.n,
        erom_median_specific_flow_cfs_km2: qaSan.medianSpec,
        impound_exclusions_applied: [...excluded].filter((c) => rows.some((r) => r.comid === c)),
        impound_stop_km: stopIdx !== null ? Math.round(rows[stopIdx].cum_dist / 100) / 10 : null,
        coastal_stop: coastalStopPoint ? Object.assign({}, coastalStopPoint) : null,
        corridor: data.corridorMeta || null,
        tidal: tidalApplied,
    };
    const result = {
        mode: "river",
        river_name: riverName,
        comid,
        as_of: data.asOf || "live",
        safety_factor: cfg.safetyFactor,
        timing_model: cfg.timingModel,
        q_method: qMethod,
        q_confidence: qConfidence,
        gauges_used: gd.map((g) => ({
            station_id: g.station_id, name: g.name,
            discharge: g.discharge, trace_dist: g.trace_dist,
        })),
        distance_km_24h: distanceKm,
        avg_velocity_mph: avgVel * 2.23694,
        impound_stop: impoundNote,
        impound_stop_point: impoundStopPoint,
        coastal_stop_point: coastalStopPoint,
        // polygon for the continuation (delta-gap terminals sit OUTSIDE it — the
        // open-water fetch snaps the entry point in); not part of runRecord
        terminal_waterbody: coastalStopPoint ? data.terminalWater : null,
        hourly,
        sites,
        warnings,
        runRecord,
        trace: df, // full row array for inspection/geojson export
    };
    log(`  RESULT: ${distanceKm.toFixed(1)} km in <= ${cfg.maxHours} h, ` +
        `avg ${result.avg_velocity_mph.toFixed(2)} mph, ${sites.length} sites, ${warnings.length} warnings`);
    return result;
}
/**
 * Which model does a click get? 'open-water' when the point sits inside a
 * lake/reservoir polygon (>= minLakeSqKm) — UNLESS a non-impounded reach is
 * nearby (dam tailraces sit inside reservoir polygons; that click means the
 * river below the dam). Returns { mode, waterbody? } — the waterbody is
 * passed on so the open-water fetch skips a duplicate PIP query.
 */
function resolveTraceMode(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}) {
        const ow = Object.assign(Object.assign({}, DEFAULT_OPENWATER), (config.openWater || {}));
        if (!ow.enabled)
            return { mode: "river" };
        // v1.12.1: the National Map NHD waterbody probe is a DISPATCH hint, not a dependency.
        // hydro.nationalmap.gov answered 504 for hours on 2026-09-23 and every trace click died
        // here before NLDI was even asked. If the probe fails, run the river model (a lake click
        // degrades to a river trace and says so) instead of failing the whole trace.
        const progress = progressFn(config);
        const nhdHits0 = nhdState.mirrorHits;
        progress("Checking whether the spill point is in a lake or estuary (USGS NHD)…");
        let wb;
        try {
            wb = yield queryWaterbody(lat, lon, config);
        }
        catch (e) {
            return { mode: "river", waterbody: null,
                probe_failed: `NHD waterbody probe unavailable (${String(e && e.message || e).slice(0, 90)}); river mode assumed` };
        }
        const source_note = nhdMirrorNote(nhdHits0);
        const lakeHit = wb && isOpenWaterBody(wb) && wb.area_sqkm >= ow.minLakeSqKm;
        // v1.10: large FTYPE 460 river-Area polygons are estuaries in practice on
        // the Great Lakes (St. Louis Bay, Duluth) — same tiebreak below guards
        // ordinary big-river clicks (a live reach within riverOverrideM wins)
        const estuaryHit = !lakeHit && wb && isRiverAreaEstuary(wb, ow);
        if (!lakeHit && !estuaryHit)
            return { mode: "river", source_note };
        const cfg = Object.assign(Object.assign({}, DEFAULT_CONFIG), config);
        try {
            if (yield nearRiverReach(lat, lon, cfg.minStreamOrder, ow.riverOverrideM, excludedImpoundments(cfg))) {
                return { mode: "river", waterbody: wb, source_note };
            }
        }
        catch ( /* tiebreak unavailable → open water (the PIP hit stands) */_c) { /* tiebreak unavailable → open water (the PIP hit stands) */ }
        return { mode: "open-water", waterbody: wb, source_note };
    });
}
function runTrace(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}) {
        const ow = Object.assign(Object.assign({}, DEFAULT_OPENWATER), (config.openWater || {}));
        const disp = yield resolveTraceMode(lat, lon, config);
        if (disp.mode === "open-water")
            return runOpenWater(lat, lon, config, disp.waterbody);
        const data = yield fetchTraceData(lat, lon, config);
        const result = computeTrace(data, config);
        if (disp.probe_failed)
            result.warnings.push(disp.probe_failed);
        if (disp.source_note && !result.warnings.includes(disp.source_note))
            result.warnings.push(disp.source_note);
        if (ow.enabled && ow.continueAtImpoundment && (result.impound_stop_point || result.coastal_stop_point)) {
            try {
                result.open_water = yield runOpenWaterContinuation(result, config);
            }
            catch (e) {
                result.warnings.push(`Open-water continuation unavailable: ${e.message || e}`);
            }
        }
        return result;
    });
}
/**
 * Boom sizing from modeled hydraulics (planning-level, for GRPs that carry no
 * equipment quantities). Standard containment rule: oil entrains under a boom
 * when the flow component normal to it exceeds ~0.35 m/s (0.7 kt), so in
 * faster water the boom is angled with sin(theta) = entrainment/velocity and
 * the required length grows to width/sin(theta). Anchor sets from length.
 * Angles below ~15 deg (v > ~1.35 m/s) are flagged: use cascaded shorter booms.
 */
function estimateBoomNeeds(widthM, velocityMs, opts = {}) {
    var _c, _d, _e;
    const entrain = (_c = opts.entrainmentMs) !== null && _c !== void 0 ? _c : 0.35;
    const reservePct = (_d = opts.reservePct) !== null && _d !== void 0 ? _d : 20;
    const anchorSpacingFt = (_e = opts.anchorSpacingFt) !== null && _e !== void 0 ? _e : 100;
    if (!(widthM > 0) || !(velocityMs >= 0))
        return null;
    const sinTheta = velocityMs > entrain ? entrain / velocityMs : 1;
    const angleDeg = (Math.asin(sinTheta) * 180) / Math.PI;
    const lengthFt = (widthM / sinTheta) * 3.28084 * (1 + reservePct / 100);
    const boomFt = Math.ceil(lengthFt / 50) * 50; // round up to 50-ft sticks
    const anchors = Math.max(2, Math.ceil(boomFt / anchorSpacingFt) + 1);
    return {
        boom_ft: boomFt,
        boom_angle_deg: Math.round(angleDeg),
        anchors,
        deflection: velocityMs > entrain,
        cascade_advised: angleDeg < 15, // too fast for a single sweep — cascade booms
    };
}
/** Trace line + hourly markers as a GeoJSON FeatureCollection (widget preview). */
function toGeoJson(result) {
    const df = result.trace;
    const fc = {
        type: "FeatureCollection",
        features: [
            {
                type: "Feature",
                properties: {
                    kind: "trace", river: result.river_name,
                    distance_km_24h: result.distance_km_24h,
                },
                geometry: {
                    type: "LineString",
                    coordinates: df.map((r) => [
                        Math.round(r.lon * 1e6) / 1e6, Math.round(r.lat * 1e6) / 1e6,
                    ]),
                },
            },
        ],
    };
    for (const h of result.hourly) {
        fc.features.push({
            type: "Feature",
            properties: { kind: "hour", hour: h.hour, cum_dist_km: h.cum_dist_km, velocity_mph: h.velocity_mph },
            geometry: {
                type: "Point",
                coordinates: [Math.round(h.lon * 1e6) / 1e6, Math.round(h.lat * 1e6) / 1e6],
            },
        });
    }
    if (result.open_water) {
        fc.features.push(...toOpenWaterGeoJson(result.open_water).features);
    }
    return fc;
}
// =========================================================================
// OPEN-WATER MODE (v1.7) — lakes & reservoirs
//
// GNOME-style Lagrangian particle transport (NOAA Tech Doc NOS OR&R 40,
// public domain; algorithms validated against its closed forms in
// openwater-spike/test_core.mjs — 18/18). Wind-drift only: for reservoirs
// with no operational current model this IS accepted responder practice
// (the "3% of wind toward the downwind shore" rule, done properly with an
// hourly forecast + minimum-regret uncertainty set).
//
// Gotchas honored (spike findings):
//   1. explicit windage persistence and GNOME's App. C sqrt(persist/dt)
//      range rescale DOUBLE-COUNT — rescale only when dt > persistence
//   2. NHD MapServer field names are UPPERCASE (GNIS_NAME, AREASQKM, FTYPE)
//   3. waterbody query needs maxAllowableOffset (~30 m) or Flathead-size
//      polygons return thousands of vertices; MultiPolygon rings flattened
//      (islands beach particles too)
//   4. refloatHalfLifeHr <= 0 would mean INSTANT refloat — treated as "off"
// =========================================================================
const NHD_WATERBODY_URL = "https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/12/query";
// marine water (SeaOcean 445, some estuaries) lives in the NHD *Area* layer,
// not Waterbody — e.g. Bellingham Bay is only in layer 9 ("Puget Sound")
const NHD_AREA_URL = "https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/9/query";
// ---- v1.12.2: National Map NHD access — budget, breaker, NHDPlus MR mirror ----
//
// hydro.nationalmap.gov is the only host the engine talks to besides
// api.water.usgs.gov, and it is the one that fails: the map-service root still
// answers while its query workers hang (HTTP 000) or 504 for hours (2026-09-23,
// 2026-10-09, 2026-10-13). Every polygon query used to inherit getJson's
// 3 x 90 s budget, so a dispatch HINT could cost 4.5 minutes and a river trace
// makes up to five such probes. Now each National Map call gets NHD_TIMEOUT_MS
// (one try); on failure the host is marked down for NHD_BREAKER_MS so later
// probes skip it, and the same query runs against the NHDPlus MR mirror on the
// USGS geoserver (wmadata:nhdwaterbody / wmadata:nhdarea) — the host NLDI
// already lives on, so this adds no new point of failure. MR shorelines are
// coarser (1:100k vs HR) and marine FTYPEs come back as strings (SeaOcean,
// BayInlet, Estuary); the ftype predicates accept both forms and mirror
// features are normalized to the HR property names, so every downstream reader
// is unchanged. Results carry an nhd_mirror_note warning whenever the mirror
// answered. The primary is still preferred when healthy, so golden and
// open-water fixtures are unaffected unless the National Map is actually down.
const NHD_TIMEOUT_MS = 15000;
const NHD_BREAKER_MS = 5 * 60 * 1000;
const NHD_LAYER = {
    waterbody: { url: NHD_WATERBODY_URL, mirror: "wmadata:nhdwaterbody" },
    area: { url: NHD_AREA_URL, mirror: "wmadata:nhdarea" },
};
// HR MapServer FTYPE codes -> NHDPlus MR ftype strings
const NHD_FTYPE_NAMES = {
    390: ["LakePond"], 436: ["Reservoir"], 445: ["SeaOcean", "BayInlet"],
    493: ["Estuary"], 460: ["StreamRiver"],
};
const nhdState = { downUntil: 0, lastError: null, mirrorHits: 0 };
/** Breaker / mirror state for diagnostics (widget status, worker logs). */
function nhdStatus() {
    return { breakerOpen: Date.now() < nhdState.downUntil, downUntil: nhdState.downUntil,
        lastError: nhdState.lastError, mirrorHits: nhdState.mirrorHits };
}
/** Make the next National Map call try the primary again (tests, manual retry). */
function resetNhdBreaker() { nhdState.downUntil = 0; nhdState.lastError = null; }
/** Warning text when the mirror answered since `sinceHits`, else null. */
function nhdMirrorNote(sinceHits) {
    if (nhdState.mirrorHits <= sinceHits)
        return null;
    return `USGS National Map NHD unavailable (${nhdState.lastError || "no response"}) — ` +
        `lake/estuary polygons came from the NHDPlus MR mirror (USGS geoserver): coarser shorelines, ` +
        `some names may differ. Re-run once USGS recovers if an open-water result matters.`;
}
/** One NHD polygon query, primary then mirror. q = { pip: [lat, lon] } or
 *  { env: [lat0, lon0, lat1, lon1] }; ftypes = HR FTYPE codes, or null for all.
 *  Returns { features, source } with properties normalized to the HR names
 *  (GNIS_NAME, AREASQKM, FTYPE, PERMANENT_IDENTIFIER) whichever source answered. */
function nhdFeatures(layer_1, q_1) {
    return __awaiter(this, arguments, void 0, function* (layer, q, ftypes = null, progress = () => { }) {
        const L = NHD_LAYER[layer];
        if (Date.now() >= nhdState.downUntil) {
            try {
                const params = {
                    geometry: q.pip
                        ? `${q.pip[1]},${q.pip[0]}`
                        : JSON.stringify({ xmin: q.env[1], ymin: q.env[0], xmax: q.env[3], ymax: q.env[2],
                            spatialReference: { wkid: 4326 } }),
                    geometryType: q.pip ? "esriGeometryPoint" : "esriGeometryEnvelope",
                    inSR: "4326",
                    spatialRel: "esriSpatialRelIntersects",
                    // PERMANENT_IDENTIFIER (v1.11) identifies the polygon for domain de-duping
                    outFields: "GNIS_NAME,AREASQKM,FTYPE,PERMANENT_IDENTIFIER", // UPPERCASE on this layer
                    returnGeometry: "true",
                    maxAllowableOffset: "0.0003",
                    f: "geojson",
                };
                if (ftypes && ftypes.length)
                    params.where = `FTYPE IN (${ftypes.join(", ")})`;
                const j = yield getJson(L.url, { params, tries: 1, timeoutMs: NHD_TIMEOUT_MS });
                // ArcGIS reports query-worker failures as HTTP 200 + {error} — that is an outage too
                if (j && j.error)
                    throw new Error(`NHD ${j.error.code || ""} ${j.error.message || "query error"}`.trim());
                return { features: j.features || [], source: "nhd" };
            }
            catch (e) {
                nhdState.downUntil = Date.now() + NHD_BREAKER_MS;
                const msg = String(e && e.message || e);
                nhdState.lastError = /AbortError|aborted/i.test(msg)
                    ? `no response within ${NHD_TIMEOUT_MS / 1000} s`
                    : msg.replace(/^https?:\S+ failed after \d+ tries: /, "").slice(0, 100);
                progress("USGS National Map NHD is not responding — switching to the NHDPlus mirror…");
            }
        }
        const cql = [q.pip
                ? `INTERSECTS(the_geom, POINT(${q.pip[0]} ${q.pip[1]}))` // lat lon — gotcha 1 axis order
                : `BBOX(the_geom, ${q.env[0]}, ${q.env[1]}, ${q.env[2]}, ${q.env[3]})`];
        if (ftypes && ftypes.length) {
            const names = ftypes.flatMap((c) => NHD_FTYPE_NAMES[c] || []);
            cql.push(`ftype IN (${names.map((n) => `'${n}'`).join(", ")})`);
        }
        const j = yield getJson(GEOSERVER, {
            data: {
                service: "WFS", version: "2.0.0", request: "GetFeature", typeName: L.mirror,
                outputFormat: "application/json", cql_filter: cql.join(" AND "),
                propertyName: "comid,gnis_name,areasqkm,ftype,the_geom",
            },
            tries: 2, timeoutMs: 30000,
        });
        nhdState.mirrorHits++;
        const features = (j.features || []).map((f) => {
            var _c, _d;
            const p = f.properties || {};
            const name = String(p.gnis_name || "").trim();
            return Object.assign(Object.assign({}, f), { properties: {
                    GNIS_NAME: name || null, AREASQKM: (_c = p.areasqkm) !== null && _c !== void 0 ? _c : null, FTYPE: (_d = p.ftype) !== null && _d !== void 0 ? _d : null,
                    PERMANENT_IDENTIFIER: p.comid != null ? `mr:${p.comid}` : null
                } });
        });
        return { features, source: "mirror" };
    });
}
const OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast";
const M_PER_DEG_LAT = 111120.00024; // GNOME Tech Doc §4
// NHD FType: 390 LakePond, 436 Reservoir, 493 Estuary, 445 SeaOcean (numeric
// on the MapServer; accept the string forms for robustness). Estuary/SeaOcean
// = coastal — the particle model adds a blended tidal-current field (Tier 3).
function isOpenWaterBody(wb) {
    const f = wb && wb.ftype;
    return f === 390 || f === 436 || f === 493 || f === 445 ||
        f === "LakePond" || f === "Reservoir" || f === "Estuary" || f === "SeaOcean" || f === "BayInlet";
}
function isCoastalBody(wb) {
    const f = wb && wb.ftype;
    return f === 493 || f === 445 || f === "Estuary" || f === "SeaOcean" || f === "BayInlet";
}
/** v1.10: large FTYPE 460 "StreamRiver" Area polygons act as estuaries on the
 *  Great Lakes — Duluth's St. Louis Bay estuary has NO Waterbody polygon, only
 *  an unnamed 30 km² river-Area polygon. Eligible for open-water treatment
 *  when bigger than ow.riverAreaDispatchSqKm (0 disables). */
function isRiverAreaEstuary(wb, ow) {
    const f = wb && wb.ftype;
    return (f === 460 || f === "StreamRiver") &&
        ow.riverAreaDispatchSqKm > 0 && wb.area_sqkm >= ow.riverAreaDispatchSqKm;
}
/** Is this waterbody big enough / marine enough to run the particle model in?
 *  v1.11: shared by the terminal-water probe (fetchTraceData) and the
 *  continuation rescue (fetchOpenWaterData), which previously accepted ANY
 *  polygon — a phantom dam then produced a 1,000-particle plume inside a
 *  0.14 km² river-Area sliver on the Elwha. A river channel is not open water. */
function acceptsOpenWater(wb, ow) {
    return !!wb && (isCoastalBody(wb) ||
        (isOpenWaterBody(wb) && (wb.area_sqkm || 0) >= ow.minLakeSqKm) ||
        isRiverAreaEstuary(wb, ow));
}
/**
 * Nearest flowline reach within radiusM (wbareatype included) — dispatch
 * tiebreak: NHD reservoir polygons extend over dam tailraces, and a click
 * there means the RIVER below, not the pool (caught live at American Falls:
 * the reservoir polygon contains the tailrace at 42.7803,-112.8767).
 */
function nearRiverReach(lat_1, lon_1, minOrder_1, radiusM_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, minOrder, radiusM, excluded = null) {
        var _c;
        const box = radiusM / 111000; // degrees, generous at these latitudes
        const j = yield getJson(GEOSERVER, {
            data: {
                service: "WFS", version: "2.0.0", request: "GetFeature",
                typeName: "wmadata:nhdflowline_network", outputFormat: "application/json",
                cql_filter: `streamorde >= ${minOrder} AND BBOX(the_geom,` +
                    `${lat - box},${lon - box},${lat + box},${lon + box})`, // lat,lon axis order
                count: "50",
            },
        });
        // nearest NON-impounded reach: at a dam both the pool's LakePond reach and
        // the free-flowing reach below are close — any free-flowing reach in radius
        // means the click is river context (mid-pool has only the LakePond
        // ArtificialPath nearby). A tributary mouth flipping to river mode is fine:
        // the trace impound-stops into the lake immediately and continues as
        // open water anyway.
        let best = null, bestD = Infinity;
        for (const f of j.features || []) {
            const wba = f.properties.wbareatype;
            // v1.11: a reach flagged impounded by a REMOVED dam is free-flowing in
            // reality, so it must count as river context here too — otherwise a click
            // on a drained pool whose NHD polygon is still published (Klamath: Iron
            // Gate, Copco) dispatches open water on a now free-flowing river.
            const removed = excluded && excluded.has(Number(f.properties.comid));
            if ((wba === "LakePond" || wba === "Reservoir") && !removed)
                continue;
            const g = f.geometry;
            const paths = g.type === "LineString" ? [g.coordinates] : g.coordinates;
            for (const path of paths)
                for (const p of path) {
                    const d = haversineM(lat, lon, p[1], p[0]);
                    if (d < bestD) {
                        bestD = d;
                        best = f.properties;
                    }
                }
        }
        if (best === null || bestD > radiusM)
            return null;
        return { dist_m: bestD, wbareatype: (_c = best.wbareatype) !== null && _c !== void 0 ? _c : null, comid: Number(best.comid) };
    });
}
/** Containing NHD waterbody at a point, or null. Geometry simplified to ~30 m.
 *  Falls back to the NHD *Area* layer for MARINE water (FTYPE 445/493) and
 *  river-Area polygons (460) — large marine bodies (Bellingham Bay, Admiralty
 *  Inlet) are often absent from the Waterbody layer, and Great Lakes estuaries
 *  (St. Louis Bay, Duluth) exist ONLY as unnamed 460 Area polygons. Callers
 *  gate on ftype/area (isOpenWaterBody / isRiverAreaEstuary), so returning a
 *  460 here cannot flip ordinary river clicks to open water by itself. */
function queryWaterbody(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}) {
        const progress = progressFn(config);
        let f = (yield nhdFeatures("waterbody", { pip: [lat, lon] }, null, progress)).features[0];
        if (!f) {
            const r = yield nhdFeatures("area", { pip: [lat, lon] }, [445, 493, 460], progress).catch(() => null);
            f = r && r.features[0];
        }
        // marine slivers at river mouths are commonly unnamed in NHD — a coastal
        // ftype without a GNIS name reads better as "tidewater" than "unnamed"
        return parseWaterFeature(f);
    });
}
/** Even-odd point-in-rings test (rings are [lon,lat] GeoJSON coordinates). */
function pointInRings(rings, lat, lon) {
    let inside = false;
    for (const ring of rings || []) {
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            const [xi, yi] = ring[i], [xj, yj] = ring[j];
            if ((yi > lat) !== (yj > lat) &&
                lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)
                inside = !inside;
        }
    }
    return inside;
}
/** Nearest point on any ring segment to (lat,lon) in a local-meters frame. */
function nearestOnRings(rings, lat, lon) {
    const mLat = 111320, mLon = 111320 * Math.cos((lat * Math.PI) / 180);
    let best = null, bestD = Infinity;
    for (const ring of rings || []) {
        for (let i = 0; i + 1 < ring.length; i++) {
            const ax = (ring[i][0] - lon) * mLon, ay = (ring[i][1] - lat) * mLat;
            const bx = (ring[i + 1][0] - lon) * mLon, by = (ring[i + 1][1] - lat) * mLat;
            const dx = bx - ax, dy = by - ay;
            const L2 = dx * dx + dy * dy;
            const t = L2 > 0 ? Math.max(0, Math.min(1, (-ax * dx - ay * dy) / L2)) : 0;
            const px = ax + t * dx, py = ay + t * dy;
            const d = Math.hypot(px, py);
            if (d < bestD) {
                bestD = d;
                best = { lat: lat + py / mLat, lon: lon + px / mLon };
            }
        }
    }
    return best ? Object.assign(Object.assign({}, best), { dist_m: bestD }) : null;
}
/** Nearest coastal (Estuary/SeaOcean) waterbody within ~radiusDeg of a point —
 *  river mouths often end a few km short of the marine polygon across
 *  unnetworked delta/mudflats (e.g. the Nooksack at Bellingham Bay). */
function queryCoastalWaterbodyNear(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}, radiusDeg = 0.05) {
        let best = null;
        for (const layer of ["waterbody", "area"]) {
            const cand = yield queryCoastalLayerNear(layer, lat, lon, radiusDeg, [445, 493], config).catch(() => null);
            if (cand && (!best || cand.gap_m < best.gap_m))
                best = cand;
            if (best && best.gap_m === 0)
                break;
        }
        return best;
    });
}
/** v1.10: generalized near-search for open-water continuations — accepts
 *  lakes/reservoirs and large river-Area estuaries as well as marine water.
 *  Great Lakes water is LakePond (390) and Great Lakes estuaries are 460,
 *  both invisible to the marine-only search above; impoundment stop points
 *  can also land in polygon gaps (the Admiralty Inlet class). */
function queryOpenWaterNear(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}, radiusDeg = 0.05) {
        let best = null;
        for (const layer of ["waterbody", "area"]) {
            const cand = yield queryCoastalLayerNear(layer, lat, lon, radiusDeg, [390, 436, 445, 493, 460], config).catch(() => null);
            if (cand && (!best || cand.gap_m < best.gap_m))
                best = cand;
            if (best && best.gap_m === 0)
                break;
        }
        return best;
    });
}
function queryCoastalLayerNear(layer_1, lat_1, lon_1, radiusDeg_1) {
    return __awaiter(this, arguments, void 0, function* (layer, lat, lon, radiusDeg, ftypes = [445, 493], config = {}) {
        const { features } = yield nhdFeatures(layer, { env: [lat - radiusDeg, lon - radiusDeg, lat + radiusDeg, lon + radiusDeg] }, ftypes, progressFn(config));
        let best = null;
        for (const f of features) {
            const p = parseWaterFeature(f);
            if (!p)
                continue;
            const near = nearestOnRings(p.rings, lat, lon);
            if (!near)
                continue;
            const gap = pointInRings(p.rings, lat, lon) ? 0 : near.dist_m;
            if (!best || gap < best.gap_m)
                best = Object.assign(Object.assign({}, p), { gap_m: Math.round(gap) });
        }
        return best;
    });
}
// ---- v1.11: the open-water DOMAIN (many polygons, seams removed) ------------
//
// NHD publishes marine water as a set of abutting tiles, not one body. The
// engine used to take features[0] and treat that single polygon's ring as the
// whole world, so every tile boundary became "shoreline". Measured on the
// Elwha: the seam between Puget Sound tile 166774908 and its western neighbour
// 166774949 sits 410 m west of the river mouth, and a second seam 8.9 km north
// — a plume entering at the mouth hit an invented wall almost immediately.
//
// The domain is every water polygon near the run. A ring segment with domain
// water on its far side is an INTERNAL SEAM and is dropped from the land
// index; everything else stays shoreline. Measured on the Elwha domain: 13
// segments / 77.8 km classified seam, 492 segments / 208.1 km real shoreline.
/** Parse one NHD polygon feature into the engine's waterbody shape. */
function parseWaterFeature(f) {
    var _c, _d;
    if (!f || !f.geometry)
        return null;
    const rings = f.geometry.type === "Polygon"
        ? f.geometry.coordinates
        : f.geometry.coordinates.flat(1);
    if (!rings.length)
        return null;
    const ft = f.properties.FTYPE;
    const coastalFt = ft === 493 || ft === 445 || ft === "Estuary" || ft === "SeaOcean" || ft === "BayInlet";
    const riverAreaFt = ft === 460 || ft === "StreamRiver";
    return {
        name: f.properties.GNIS_NAME ||
            (coastalFt ? "tidewater" : riverAreaFt ? "river estuary" : "unnamed waterbody"),
        area_sqkm: (_c = f.properties.AREASQKM) !== null && _c !== void 0 ? _c : null,
        ftype: ft,
        pid: (_d = f.properties.PERMANENT_IDENTIFIER) !== null && _d !== void 0 ? _d : null,
        rings,
    };
}
function ringsBbox(rings) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const r of rings || [])
        for (const c of r) {
            if (c[0] < x0)
                x0 = c[0];
            if (c[0] > x1)
                x1 = c[0];
            if (c[1] < y0)
                y0 = c[1];
            if (c[1] > y1)
                y1 = c[1];
        }
    return [x0, y0, x1, y1];
}
/** Every water polygon intersecting an envelope around the point. */
function queryWaterPolysIn(layer_1, lat_1, lon_1, radiusDeg_1, ftypes_1) {
    return __awaiter(this, arguments, void 0, function* (layer, lat, lon, radiusDeg, ftypes, config = {}) {
        const { features } = yield nhdFeatures(layer, { env: [lat - radiusDeg, lon - radiusDeg, lat + radiusDeg, lon + radiusDeg] }, ftypes, progressFn(config));
        return features.map(parseWaterFeature).filter(Boolean);
    });
}
/** Build the open-water domain around a run: the polygon the plume starts in
 *  plus every neighbouring water polygon big enough to matter. */
function queryWaterDomain(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}, primary = null) {
        const ow = Object.assign(Object.assign({}, DEFAULT_OPENWATER), (config.openWater || {}));
        const radiusDeg = Math.max(0.05, ow.domainSearchKm / 111.0);
        const seen = new Map();
        const key = (p) => p.pid || `${p.name}|${p.ftype}|${p.area_sqkm}`;
        const add = (p) => { if (p && !seen.has(key(p)))
            seen.set(key(p), p); };
        add(primary);
        const ftypes = [390, 436, 445, 493, 460];
        // both layers in parallel — these are the two slowest calls in an open-water
        // run (~5 s serial on a 40 km Puget Sound envelope), and they are independent
        const batches = yield Promise.all(["waterbody", "area"].map((layer) => queryWaterPolysIn(layer, lat, lon, radiusDeg, ftypes, config).catch(() => [])));
        for (const batch of batches) {
            for (const p of batch) {
                // small inland ponds add vertices and no reachable water; marine tiles
                // always count (a sliver at a river mouth can bridge to the open sea)
                if (!isCoastalBody(p) && (p.area_sqkm || 0) < ow.domainMinSqKm)
                    continue;
                add(p);
            }
        }
        // biggest first so domainMaxPolys keeps the water that matters
        const polys = [...seen.values()]
            .sort((a, b) => (b.area_sqkm || 0) - (a.area_sqkm || 0))
            .slice(0, Math.max(1, ow.domainMaxPolys));
        // ...but the click's own polygon must never be evicted by the cap
        if (primary && !polys.some((p) => key(p) === key(primary)))
            polys[polys.length - 1] = primary;
        for (const p of polys)
            p.bbox = ringsBbox(p.rings);
        return polys;
    });
}
/** True when (lat,lon) is inside ANY domain polygon. Per-polygon even-odd,
 *  OR-ed — never flatten rings across features, which cancels overlaps. */
function pointInDomain(polys, lat, lon) {
    for (const p of polys || []) {
        const b = p.bbox;
        if (b && (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]))
            continue;
        if (pointInRings(p.rings, lat, lon))
            return true;
    }
    return false;
}
/**
 * Classify every ring segment in the domain: a segment with domain water on
 * its far side is an internal seam (an NHD tile boundary mid-water), not a
 * shoreline. Probes seamProbeM to both sides of each segment midpoint; the
 * side that lands inside the segment's OWN polygon is the water side and is
 * skipped, so only the outward probe can flag a seam.
 *
 * Returns an array parallel to `rings`, each entry a Set of seam ordinals.
 * Bbox-prefiltered: only segments that fall inside another polygon's envelope
 * are ever tested, so the cost is proportional to seam length, not perimeter.
 */
function markDomainSeams(polys, rings, ringOwner, seamProbeM = 150, coincidenceM = 80) {
    const out = rings.map(() => null);
    if (!polys || polys.length < 2)
        return out;
    for (let ri = 0; ri < rings.length; ri++) {
        const ring = rings[ri];
        const owner = ringOwner[ri];
        // which other polygons could possibly touch this ring?
        const rb = ringsBbox([ring]);
        const pad = 0.01;
        const others = polys.filter((p, pi) => pi !== owner && p.bbox &&
            !(rb[2] + pad < p.bbox[0] || rb[0] - pad > p.bbox[2] ||
                rb[3] + pad < p.bbox[1] || rb[1] - pad > p.bbox[3]));
        if (!others.length)
            continue;
        const self = polys[owner];
        let seams = null;
        for (let i = 0; i + 1 < ring.length; i++) {
            const [x1, y1] = ring[i], [x2, y2] = ring[i + 1];
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            const mLat = 111320, mLon = 111320 * Math.cos((my * Math.PI) / 180);
            const dx = (x2 - x1) * mLon, dy = (y2 - y1) * mLat;
            const L = Math.hypot(dx, dy);
            if (!(L > 1e-6))
                continue;
            const px = -dy / L, py = dx / L; // unit perpendicular, metres
            for (const s of [1, -1]) {
                const tlon = mx + (s * px * seamProbeM) / mLon;
                const tlat = my + (s * py * seamProbeM) / mLat;
                if (pointInRings(self.rings, tlat, tlon))
                    continue; // water side of our own polygon
                let hit = false;
                for (const o of others) {
                    const b = o.bbox;
                    if (tlon < b[0] || tlon > b[2] || tlat < b[1] || tlat > b[3])
                        continue;
                    if (!pointInRings(o.rings, tlat, tlon))
                        continue;
                    // Guard against jumping a narrow land bridge. A genuine tile seam has
                    // the neighbour's edge coincident with this segment, or the neighbour
                    // overlaps it outright; a sand spit (Ediz Hook is 100-300 m wide) has
                    // the next water body a probe-length away across LAND, and dropping
                    // its shoreline would let particles pass straight through the spit.
                    if (pointInRings(o.rings, my, mx)) {
                        hit = true;
                        break;
                    } // overlapping
                    const nr = nearestOnRings(o.rings, my, mx);
                    if (nr && nr.dist_m <= coincidenceM) {
                        hit = true;
                        break;
                    } // abutting
                }
                if (hit) {
                    (seams || (seams = new Set())).add(i);
                    break;
                }
            }
        }
        out[ri] = seams;
    }
    return out;
}
// ---- v1.11: OPEN BOUNDARIES (the data ends, the water does not) -------------
//
// NHD is US-only, so its marine polygons are clipped at the international
// boundary. Treating that clip as shoreline beached ~90% of a mid-Strait plume
// within 30 minutes and prescribed 37,750 ft of protective boom along the
// US/Canada line. A segment on an open boundary is still a barrier to the
// model — we have no Canadian hydrography — but a particle crossing it EXITS
// the modeled domain and is reported as such, rather than being called beached.
//
// Geometry: NOAA "US Maritime Limits & Boundaries", layer 3, retrieved
// 2026-09-14 from gis.charttools.noaa.gov (US Government, public domain).
// B0098 = International Boundary Commission line through the Strait of Juan de
// Fuca / Haro Strait / Boundary Pass; B0055 + B0058 = the Pacific approach
// west of Cape Flattery (Federal Register Vol. 60 No. 163, 1995-08-23).
const BUILTIN_OPEN_BOUNDARIES = [
    // B0098 (13 pts)
    [[-123.0907, 49.00206], [-123.32224, 49.00207], [-123.00849, 48.83122], [-123.00849, 48.7671], [-123.26788, 48.69399],
        [-123.21893, 48.54871], [-123.15987, 48.45351], [-123.11514, 48.42283], [-123.24844, 48.28402], [-123.54122, 48.22455],
        [-123.67906, 48.24], [-124.01206, 48.29667], [-124.72725, 48.49345]],
    // B0055 (16 pts)
    [[-124.72725, 48.49345], [-124.75166, 48.49721], [-124.77608, 48.50096], [-124.7883, 48.50284], [-124.81327, 48.5043],
        [-124.83824, 48.50576], [-124.84053, 48.5059], [-124.86557, 48.50516], [-124.8906, 48.50442], [-124.91564, 48.50368],
        [-124.91581, 48.50367], [-124.94075, 48.50206], [-124.96569, 48.50044], [-124.98859, 48.49895], [-125.00303, 48.49534],
        [-125.01506, 48.492]],
    // B0058 (20 pts)
    [[-125.01506, 48.492], [-125.02615, 48.48891], [-125.04925, 48.48248], [-125.07236, 48.47604], [-125.09545, 48.4696],
        [-125.09776, 48.46895], [-125.11959, 48.4608], [-125.14143, 48.45265], [-125.14165, 48.45256], [-125.1547, 48.44617],
        [-125.17504, 48.43647], [-125.19537, 48.42675], [-125.21569, 48.41704], [-125.23601, 48.40732], [-125.25632, 48.3976],
        [-125.27662, 48.38787], [-125.29691, 48.37814], [-125.31719, 48.36841], [-125.33747, 48.35867], [-125.34407, 48.3555]],
];
/** Shortest distance (m) from a point to a polyline, or Infinity. */
function distToLineM(line, lat, lon) {
    const mLat = 111320, mLon = 111320 * Math.cos((lat * Math.PI) / 180);
    let best = Infinity;
    for (let i = 0; i + 1 < line.length; i++) {
        const ax = (line[i][0] - lon) * mLon, ay = (line[i][1] - lat) * mLat;
        const bx = (line[i + 1][0] - lon) * mLon, by = (line[i + 1][1] - lat) * mLat;
        const dx = bx - ax, dy = by - ay;
        const L2 = dx * dx + dy * dy;
        const t = L2 > 0 ? Math.max(0, Math.min(1, (-ax * dx - ay * dy) / L2)) : 0;
        const d = Math.hypot(ax + t * dx, ay + t * dy);
        if (d < best)
            best = d;
    }
    return best;
}
/**
 * Flag ring segments that are the edge of the DATA rather than a shoreline.
 * Same shape as markDomainSeams: an array parallel to `rings` of Sets.
 *
 * Two signals, OR-ed:
 *
 *  1. Within `tolM` of an authored boundary line (exact where we have one —
 *     NHD's Haro Strait edge shares vertices with the NOAA boundary outright).
 *
 *  2. Segment longer than `minSegM`. NHD shoreline is digitized at 1:24k and
 *     we request it at maxAllowableOffset 0.0003° (~30 m), so a multi-km
 *     straight run means the source really is a straight line — a closure or
 *     jurisdictional edge, never a digitized coast. Measured 2026-09-14:
 *       Flathead Lake  1,271 segs, longest 1.23 km, none > 2 km
 *       Lake Walcott     924 segs, longest 1.31 km, none > 2 km
 *       Strait/Haro    1,569 segs, longest 22.69 km, 8 segs > 2 km (67 km)
 *       W. Strait        654 segs, longest 28.87 km, 9 segs > 2 km (117 km)
 *     This signal is what catches the western Strait of Juan de Fuca, where
 *     NOAA's small-scale boundary line is ~9 km off the true NHD clip.
 *
 * Seam segments are dropped by owShorelineIndex before this flag is read, so a
 * long segment that is really an internal tile join never reaches the model.
 */
function markOpenBoundaries(rings, lines, tolM = 300, minSegM = 2000) {
    const out = rings.map(() => null);
    const use = lines && lines.length ? lines : [];
    const pad = tolM / 80000; // generous degrees for the bbox prefilter
    const boxes = use.map((l) => {
        const b = ringsBbox([l]);
        return [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad];
    });
    for (let ri = 0; ri < rings.length; ri++) {
        const ring = rings[ri];
        let open = null;
        for (let i = 0; i + 1 < ring.length; i++) {
            const [x1, y1] = ring[i], [x2, y2] = ring[i + 1];
            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            let hit = false;
            if (minSegM > 0) {
                const mLon = 111320 * Math.cos((my * Math.PI) / 180);
                hit = Math.hypot((x2 - x1) * mLon, (y2 - y1) * 111320) > minSegM;
            }
            for (let li = 0; !hit && li < use.length; li++) {
                const b = boxes[li];
                if (mx < b[0] || mx > b[2] || my < b[1] || my > b[3])
                    continue;
                if (distToLineM(use[li], my, mx) <= tolM)
                    hit = true;
            }
            if (hit)
                (open || (open = new Set())).add(i);
        }
        out[ri] = open;
    }
    return out;
}
/** Built-in boundaries plus any authored extras from config (docs or URLs). */
function loadOpenBoundaries(ow) {
    return __awaiter(this, void 0, void 0, function* () {
        const lines = [...BUILTIN_OPEN_BOUNDARIES];
        for (const src of ow.openBoundaries || []) {
            try {
                const doc = typeof src === "string" ? yield getJson(src, {}) : src;
                for (const l of doc.lines || doc)
                    if (Array.isArray(l) && l.length > 1)
                        lines.push(l);
            }
            catch ( /* an unreachable extras file must not break the run */_c) { /* an unreachable extras file must not break the run */ }
        }
        return lines;
    });
}
// ---- CO-OPS tidal-current predictions (Tier 3 coastal) ----------------------
const COOPS_DATA_URL = "https://api.tidesandcurrents.noaa.gov/api/prod/datagetter";
const COOPS_MDAPI_URL = "https://api.tidesandcurrents.noaa.gov/mdapi/prod/webapi/stations.json";
let COOPS_CATALOG = null; // module cache — ~4,400 stations, fetched once per session
/**
 * Nearest CO-OPS current-prediction stations with their signed 6-min series
 * projected onto flood/ebb axes → [{id, name, lat, lon, dist_km,
 * series: [{t, u, v}] (m/s true-vector)}]. Tries nearest candidates until
 * `maxN` succeed (subordinate stations reject 6-min interval — skipped).
 */
function fetchCurrentStations(lat, lon, ow, hoursNeeded, startTMs, log) {
    return __awaiter(this, void 0, void 0, function* () {
        if (!COOPS_CATALOG) {
            const j = yield getJson(COOPS_MDAPI_URL, { params: { type: "currentpredictions", units: "metric" }, timeoutMs: 60000 });
            // the catalog lists one row per bin/depth — dedupe to one per station id
            const seen = new Set();
            COOPS_CATALOG = [];
            for (const s of j.stations || []) {
                if (seen.has(s.id))
                    continue;
                seen.add(s.id);
                COOPS_CATALOG.push({ id: s.id, name: s.name, lat: s.lat, lon: s.lng });
            }
        }
        const cands = COOPS_CATALOG
            .map((s) => (Object.assign(Object.assign({}, s), { dist_m: haversineM(lat, lon, s.lat, s.lon) })))
            .filter((s) => s.dist_m <= ow.currentStationMaxKm * 1000)
            .sort((a, b) => a.dist_m - b.dist_m)
            .slice(0, ow.currentStationsMax * 3); // spare candidates for failures
        const beginMs = startTMs - 2 * 3600e3;
        const d = new Date(beginMs);
        const pad = (x) => String(x).padStart(2, "0");
        const begin = `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
        const range = Math.ceil(hoursNeeded + 8);
        const out = [];
        for (const c of cands) {
            if (out.length >= ow.currentStationsMax)
                break;
            try {
                const j = yield getJson(COOPS_DATA_URL, {
                    params: {
                        station: c.id, product: "currents_predictions",
                        begin_date: begin, range: String(range),
                        time_zone: "gmt", interval: "6", units: "metric", format: "json",
                    },
                    tries: 1, timeoutMs: 30000,
                });
                const cp = j.current_predictions && j.current_predictions.cp;
                if (!Array.isArray(cp) || cp.length < 10)
                    throw new Error("empty");
                const series = cp.map((r) => {
                    const spd = Number(r.Velocity_Major) / 100; // cm/s (metric) → m/s, signed +flood/−ebb
                    const dir = ((spd >= 0 ? Number(r.meanFloodDir) : Number(r.meanEbbDir)) * Math.PI) / 180;
                    const mag = Math.abs(spd);
                    return { t: Date.parse(r.Time.replace(" ", "T") + "Z"), u: mag * Math.sin(dir), v: mag * Math.cos(dir) };
                }).filter((x) => Number.isFinite(x.t) && Number.isFinite(x.u));
                if (series.length < 10)
                    throw new Error("unparseable");
                out.push({ id: c.id, name: c.name, lat: c.lat, lon: c.lon, dist_km: Math.round(c.dist_m / 100) / 10, series });
                if (log)
                    log(`  current station ${c.id} ${c.name} @ ${(c.dist_m / 1000).toFixed(1)} km — ${series.length} pts`);
            }
            catch (e) {
                if (log)
                    log(`  current station ${c.id} skipped: ${String(e).slice(0, 60)}`);
            }
        }
        return out;
    });
}
/** Hourly forecast wind at a point as [{t: ms, u, v}] (10 m, m/s). */
function fetchWindSeries(lat, lon, hoursNeeded) {
    return __awaiter(this, void 0, void 0, function* () {
        const days = Math.min(16, Math.ceil(hoursNeeded / 24) + 1);
        const j = yield getJson(OPEN_METEO_URL, {
            params: {
                latitude: lat.toFixed(4), longitude: lon.toFixed(4),
                hourly: "wind_speed_10m,wind_direction_10m",
                wind_speed_unit: "ms", forecast_days: String(days), timezone: "UTC",
            },
        });
        const h = j.hourly;
        const series = h.time.map((t, i) => {
            const r = (h.wind_direction_10m[i] * Math.PI) / 180; // meteorological FROM
            const s = h.wind_speed_10m[i];
            return { t: Date.parse(t + ":00Z"), u: -s * Math.sin(r), v: -s * Math.cos(r) };
        });
        return { series, source: "open-meteo", points: series.length };
    });
}
function owWindAt(series, tMs) {
    if (!series.length)
        return [0, 0];
    if (tMs <= series[0].t)
        return [series[0].u, series[0].v];
    const last = series[series.length - 1];
    if (tMs >= last.t)
        return [last.u, last.v];
    let lo = 0, hi = series.length - 1;
    while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (series[mid].t <= tMs)
            lo = mid;
        else
            hi = mid;
    }
    const A = series[lo], B = series[hi];
    const f = (tMs - A.t) / (B.t - A.t);
    return [A.u + f * (B.u - A.u), A.v + f * (B.v - A.v)];
}
// seeded RNG (mulberry32 + Box-Muller) — deterministic replays
function owMakeRng(seed) {
    let a = seed >>> 0;
    let spare = null;
    const next = () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
        next,
        uniform: (lo, hi) => lo + (hi - lo) * next(),
        gaussian() {
            if (spare !== null) {
                const v = spare;
                spare = null;
                return v;
            }
            let u1 = 0;
            while (u1 === 0)
                u1 = next();
            const u2 = next();
            const r = Math.sqrt(-2 * Math.log(u1));
            spare = r * Math.sin(2 * Math.PI * u2);
            return r * Math.cos(2 * Math.PI * u2);
        },
    };
}
function owProjection(lat0, lon0) {
    const mPerDegLon = M_PER_DEG_LAT * Math.cos((lat0 * Math.PI) / 180);
    return {
        toXY: (lat, lon) => [(lon - lon0) * mPerDegLon, (lat - lat0) * M_PER_DEG_LAT],
        toLatLon: (x, y) => [lat0 + y / M_PER_DEG_LAT, lon0 + x / mPerDegLon],
    };
}
function owSegIntersectT(ax, ay, bx, by, cx, cy, dx, dy) {
    const rx = bx - ax, ry = by - ay, sx = dx - cx, sy = dy - cy;
    const denom = rx * sy - ry * sx;
    if (denom === 0)
        return null;
    const t = ((cx - ax) * sy - (cy - ay) * sx) / denom;
    const u = ((cx - ax) * ry - (cy - ay) * rx) / denom;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? t : null;
}
/** Uniform grid over shoreline segments; segments remember ring + ordinal so
 *  beached particles can be clustered into contiguous shoreline arcs.
 *
 *  v1.11 opts:
 *    seams — per-ring Set of ordinals that are INTERNAL SEAMS (domain water on
 *            the far side). Dropped entirely: they are not barriers at all.
 *    open  — per-ring Set of ordinals that are OPEN BOUNDARIES (the data ends,
 *            not the water). Kept as barriers but flagged, so a particle
 *            crossing one exits the modeled domain instead of beaching.
 */
function owShorelineIndex(ringsXY, opts = {}) {
    const { seams = null, open = null, cellM = 500 } = opts;
    const segs = [], segMeta = [];
    ringsXY.forEach((ring, ringIdx) => {
        const seamSet = seams && seams[ringIdx];
        const openSet = open && open[ringIdx];
        for (let i = 0; i < ring.length; i++) {
            const a = ring[i], b = ring[(i + 1) % ring.length];
            if (a[0] === b[0] && a[1] === b[1])
                continue;
            if (seamSet && seamSet.has(i))
                continue; // not a shoreline — open water
            segs.push([a[0], a[1], b[0], b[1]]);
            segMeta.push({ ring: ringIdx, ord: i, open: !!(openSet && openSet.has(i)) });
        }
    });
    const cells = new Map();
    const key = (i, j) => i + "," + j;
    segs.forEach((s, idx) => {
        const i0 = Math.floor(Math.min(s[0], s[2]) / cellM), i1 = Math.floor(Math.max(s[0], s[2]) / cellM);
        const j0 = Math.floor(Math.min(s[1], s[3]) / cellM), j1 = Math.floor(Math.max(s[1], s[3]) / cellM);
        for (let i = i0; i <= i1; i++)
            for (let j = j0; j <= j1; j++) {
                const k = key(i, j);
                let arr = cells.get(k);
                if (!arr) {
                    arr = [];
                    cells.set(k, arr);
                }
                arr.push(idx);
            }
    });
    return { segs, segMeta, cells, cellM, key };
}
function owFirstCrossing(index, x1, y1, x2, y2) {
    const { segs, cells, cellM, key } = index;
    const i0 = Math.floor(Math.min(x1, x2) / cellM), i1 = Math.floor(Math.max(x1, x2) / cellM);
    const j0 = Math.floor(Math.min(y1, y2) / cellM), j1 = Math.floor(Math.max(y1, y2) / cellM);
    const seen = new Set();
    let best = null;
    for (let i = i0; i <= i1; i++)
        for (let j = j0; j <= j1; j++) {
            const arr = cells.get(key(i, j));
            if (!arr)
                continue;
            for (const idx of arr) {
                if (seen.has(idx))
                    continue;
                seen.add(idx);
                const s = segs[idx];
                const t = owSegIntersectT(x1, y1, x2, y2, s[0], s[1], s[2], s[3]);
                if (t !== null && (best === null || t < best.t))
                    best = { t, idx };
            }
        }
    if (best === null)
        return null;
    return {
        t: best.t, idx: best.idx,
        x: x1 + best.t * (x2 - x1), y: y1 + best.t * (y2 - y1),
    };
}
function convexHull(pointsXY) {
    const pts = [...pointsXY].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (pts.length < 3)
        return pts;
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lower = [];
    for (const p of pts) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0)
            lower.pop();
        lower.push(p);
    }
    const upper = [];
    for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0)
            upper.pop();
        upper.push(p);
    }
    lower.pop();
    upper.pop();
    return lower.concat(upper);
}
/** Protective/exclusion boom for a shoreline arc (open water — the river
 *  deflection rule sin(theta)=0.35/v does NOT apply with no persistent
 *  current). Planning-level: arc length + reserve, 50-ft sticks. */
function estimateShorelineBoom(lengthM, opts = {}) {
    var _c, _d;
    const reservePct = (_c = opts.reservePct) !== null && _c !== void 0 ? _c : 20;
    const anchorSpacingFt = (_d = opts.anchorSpacingFt) !== null && _d !== void 0 ? _d : 100;
    if (!(lengthM > 0))
        return null;
    const boomFt = Math.ceil((lengthM * 3.28084 * (1 + reservePct / 100)) / 50) * 50;
    return { boom_ft: boomFt, anchors: Math.max(2, Math.ceil(boomFt / anchorSpacingFt) + 1), protective: true };
}
/** One particle set. Pure + deterministic (seeded). Internal.
 *  currentAt(x, y, tMs) → [u, v] m/s (optional — coastal tidal blend);
 *  currents advect at 100% (GNOME), windage rides on top. */
function owSimulate({ x0, y0, tMs0, windSeries, index, ow, uncertainty, seed, currentAt = null }) {
    const rng = owMakeRng(seed);
    const dt = ow.timestepS;
    const nSteps = Math.round((ow.durationHr * 3600) / dt);
    const stepsPerHour = Math.max(1, Math.round(3600 / dt));
    // windage: explicit persistence for dt <= persist (reference range as-is);
    // per-step draws with the App. C rescaled range only for dt > persist
    const wMean = (ow.windageMin + ow.windageMax) / 2;
    let wHalf = (ow.windageMax - ow.windageMin) / 2;
    let wPersistS = ow.windagePersistS;
    if (dt > wPersistS) {
        wHalf *= Math.sqrt(wPersistS / dt);
        wPersistS = dt;
    }
    const drawWindage = () => Math.max(0, wMean + rng.uniform(-wHalf, wHalf));
    const diffStep = Math.sqrt(6 * ow.diffusionM2s * dt);
    const angCap = Math.PI / 3; // ±60° cap on wind-angle perturbation (GNOME §15)
    const pRefloat = ow.refloatHalfLifeHr > 0
        ? 1 - Math.pow(2, -(dt / 3600) / ow.refloatHalfLifeHr)
        : 0; // <= 0 disables refloating (NOT "instant")
    const N = ow.nParticles;
    const P = new Array(N);
    for (let i = 0; i < N; i++) {
        P[i] = {
            x: x0, y: y0, beached: false, lastX: x0, lastY: y0,
            beachTMs: null, beachSeg: null,
            exited: false, exitTMs: null, // v1.11: left the modeled domain
            windage: drawWindage(), windageAgeS: 0,
            pertF: 1, pertA: 0, pertAgeS: 0,
            curF: 1, curA: 0,
        };
        if (uncertainty)
            drawPerturb(P[i]);
    }
    function drawPerturb(p) {
        p.pertF = Math.exp(rng.gaussian() * 0.3); // lognormal speed factor, median 1
        p.pertA = Math.max(-angCap, Math.min(angCap, (rng.gaussian() * 20 * Math.PI) / 180));
        p.pertAgeS = 0;
        // current perturbation (GNOME §15 spirit): ±20% scale + small rotation,
        // held for the run (currents re-randomize on the 48 h scale, > our runs)
        p.curF = Math.exp(rng.gaussian() * 0.2);
        p.curA = Math.max(-0.52, Math.min(0.52, (rng.gaussian() * 10 * Math.PI) / 180));
    }
    const hourly = [];
    const snapshot = (hr) => {
        // v1.11: particles that left the modeled domain are excluded from the hull
        // and the centroid — the drawn plume is oil we are still modeling. The
        // exited fraction is reported separately (stats.exited_* + a warning).
        const pos = [];
        let cx = 0, cy = 0, nb = 0, nx2 = 0, ne = 0;
        for (let i = 0; i < N; i++) {
            if (P[i].exited) {
                ne++;
                continue;
            }
            pos.push([P[i].x, P[i].y]);
            cx += P[i].x;
            cy += P[i].y;
            nx2++;
            if (P[i].beached)
                nb++;
        }
        hourly.push({
            hr,
            centroidXY: nx2 ? [cx / nx2, cy / nx2] : [x0, y0],
            beachedCount: nb, exitedCount: ne, positions: pos,
        });
    };
    snapshot(0);
    for (let step = 1; step <= nSteps; step++) {
        const tMs = tMs0 + (step - 1) * dt * 1000; // forcing at interval start (forward Euler)
        const [wu0, wv0] = owWindAt(windSeries, tMs);
        for (let i = 0; i < N; i++) {
            const p = P[i];
            if (p.exited)
                continue; // gone from the modeled domain — never comes back
            if (p.beached) {
                if (pRefloat > 0 && rng.next() < pRefloat) {
                    p.beached = false;
                    p.x = p.lastX;
                    p.y = p.lastY;
                }
                else
                    continue;
            }
            p.windageAgeS += dt;
            if (p.windageAgeS >= wPersistS) {
                p.windage = drawWindage();
                p.windageAgeS = 0;
            }
            let wu = wu0, wv = wv0;
            if (uncertainty) {
                p.pertAgeS += dt;
                if (p.pertAgeS >= 10800)
                    drawPerturb(p); // 3 h persistence
                const c = Math.cos(p.pertA), s = Math.sin(p.pertA);
                wu = p.pertF * (wu0 * c - wv0 * s);
                wv = p.pertF * (wu0 * s + wv0 * c);
            }
            let cu = 0, cv = 0;
            if (currentAt) {
                [cu, cv] = currentAt(p.x, p.y, tMs);
                if (uncertainty) {
                    const cc = Math.cos(p.curA), cs = Math.sin(p.curA);
                    const ru = p.curF * (cu * cc - cv * cs);
                    cv = p.curF * (cu * cs + cv * cc);
                    cu = ru;
                }
            }
            const nx = p.x + (cu + p.windage * wu) * dt + rng.uniform(-1, 1) * diffStep;
            const ny = p.y + (cv + p.windage * wv) * dt + rng.uniform(-1, 1) * diffStep;
            if (index) {
                const hit = owFirstCrossing(index, p.x, p.y, nx, ny);
                if (hit) {
                    p.lastX = p.x;
                    p.lastY = p.y; // last water position (GNOME §14)
                    const len = Math.hypot(nx - p.x, ny - p.y) || 1;
                    p.x = hit.x - (nx - p.x) / len; // land 1 m short of the crossing
                    p.y = hit.y - (ny - p.y) / len;
                    // v1.11: an OPEN boundary is the edge of the data, not a shore. The
                    // particle leaves the modeled domain — it is not beached, it does not
                    // refloat, and it must never generate a shoreline impact or boom.
                    if (index.segMeta[hit.idx] && index.segMeta[hit.idx].open) {
                        p.exited = true;
                        if (p.exitTMs === null)
                            p.exitTMs = tMs + dt * 1000;
                        continue;
                    }
                    p.beached = true;
                    p.beachSeg = hit.idx;
                    if (p.beachTMs === null)
                        p.beachTMs = tMs + dt * 1000;
                    continue;
                }
            }
            p.x = nx;
            p.y = ny;
        }
        if (step % stepsPerHour === 0)
            snapshot(step / stepsPerHour);
    }
    return { particles: P, hourly };
}
/**
 * fetchOpenWaterData — all network for one open-water run. Waterbody may be
 * passed pre-fetched (runTrace dispatch already queried it).
 * startOffsetHr shifts the sim start into the forecast (impoundment
 * continuations start when the river plume ARRIVES, not now).
 */
function fetchOpenWaterData(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}, waterbody = null, startOffsetHr = 0) {
        const cfg = Object.assign(Object.assign({}, DEFAULT_CONFIG), config);
        const ow = Object.assign(Object.assign({}, DEFAULT_OPENWATER), (config.openWater || {}));
        const log = cfg.verbose ? (...a) => console.log(...a) : null;
        const progress = progressFn(cfg);
        const nhdHits0 = nhdState.mirrorHits;
        if (!waterbody)
            progress("Checking whether the point is in a lake or estuary (USGS NHD)…");
        let wb = waterbody || (yield queryWaterbody(lat, lon, config));
        // v1.10 rescue: impoundment stop points can land in NHD polygon gaps, or in
        // water that only exists as a lake/river-Area polygon nearby — search the
        // area before giving up (the entry snap below handles landing outside it).
        // v1.11: the rescue also fires when the PIP hit is too small to model, so a
        // sliver at the terminus can still be replaced by the real lake next door.
        if (!acceptsOpenWater(wb, ow)) {
            const near = yield queryOpenWaterNear(lat, lon, config).catch(() => null);
            if (acceptsOpenWater(near, ow))
                wb = near;
        }
        if (!wb)
            throw new Error("point is not inside an NHD waterbody");
        // v1.11 gate: never run the particle model in a river channel. Without this a
        // stale impoundment flag (removed dam) seeds a 1,000-particle plume inside a
        // sub-km² river-Area sliver — observed on the Elwha at 0.14 km².
        if (!acceptsOpenWater(wb, ow)) {
            throw new Error(`nearest mapped water (${wb.name}, ${Number(wb.area_sqkm || 0).toFixed(2)} km²) is a ` +
                `river channel, not a lake or estuary — open-water model not applicable here`);
        }
        // v1.11: the simulation domain is every water polygon near the run, not just
        // the one the click landed in — see queryWaterDomain / markDomainSeams.
        progress(`Building the open-water domain around ${wb.name} (NHD polygons)…`);
        const domain = yield queryWaterDomain(lat, lon, config, wb).catch(() => [wb]);
        const domainRings = [];
        const domainRingOwner = [];
        domain.forEach((p, pi) => p.rings.forEach((r) => {
            domainRings.push(r);
            domainRingOwner.push(pi);
        }));
        const domainSeams = markDomainSeams(domain, domainRings, domainRingOwner, ow.seamProbeM, ow.seamCoincidenceM);
        const domainOpen = markOpenBoundaries(domainRings, yield loadOpenBoundaries(ow), ow.openBoundaryTolM, ow.openBoundaryMinSegM);
        if (log) {
            const nSeam = domainSeams.reduce((a, s) => a + (s ? s.size : 0), 0);
            const nOpen = domainOpen.reduce((a, s) => a + (s ? s.size : 0), 0);
            log(`  domain: ${domain.length} water polygon(s), ${domainRings.length} rings, ` +
                `${nSeam} internal seam segment(s), ${nOpen} open-boundary segment(s)`);
        }
        // continuation entries can sit outside the polygon (river network ends on
        // unnetworked delta/flats) — starting particles outside would beach them on
        // the wrong side of the shoreline instantly, so snap just inside instead
        let entrySnapM = 0;
        if (!pointInDomain(domain, lat, lon)) {
            const near = nearestOnRings(wb.rings, lat, lon);
            if (!near)
                throw new Error("entry point outside waterbody and no shoreline found");
            const stepM = 40;
            const mLat = 111320, mLon = 111320 * Math.cos((near.lat * Math.PI) / 180);
            // continue past the boundary along the approach bearing, then fall back
            // to compass nudges; take the first candidate that lands in water
            const bLat = near.lat - lat, bLon = near.lon - lon;
            const bN = Math.hypot(bLat * mLat, bLon * mLon) || 1;
            const cands = [
                { lat: near.lat + (bLat * mLat / bN) * (stepM / mLat), lon: near.lon + (bLon * mLon / bN) * (stepM / mLon) },
                { lat: near.lat + stepM / mLat, lon: near.lon }, { lat: near.lat - stepM / mLat, lon: near.lon },
                { lat: near.lat, lon: near.lon + stepM / mLon }, { lat: near.lat, lon: near.lon - stepM / mLon },
            ];
            const inW = cands.find((c) => pointInDomain(domain, c.lat, c.lon));
            if (!inW)
                throw new Error("could not find open water near the terminus");
            entrySnapM = Math.round(near.dist_m + stepM);
            lat = inW.lat;
            lon = inW.lon;
        }
        const startTMs = Date.now() + startOffsetHr * 3600000;
        const coastal = isCoastalBody(wb);
        progress(coastal && ow.coastalCurrents
            ? "Fetching the wind forecast (Open-Meteo) and tidal currents (NOAA CO-OPS)…"
            : "Fetching the wind forecast (Open-Meteo)…");
        const windP = fetchWindSeries(lat, lon, startOffsetHr + ow.durationHr);
        // coastal: blended tidal-current field from the nearest prediction stations
        let stationsP = Promise.resolve([]);
        if (coastal && ow.coastalCurrents) {
            stationsP = fetchCurrentStations(lat, lon, ow, ow.durationHr, startTMs, log)
                .catch((e) => { if (log)
                log(`  current stations FAILED: ${e}`); return []; });
        }
        const fetchSets = (providers) => __awaiter(this, void 0, void 0, function* () {
            return Promise.all((providers || []).map((p) => __awaiter(this, void 0, void 0, function* () {
                var _c;
                return ({
                    name: p.name, buffer_m: (_c = p.buffer_m) !== null && _c !== void 0 ? _c : 400, feats: yield p.fetch(),
                });
            })));
        });
        const [wind, currentStations, siteSets, receptorSets] = yield Promise.all([windP, stationsP, fetchSets(cfg.siteProviders), fetchSets(cfg.receptorProviders)]);
        return {
            lat, lon, waterbody: wb, coastal, entrySnapM,
            // v1.11 domain. `waterbody` stays the click's own polygon so existing
            // callers (terminal_waterbody, runRecord, the widget) are unaffected.
            domain, domainRings, domainRingOwner, domainSeams, domainOpen,
            windSeries: wind.series, windSource: wind.source,
            currentStations,
            siteSets, receptorSets,
            startOffsetHr,
            startTMs,
            nhd_mirror_note: nhdMirrorNote(nhdHits0),
            fetchedAt: new Date().toISOString(),
        };
    });
}
/** Re-aim cached open-water data at a new start offset (safety-factor
 *  re-runs move the river ETA into the impoundment — wind + polygon are
 *  reusable, only the clock shifts). */
function rebaseOpenWaterData(data, startOffsetHr) {
    return Object.assign(Object.assign({}, data), { startOffsetHr, startTMs: Date.now() + startOffsetHr * 3600000 });
}
const COMPASS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
const compass = (deg) => COMPASS[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
/** computeOpenWater — pure given data + config (seeded RNG in runRecord). */
function computeOpenWater(data, config = {}) {
    var _c, _d;
    const ow = Object.assign(Object.assign({}, DEFAULT_OPENWATER), (config.openWater || {}));
    // coastal water is more energetic — bump the diffusion default unless the
    // config explicitly set one
    if (data.coastal && (((_c = config.openWater) === null || _c === void 0 ? void 0 : _c.diffusionM2s) === undefined)) {
        ow.diffusionM2s = ow.coastalDiffusionM2s;
    }
    const log = (m) => (Object.assign(Object.assign({}, DEFAULT_CONFIG), config)).verbose && console.log(m);
    const t0 = Date.now();
    const proj = owProjection(data.lat, data.lon);
    // v1.11: simulate against the whole domain, minus internal seams. Pre-1.11
    // data (or a synthetic test fixture) carries no domain — fall back to the
    // single polygon so old callers and fixtures keep working.
    const simRings = data.domainRings || data.waterbody.rings;
    const seams = data.domainSeams || null;
    const ringsXY = simRings.map((r) => r.map(([lo, la]) => proj.toXY(la, lo)));
    const index = owShorelineIndex(ringsXY, { seams, open: data.domainOpen || null });
    // coastal tidal-current field: inverse-distance-squared blend of the
    // station vectors (100 m floor keeps a click on top of a station finite)
    let currentAt = null;
    if (data.currentStations && data.currentStations.length) {
        const sts = data.currentStations.map((s) => {
            const [sx, sy] = proj.toXY(s.lat, s.lon);
            return { sx, sy, series: s.series };
        });
        currentAt = (x, y, tMs) => {
            let wu = 0, wv = 0, wsum = 0;
            for (const s of sts) {
                const dx = x - s.sx, dy = y - s.sy;
                const w = 1 / Math.max(dx * dx + dy * dy, 1e4);
                const [u, v] = owWindAt(s.series, tMs);
                wu += w * u;
                wv += w * v;
                wsum += w;
            }
            return [wu / wsum, wv / wsum];
        };
    }
    const simArgs = {
        x0: 0, y0: 0, tMs0: data.startTMs, windSeries: data.windSeries, index, ow, currentAt,
    };
    const best = owSimulate(Object.assign(Object.assign({}, simArgs), { uncertainty: false, seed: ow.seed }));
    const regret = owSimulate(Object.assign(Object.assign({}, simArgs), { uncertainty: true, seed: ow.seed + 1 }));
    const toLatLonRing = (hullXY) => hullXY.length >= 3 ? [...hullXY, hullXY[0]].map(([x, y]) => {
        const [la, lo] = proj.toLatLon(x, y);
        return [Math.round(lo * 1e6) / 1e6, Math.round(la * 1e6) / 1e6];
    }) : null;
    const hourly = best.hourly.filter((h) => h.hr > 0).map((h) => {
        const [cla, clo] = proj.toLatLon(...h.centroidXY);
        return {
            hour: h.hr,
            abs_hr: Math.round((data.startOffsetHr + h.hr) * 100) / 100,
            centroid: { lat: Math.round(cla * 1e6) / 1e6, lon: Math.round(clo * 1e6) / 1e6 },
            hull: toLatLonRing(convexHull(h.positions)),
            beached_count: h.beachedCount,
            exited_count: h.exitedCount || 0,
        };
    });
    const uncertaintyHourly = regret.hourly.filter((h) => h.hr > 0).map((h) => ({
        hour: h.hr, hull: toLatLonRing(convexHull(h.positions)),
    }));
    // shoreline impacts: cluster beached particles into contiguous shore arcs
    const { segMeta } = index;
    const byRing = new Map();
    for (const p of best.particles) {
        if (p.beachSeg === null)
            continue;
        const m = segMeta[p.beachSeg];
        let arr = byRing.get(m.ring);
        if (!arr) {
            arr = [];
            byRing.set(m.ring, arr);
        }
        arr.push({ ord: m.ord, hr: (p.beachTMs - data.startTMs) / 3600000 });
    }
    const impacts = [];
    for (const [ringIdx, hits] of byRing) {
        hits.sort((a, b) => a.ord - b.ord);
        const ring = simRings[ringIdx]; // v1.11: indices are into the whole domain
        let cl = null;
        const flush = () => { if (cl) {
            impacts.push(cl);
            cl = null;
        } };
        for (const h of hits) {
            if (cl && h.ord - cl.maxOrd <= ow.shoreGapSegs) {
                cl.maxOrd = Math.max(cl.maxOrd, h.ord);
                cl.hrs.push(h.hr);
            }
            else {
                flush();
                cl = { ring: ringIdx, minOrd: h.ord, maxOrd: h.ord, hrs: [h.hr] };
            }
        }
        flush();
        // NOTE: a cluster wrapping a ring's index origin splits in two — cosmetic
        for (const c of impacts.filter((c) => c.ring === ringIdx && !c.line)) {
            const pts = [];
            for (let i = c.minOrd; i <= Math.min(c.maxOrd + 1, ring.length - 1); i++)
                pts.push(ring[i]);
            if (pts.length < 2)
                pts.push(ring[Math.min(c.maxOrd, ring.length - 1)]);
            let lenM = 0;
            for (let i = 1; i < pts.length; i++)
                lenM += haversineM(pts[i - 1][1], pts[i - 1][0], pts[i][1], pts[i][0]);
            c.hrs.sort((a, b) => a - b);
            const mid = pts[(pts.length / 2) | 0];
            c.line = pts.map(([lo, la]) => [Math.round(lo * 1e6) / 1e6, Math.round(la * 1e6) / 1e6]);
            c.out = {
                count: c.hrs.length,
                share_pct: Math.round((1000 * c.hrs.length) / ow.nParticles) / 10,
                first_hr: Math.round(c.hrs[0] * 10) / 10,
                first_abs_hr: Math.round((data.startOffsetHr + c.hrs[0]) * 10) / 10,
                median_hr: Math.round(c.hrs[(c.hrs.length / 2) | 0] * 10) / 10,
                length_m: Math.round(lenM),
                center: { lat: mid[1], lon: mid[0] },
                line: c.line,
                boom: estimateShorelineBoom(lenM),
            };
        }
    }
    const shoreImpacts = impacts.map((c) => c.out)
        .sort((a, b) => b.count - a.count)
        .slice(0, ow.maxShoreImpacts)
        .sort((a, b) => a.first_hr - b.first_hr);
    // site ETAs: first hour any best-guess particle comes within the buffer
    const sites = [];
    for (const set of data.siteSets || []) {
        const buf = (_d = set.buffer_m) !== null && _d !== void 0 ? _d : 400;
        for (const f of set.feats || []) {
            if (f.lat === undefined || f.lon === undefined)
                continue;
            const [fx, fy] = proj.toXY(f.lat, f.lon);
            let eta = null, offset = null;
            for (const h of best.hourly) {
                if (h.hr === 0)
                    continue;
                let dmin = Infinity;
                for (const [x, y] of h.positions) {
                    const d = Math.hypot(x - fx, y - fy);
                    if (d < dmin)
                        dmin = d;
                }
                if (dmin <= buf) {
                    eta = h.hr;
                    offset = Math.round(dmin);
                    break;
                }
            }
            if (eta !== null) {
                const { lat: _a, lon: _b } = f, rest = __rest(f, ["lat", "lon"]);
                sites.push(Object.assign(Object.assign({}, rest), { eta_hr: Math.round((data.startOffsetHr + eta) * 100) / 100, offset_m: offset, open_water: true }));
            }
        }
    }
    sites.sort((a, b) => a.eta_hr - b.eta_hr);
    // downwind headline from the first-12h mean wind + earliest arrivals
    const warnings = [];
    let headline = null;
    {
        let su = 0, sv = 0, n = 0;
        for (let hr = 0; hr < 12; hr++) {
            const [u, v] = owWindAt(data.windSeries, data.startTMs + hr * 3600000);
            su += u;
            sv += v;
            n++;
        }
        const spd = Math.hypot(su / n, sv / n);
        const towardDeg = (Math.atan2(su / n, sv / n) * 180) / Math.PI;
        const bestFirst = shoreImpacts.length ? shoreImpacts[0] : null;
        const regretTimes = regret.particles.filter((p) => p.beachTMs !== null)
            .map((p) => (p.beachTMs - data.startTMs) / 3600000).sort((a, b) => a - b);
        const early = regretTimes.length ? Math.round(regretTimes[0] * 10) / 10 : null;
        const curNote = currentAt
            ? ` + tidal currents (${data.currentStations.length} station${data.currentStations.length > 1 ? "s" : ""})`
            : "";
        headline =
            `Wind ${spd.toFixed(1)} m/s → drifting ${compass(towardDeg)}${curNote}` +
                (bestFirst
                    ? `; first shoreline arrival ~${early !== null && early < bestFirst.first_hr ? early + "–" : ""}${bestFirst.first_hr} h`
                    : `; no shoreline arrival within ${ow.durationHr} h (best guess)`);
        if (spd < 1.5 && !currentAt)
            warnings.push("Light/variable wind — drift direction is LOW CONFIDENCE; treat the uncertainty envelope as the planning footprint.");
    }
    if (data.coastal && !currentAt) {
        warnings.unshift(`No CO-OPS current-prediction station within range — COASTAL drift is wind-only here; ` +
            `tidal transport is NOT modeled and can dominate. Treat with caution.`);
    }
    if (currentAt) {
        warnings.push(`Tidal currents blended from ${data.currentStations.map((s) => s.id).join(", ")} ` +
            `(nearest ${data.currentStations[0].dist_km} km) — station-axis predictions, not a circulation model; ` +
            `accuracy degrades away from the stations.`);
    }
    warnings.push("Open-water model: surface transport only (GNOME-class physics) — no weathering; ETAs depend on the wind forecast" +
        (currentAt ? " and predicted tidal currents." : "; lake-circulation currents are not modeled."));
    if (data.nhd_mirror_note)
        warnings.push(data.nhd_mirror_note);
    const wbFt = data.waterbody.ftype;
    if (wbFt === 460 || wbFt === "StreamRiver") {
        warnings.push("This harbor/estuary is mapped in NHD as a river-area polygon — wind drift is modeled " +
            "within it; river through-flow and exchange with adjacent open water are not modeled.");
    }
    if (data.entrySnapM > 250) {
        warnings.push(`Open-water entry snapped ~${(data.entrySnapM / 1000).toFixed(1)} km from the river terminus ` +
            `across unnetworked delta/flats — nearshore arrival times are approximate.`);
    }
    // v1.11: plume reaching the edge of the modeled world (US/Canada line)
    const exitedParts = best.particles.filter((p) => p.exitTMs !== null);
    const exitedPct = Math.round((1000 * exitedParts.length) / ow.nParticles) / 10;
    const firstExitHr = exitedParts.length
        ? Math.round(Math.min(...exitedParts.map((p) => (p.exitTMs - data.startTMs) / 3600000)) * 10) / 10
        : null;
    if (exitedParts.length) {
        warnings.push(`${exitedPct}% of the modeled plume reached the edge of the mapped area ` +
            `(an international boundary or the limit of NHD hydrography) at ` +
            `${(data.startOffsetHr + firstExitHr).toFixed(1)} h from the spill. Transport beyond ` +
            `that line is NOT modeled: those particles leave the simulation rather than coming ` +
            `ashore, so shoreline impacts and boom beyond it are NOT estimated. This edge is an ` +
            `information limit, not a barrier — for transboundary water notify the Canadian Coast ` +
            `Guard / ECCC (or the relevant neighbouring authority) and plan past it.`);
    }
    const result = {
        mode: "open-water",
        coastal: !!data.coastal,
        waterbody: { name: data.waterbody.name, area_sqkm: data.waterbody.area_sqkm, ftype: data.waterbody.ftype },
        spill_point: { lat: data.lat, lon: data.lon },
        start_offset_hr: data.startOffsetHr,
        duration_hr: ow.durationHr,
        headline,
        hourly,
        uncertainty_hourly: uncertaintyHourly,
        shore_impacts: shoreImpacts,
        sites,
        warnings,
        stats: {
            n_particles: ow.nParticles,
            beached_final: best.particles.filter((p) => p.beached).length,
            ever_beached: best.particles.filter((p) => p.beachTMs !== null).length,
            exited_count: exitedParts.length,
            exited_pct: exitedPct,
            first_exit_hr: firstExitHr,
            domain_polys: (data.domain || []).length || 1,
            compute_ms: Date.now() - t0,
        },
        runRecord: {
            engine_version: ENGINE_VERSION,
            mode: "open-water",
            generated_at: new Date().toISOString(),
            data_fetched_at: data.fetchedAt,
            spill_point: { lat: data.lat, lon: data.lon },
            waterbody: { name: data.waterbody.name, area_sqkm: data.waterbody.area_sqkm, ftype: data.waterbody.ftype, rings: data.waterbody.rings.length },
            wind_source: data.windSource,
            wind_points: data.windSeries.length,
            coastal: !!data.coastal,
            current_stations: (data.currentStations || []).map((s) => ({ id: s.id, name: s.name, dist_km: s.dist_km })),
            start_offset_hr: data.startOffsetHr,
            seed: ow.seed,
            params: {
                n_particles: ow.nParticles, duration_hr: ow.durationHr, timestep_s: ow.timestepS,
                windage: [ow.windageMin, ow.windageMax], diffusion_m2s: ow.diffusionM2s,
                refloat_half_life_hr: ow.refloatHalfLifeHr,
            },
            shoreline_segments: index.segs.length,
        },
    };
    log(`  OPEN WATER: ${data.waterbody.name} — ${result.stats.ever_beached}/${ow.nParticles} beached, ` +
        `${result.stats.exited_count}/${ow.nParticles} exited the domain, ` +
        `${shoreImpacts.length} shore impacts, ${sites.length} sites, ${result.stats.compute_ms} ms`);
    return result;
}
function runOpenWater(lat_1, lon_1) {
    return __awaiter(this, arguments, void 0, function* (lat, lon, config = {}, waterbody = null) {
        const data = yield fetchOpenWaterData(lat, lon, config, waterbody);
        return computeOpenWater(data, config);
    });
}
/** River trace ended at an impoundment → continue as open water from the
 *  entry point, clock offset by the river ETA. */
function runOpenWaterContinuation(riverResult_1) {
    return __awaiter(this, arguments, void 0, function* (riverResult, config = {}) {
        const sp = riverResult.impound_stop_point || riverResult.coastal_stop_point;
        if (!sp)
            return null;
        const data = yield fetchOpenWaterData(sp.lat, sp.lon, config, riverResult.terminal_waterbody || null, sp.eta_hr);
        const owRes = computeOpenWater(data, config);
        owRes.continuation_of = {
            river: riverResult.river_name,
            entered: sp.name,
            river_eta_hr: sp.eta_hr,
        };
        owRes.warnings.unshift(`Continuation: river plume enters ${sp.name} at ~${sp.eta_hr} h; open-water hours below are ABSOLUTE from the spill (abs_hr).`);
        return owRes;
    });
}
/** Open-water result as GeoJSON (hulls, centroid track, shore impacts). */
function toOpenWaterGeoJson(ow) {
    const features = [{
            type: "Feature",
            properties: { kind: "ow_spill_point", waterbody: ow.waterbody.name, headline: ow.headline },
            geometry: { type: "Point", coordinates: [ow.spill_point.lon, ow.spill_point.lat] },
        }];
    features.push({
        type: "Feature",
        properties: { kind: "ow_centroid_track" },
        geometry: { type: "LineString", coordinates: ow.hourly.map((h) => [h.centroid.lon, h.centroid.lat]) },
    });
    for (const h of ow.hourly) {
        if (h.hull)
            features.push({
                type: "Feature",
                properties: { kind: "ow_hull", hour: h.hour, abs_hr: h.abs_hr, beached_count: h.beached_count },
                geometry: { type: "Polygon", coordinates: [h.hull] },
            });
    }
    for (const h of ow.uncertainty_hourly) {
        if (h.hull)
            features.push({
                type: "Feature",
                properties: { kind: "ow_uncertainty_hull", hour: h.hour },
                geometry: { type: "Polygon", coordinates: [h.hull] },
            });
    }
    for (const s of ow.shore_impacts) {
        features.push({
            type: "Feature",
            properties: {
                kind: "ow_shore_impact", first_hr: s.first_hr, median_hr: s.median_hr,
                share_pct: s.share_pct, length_m: s.length_m, boom_ft: s.boom ? s.boom.boom_ft : null,
            },
            geometry: { type: "LineString", coordinates: s.line },
        });
    }
    return { type: "FeatureCollection", features };
}


/***/ },

/***/ "esri/Graphic"
/*!*******************************!*\
  !*** external "esri/Graphic" ***!
  \*******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_Graphic__;

/***/ },

/***/ "esri/geometry/Point"
/*!**************************************!*\
  !*** external "esri/geometry/Point" ***!
  \**************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__;

/***/ },

/***/ "esri/geometry/Polyline"
/*!*****************************************!*\
  !*** external "esri/geometry/Polyline" ***!
  \*****************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__;

/***/ },

/***/ "esri/geometry/geometryEngine"
/*!***********************************************!*\
  !*** external "esri/geometry/geometryEngine" ***!
  \***********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_geometryEngine__;

/***/ },

/***/ "esri/layers/FeatureLayer"
/*!*******************************************!*\
  !*** external "esri/layers/FeatureLayer" ***!
  \*******************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__;

/***/ },

/***/ "esri/layers/GraphicsLayer"
/*!********************************************!*\
  !*** external "esri/layers/GraphicsLayer" ***!
  \********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__;

/***/ },

/***/ "jimu-arcgis"
/*!******************************!*\
  !*** external "jimu-arcgis" ***!
  \******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__;

/***/ },

/***/ "jimu-core"
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ },

/***/ "@emotion/react/jsx-runtime"
/*!************************************!*\
  !*** external "jimu-core/emotion" ***!
  \************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**************************************************************************!*\
  !*** ./your-extensions/widgets/spill-trace-snake/src/runtime/widget.tsx ***!
  \**************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");
/* harmony import */ var esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/layers/GraphicsLayer */ "esri/layers/GraphicsLayer");
/* harmony import */ var esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! esri/layers/FeatureLayer */ "esri/layers/FeatureLayer");
/* harmony import */ var esri_Graphic__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/Graphic */ "esri/Graphic");
/* harmony import */ var esri_geometry_Polyline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! esri/geometry/Polyline */ "esri/geometry/Polyline");
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var esri_geometry_geometryEngine__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! esri/geometry/geometryEngine */ "esri/geometry/geometryEngine");
/* harmony import */ var _trace_engine__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../trace-engine */ "./your-extensions/widgets/spill-trace-snake/src/trace-engine.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

/**
 * Spill Trajectory widget — runtime (Snake ICP clone).
 *
 * Click "Set spill point" → click the map → the golden-tested trace engine
 * (trace-engine.ts, parity-verified vs the Python oracle) draws an ephemeral
 * time-colored plume on a client-side GraphicsLayer with hourly markers,
 * plus an ETA-sorted strategy-site list and receptor warnings. A click on a
 * lake/reservoir (or a river trace that ends in one) runs the open-water
 * particle model instead of / after the river trace.
 * Nothing is persisted — Clear (or widget unmount) removes everything.
 *
 * Snake deltas vs the BNSF spill-trace widget (keep both in sync when
 * porting engine/UI updates): listSyncSiteCodeField ETA-band highlighting of
 * the app's site-list cards (own site table hidden), ⛶ full-map CSS maximize,
 * all-white text for the dark theme (except the pinned-bg warning box).
 */









const { useState, useRef, useCallback, useEffect } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
// ETA color bands: <3 hr / 3–12 hr / 12–24 hr
const BAND_COLORS = [
    [3, '#d7191c'],
    [12, '#fdae61'],
    [24, '#2c7bb6'],
];
const bandColor = (hr) => {
    for (const [lim, c] of BAND_COLORS)
        if (hr < lim)
            return c;
    return '#2c7bb6';
};
// WRI 2025 brand (see .claude/skills/wri-stack/references/brand-style.md).
// Rapids Gray panel, Mayday Crimson accent, no blue. The ETA ramp above and
// every `symbol:` colour below stay as they are: those are map graphics.
// NOTE this fork previously set color:'#fff' with NO background, i.e. white on
// white wherever the host app used a light theme.
const WRI = {
    surface: '#3A3C3C',
    accent: '#EC2329',
    text: '#e9eaea',
    dim: '#b8bcbc',
    border: '#55595a',
    rule: '#4a4d4d',
    warnBg: '#4a3a12',
    warnBorder: '#B8791B',
    warnText: '#f0e2c0',
};
/**
 * Repaint the ExB floating-panel title bar to the app's own header colour.
 * Same helper as the spill-trace widget - see the comment there. Injected once,
 * id-guarded, and left in place on unmount.
 */
const applyPanelHeaderTheme = () => {
    var _a, _b, _c;
    const ID = 'wri-panel-header-theme';
    if (typeof document === 'undefined' || document.getElementById(ID))
        return;
    let bg = '';
    let fg = '';
    try {
        const header = (_c = (_b = (_a = (0,jimu_core__WEBPACK_IMPORTED_MODULE_1__.getAppStore)()) === null || _a === void 0 ? void 0 : _a.getState()) === null || _b === void 0 ? void 0 : _b.appConfig) === null || _c === void 0 ? void 0 : _c.header;
        bg = (header === null || header === void 0 ? void 0 : header.backgroundColor) || '';
        fg = (header === null || header === void 0 ? void 0 : header.textColor) || '';
    }
    catch (e) { /* no app store - leave ExB's default */ }
    if (!bg)
        return;
    const el = document.createElement('style');
    el.id = ID;
    el.textContent =
        `.jimu-floating-panel-header{background:${bg} !important;}` +
            (fg
                ? `.jimu-floating-panel-header,.jimu-floating-panel-header .title,` +
                    `.jimu-floating-panel-header .jimu-btn{color:${fg} !important;}`
                : '');
    document.head.appendChild(el);
};
// ExB's .btn classes come from the host app's theme, which is light on several
// of these apps - they render as near-white slabs on Rapids Gray. Override
// inline: crimson fill for primary, outlined transparent for secondary.
const btnPrimary = {
    background: WRI.accent, color: '#fff', border: `1px solid ${WRI.accent}`,
};
const btnSecondary = {
    background: 'transparent', color: WRI.text, border: `1px solid ${WRI.border}`,
};
const fieldStyle = {
    background: '#242626', color: WRI.text,
    border: `1px solid ${WRI.border}`, borderRadius: 3,
};
const hexToRgb = (hex) => [
    parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16),
];
const normGuid = (v) => String(v || '').replace(/[{}]/g, '').toLowerCase();
const haversineKm = (aLat, aLon, bLat, bLon) => {
    const toR = Math.PI / 180;
    const dLat = (bLat - aLat) * toR;
    const dLon = (bLon - aLon) * toR;
    const s = Math.pow(Math.sin(dLat / 2), 2) +
        Math.cos(aLat * toR) * Math.cos(bLat * toR) * Math.pow(Math.sin(dLon / 2), 2);
    return 2 * 6371 * Math.asin(Math.sqrt(s));
};
const fmtMi = (km) => {
    const mi = km * 0.621371;
    return mi >= 10 ? `${Math.round(mi)} mi` : `${mi.toFixed(1)} mi`;
};
/** Nearest response assets (boom/skimmers/storage) by straight-line distance. */
function fetchNearestAssets(cfg, spill) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_4__["default"]({ url: cfg.url });
        const q = fl.createQuery();
        q.where = cfg.where || '1=1';
        q.outFields = Array.from(new Set([
            cfg.nameField, cfg.idField, cfg.boomFtField, cfg.skimmerEdrcField,
            cfg.storageBblField, cfg.statusField, cfg.locationField,
        ].filter(Boolean)));
        q.returnGeometry = true;
        q.outSpatialReference = { wkid: 4326 };
        const fs = yield fl.queryFeatures(q);
        const perSkimmer = (_a = cfg.edrcPerSkimmer) !== null && _a !== void 0 ? _a : 2931;
        const rows = fs.features
            .filter((f) => f.geometry && f.geometry.type === 'point')
            .map((f) => {
            const a = f.attributes;
            const g = f.geometry;
            const edrc = (cfg.skimmerEdrcField && a[cfg.skimmerEdrcField]) || 0;
            return {
                label: (cfg.idField && a[cfg.idField]) || a[cfg.nameField] || '?',
                name: a[cfg.nameField] || '',
                status: cfg.statusField ? a[cfg.statusField] : undefined,
                location: cfg.locationField ? a[cfg.locationField] : undefined,
                lat: g.y,
                lon: g.x,
                dist_km: haversineKm(spill.lat, spill.lon, g.y, g.x),
                boom_ft: (cfg.boomFtField && a[cfg.boomFtField]) || 0,
                skimmers: Math.round(edrc / perSkimmer),
                edrc_bbl_day: edrc,
                storage_bbl: (cfg.storageBblField && a[cfg.storageBblField]) || 0,
            };
        })
            .filter((r) => { var _a; return r.dist_km <= ((_a = cfg.maxDistanceKm) !== null && _a !== void 0 ? _a : 800); });
        rows.sort((x, y) => x.dist_km - y.dist_km);
        return rows.slice(0, (_b = cfg.maxResults) !== null && _b !== void 0 ? _b : 8);
    });
}
/** queryFeatures with resultOffset pagination — a single query is capped at the
 *  layer's maxRecordCount (often 2000); large GRP sets (e.g. WDOE's 2,870
 *  points) would silently truncate without this. */
function queryAllFeatures(fl, q) {
    return __awaiter(this, void 0, void 0, function* () {
        const out = [];
        q.num = 2000;
        for (;;) {
            ;
            q.start = out.length;
            const fs = yield fl.queryFeatures(q);
            out.push(...fs.features);
            if (!fs.exceededTransferLimit || fs.features.length === 0 || out.length > 50000)
                break;
        }
        return out;
    });
}
/** Sum geodesic feet of drawn boom lines per site key (e.g. Snake Boom_Lines). */
function fetchDrawnBoom(cfg) {
    return __awaiter(this, void 0, void 0, function* () {
        const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_4__["default"]({ url: cfg.url });
        const q = fl.createQuery();
        q.where = cfg.where || '1=1';
        q.outFields = [cfg.siteKeyField];
        q.returnGeometry = true;
        q.outSpatialReference = { wkid: 4326 };
        const features = yield queryAllFeatures(fl, q);
        const out = new Map();
        for (const f of features) {
            const key = normGuid(f.attributes[cfg.siteKeyField]);
            if (!key || !f.geometry)
                continue;
            const ft = (0,esri_geometry_geometryEngine__WEBPACK_IMPORTED_MODULE_8__.geodesicLength)(f.geometry, 'feet');
            if (ft > 0)
                out.set(key, (out.get(key) || 0) + ft);
        }
        return out;
    });
}
const Widget = (props) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    const [jmv, setJmv] = useState(null);
    const [arming, setArming] = useState(false);
    const [running, setRunning] = useState(false);
    // v1.12.2: the spill point of a FAILED run (USGS outage, timeout) so the panel can
    // offer a Retry without re-arming the map click
    const [failedPoint, setFailedPoint] = useState(null);
    const [status, setStatus] = useState('Click "Set spill point", then click the water (river, lake, or reservoir).');
    const [result, setResult] = useState(null);
    const [safety, setSafety] = useState((_a = props.config.safetyFactor) !== null && _a !== void 0 ? _a : 1.5);
    const [diag, setDiag] = useState([]);
    const [hidden, setHidden] = useState(false);
    const [assets, setAssets] = useState(null);
    const layerRef = useRef(null);
    const clickHandleRef = useRef(null);
    // cached hydrology for the current spill point — safety-factor changes
    // recompute from this instantly instead of re-fetching NLDI/NWIS.
    // mode 'open-water' caches owData instead (SF does not apply there).
    const cacheRef = useRef(null);
    // reservoir-continuation cache: wind + lake polygon per impoundment stop
    // point — SF re-runs only shift the entry clock (rebaseOpenWaterData)
    const owContRef = useRef(null);
    // ---- ICP list sync (Snake clone only): tint the app's site-list cards by ETA
    // band so the left panel mirrors the plume colors. Card matching is by the value
    // of config.listSyncSiteCodeField (must also be in the site layer's extraFields);
    // the field's value must appear verbatim in the card text (site_code does).
    // Open-water site rows carry the same extraFields with ABSOLUTE eta_hr, so
    // lake/continuation impacts highlight the list identically.
    const listSyncField = props.config.listSyncSiteCodeField || '';
    const listObsRef = useRef(null);
    const listRowsRef = useRef([]);
    const paintStatsRef = useRef('');
    const [paintStats, setPaintStats] = useState('');
    const paintListCards = () => {
        if (!listSyncField)
            return;
        const marks = listRowsRef.current
            .filter((s) => s[listSyncField] != null && s.eta_hr != null)
            .map((s) => [String(s[listSyncField]).trim(), bandColor(s.eta_hr)]);
        // the card class is built dynamically (list-card-viewer / -editor / -content):
        // match any list-card* element but paint only the OUTERMOST one per card
        const els = Array.from(document.querySelectorAll('[class*="list-card"]'))
            .filter((el) => { var _a; return !((_a = el.parentElement) === null || _a === void 0 ? void 0 : _a.closest('[class*="list-card"]')); });
        let painted = 0;
        els.forEach((el) => {
            const txt = el.textContent || '';
            const hit = marks.find(([code]) => code.length > 0 && txt.indexOf(code) >= 0);
            if (hit) {
                painted++;
                el.style.borderLeft = '4px solid ' + hit[1];
                el.style.background = hit[1] + '26';
            }
            else {
                el.style.borderLeft = '';
                el.style.background = '';
            }
        });
        const stats = marks.length === 0
            ? ''
            : `${painted} of ${els.length} visible cards marked · ${marks.length} sites in path`;
        if (paintStatsRef.current !== stats) {
            paintStatsRef.current = stats;
            setPaintStats(stats);
        }
    };
    const clearListSync = () => {
        if (listObsRef.current) {
            listObsRef.current.disconnect();
            listObsRef.current = null;
        }
        listRowsRef.current = [];
        paintStatsRef.current = '';
        setPaintStats('');
        document.querySelectorAll('[class*="list-card"]').forEach((el) => {
            el.style.borderLeft = '';
            el.style.background = '';
        });
    };
    const armListSync = (rows) => {
        if (!listSyncField)
            return;
        listRowsRef.current = rows || [];
        paintListCards();
        if (!listObsRef.current) {
            // re-paint when the list re-renders (scroll/filter/search); childList-only
            // observation so our own style writes cannot re-trigger it
            let pending = false;
            const obs = new MutationObserver(() => {
                if (pending)
                    return;
                pending = true;
                requestAnimationFrame(() => { pending = false; paintListCards(); });
            });
            obs.observe(document.body, { childList: true, subtree: true });
            listObsRef.current = obs;
        }
    };
    // one graphics layer per widget lifetime; removed on unmount (ephemeral)
    useEffect(() => { applyPanelHeaderTheme(); }, []);
    useEffect(() => {
        return () => {
            if (clickHandleRef.current)
                clickHandleRef.current.remove();
            if (layerRef.current && jmv)
                jmv.view.map.remove(layerRef.current);
            clearListSync();
            if (maxedRef.current)
                setMapMaximized(false);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jmv]);
    const ensureLayer = (view) => {
        if (!layerRef.current) {
            layerRef.current = new esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_3__["default"]({ title: 'Spill trajectory (ephemeral)', listMode: 'hide' });
            view.map.add(layerRef.current);
        }
        return layerRef.current;
    };
    // ---- providers: wrap configured layers for the engine ----
    // Failures are reported to the diagnostics list instead of killing the trace.
    const makeSiteProvider = (lc, defaultBuffer, label, notes) => {
        var _a;
        return ({
            buffer_m: (_a = lc.bufferM) !== null && _a !== void 0 ? _a : defaultBuffer,
            fetch: () => __awaiter(void 0, void 0, void 0, function* () {
                var _a;
                try {
                    const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_4__["default"]({ url: lc.url });
                    const q = fl.createQuery();
                    q.where = lc.where || '1=1';
                    const ne = lc.noEquipment;
                    q.outFields = Array.from(new Set([lc.nameField, ...(lc.extraFields || []), ...((ne === null || ne === void 0 ? void 0 : ne.field) ? [ne.field] : [])]));
                    q.returnGeometry = true;
                    q.outSpatialReference = { wkid: 4326 };
                    const feats = yield queryAllFeatures(fl, q);
                    const rows = feats
                        .filter((f) => f.geometry && f.geometry.type === 'point')
                        .map((f) => {
                        var _a, _b;
                        const g = f.geometry;
                        const row = { name: f.attributes[lc.nameField], lat: g.y, lon: g.x };
                        for (const ef of lc.extraFields || [])
                            row[ef] = f.attributes[ef];
                        if ((ne === null || ne === void 0 ? void 0 : ne.field) && ((_a = ne.values) === null || _a === void 0 ? void 0 : _a.length)) {
                            const v = String((_b = f.attributes[ne.field]) !== null && _b !== void 0 ? _b : '').trim().toUpperCase();
                            if (ne.values.some((x) => String(x).trim().toUpperCase() === v))
                                row.__noBoom = true;
                        }
                        return row;
                    });
                    notes.push(`${label}: ${rows.length} point features loaded (buffer ${(_a = lc.bufferM) !== null && _a !== void 0 ? _a : defaultBuffer} m)`);
                    return rows;
                }
                catch (e) {
                    notes.push(`${label} FAILED: ${String(e).slice(0, 100)}`);
                    return [];
                }
            }),
        });
    };
    const makeWidthProvider = () => {
        const wl = props.config.widthLayer;
        if (!wl || !wl.url)
            return null;
        const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_4__["default"]({ url: wl.url });
        return (env) => __awaiter(void 0, void 0, void 0, function* () {
            const q = fl.createQuery();
            q.where = wl.where || '1=1';
            q.geometry = Object.assign(Object.assign({ type: 'extent' }, env), { spatialReference: { wkid: 4326 } });
            q.spatialRelationship = 'intersects';
            q.outFields = [wl.widthField];
            q.returnGeometry = true;
            q.outSpatialReference = { wkid: 4326 };
            const fs = yield fl.queryFeatures(q);
            const mids = [];
            for (const f of fs.features) {
                const g = f.geometry;
                if (g && g.paths && g.paths.length) {
                    const p = g.paths[0];
                    const m = p[Math.floor(p.length / 2)];
                    mids.push({ lat: m[1], lon: m[0], width: f.attributes[wl.widthField] || 0 });
                }
            }
            return mids;
        });
    };
    // ---- drawing ----
    const draw = (view, res, spill) => {
        const layer = ensureLayer(view);
        layer.removeAll();
        // spill point
        layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
            geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: spill.lat, longitude: spill.lon }),
            symbol: {
                type: 'simple-marker', style: 'x', size: 14,
                outline: { color: '#000', width: 3 },
            },
            popupTemplate: { title: 'Spill point', content: `${spill.lat.toFixed(5)}, ${spill.lon.toFixed(5)}` },
        }));
        // trace polyline, split into ETA color bands
        const rows = res.trace;
        let bandStart = 0;
        for (let i = 1; i <= rows.length; i++) {
            const done = i === rows.length;
            const bandChanged = !done && bandColor(rows[i].cum_time) !== bandColor(rows[bandStart].cum_time);
            if (done || bandChanged) {
                const seg = rows.slice(bandStart, Math.min(i + 1, rows.length));
                layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                    geometry: new esri_geometry_Polyline__WEBPACK_IMPORTED_MODULE_6__["default"]({ paths: [seg.map((r) => [r.lon, r.lat])], spatialReference: { wkid: 4326 } }),
                    symbol: { type: 'simple-line', color: bandColor(rows[bandStart].cum_time), width: 4 },
                }));
                bandStart = i;
            }
        }
        // Jobson uncertainty bands: translucent underlay from bulk (peak) position
        // to farthest credible (99% leading) position at each hour
        for (const h of res.hourly) {
            if (!h.band)
                continue;
            const i0 = Math.min(h.band.peak.i, h.band.fastest.i);
            const i1 = Math.max(h.band.peak.i, h.band.fastest.i);
            if (i1 <= i0)
                continue;
            const seg = rows.slice(i0, i1 + 1);
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Polyline__WEBPACK_IMPORTED_MODULE_6__["default"]({ paths: [seg.map((r) => [r.lon, r.lat])], spatialReference: { wkid: 4326 } }),
                symbol: { type: 'simple-line', color: [...hexToRgb(bandColor(h.hour)), 0.28], width: 14, cap: 'round' },
            }));
        }
        // hourly markers + labels
        for (const h of res.hourly) {
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: h.lat, longitude: h.lon }),
                symbol: {
                    type: 'simple-marker', size: 7, color: bandColor(h.hour),
                    outline: { color: '#fff', width: 1 },
                },
                popupTemplate: {
                    title: `Hour ${h.hour}`,
                    content: `${h.cum_dist_km.toFixed(1)} km downstream · ${h.velocity_mph.toFixed(1)} mph`,
                },
            }));
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: h.lat, longitude: h.lon }),
                symbol: {
                    type: 'text',
                    text: `${h.hour} hr`,
                    color: bandColor(h.hour),
                    haloColor: '#ffffff',
                    haloSize: 1.5,
                    yoffset: 9,
                    font: { size: 10, weight: 'bold', family: 'sans-serif' },
                },
            }));
        }
    };
    // ---- nearest response assets (boom/skimmers/storage) ----
    const drawAssets = (view, rows) => {
        const layer = ensureLayer(view);
        for (const r of rows) {
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: r.lat, longitude: r.lon }),
                symbol: {
                    type: 'simple-marker', style: 'diamond', size: 11, color: '#f5a623',
                    outline: { color: '#000', width: 1.5 },
                },
                popupTemplate: {
                    title: r.label,
                    content: `${r.name}<br>${r.location || ''}` +
                        `<br>Boom ${r.boom_ft.toLocaleString()} ft · ${r.skimmers} drum skimmer(s) · storage ${Math.round(r.storage_bbl)} bbl` +
                        `<br>${fmtMi(r.dist_km)} straight-line from spill point` +
                        (r.status ? `<br>Status: ${r.status}` : ''),
                },
            }));
        }
    };
    const loadAssets = (lat, lon) => {
        var _a, _b;
        const ac = props.config.assetLayer;
        if (!(ac === null || ac === void 0 ? void 0 : ac.url))
            return;
        const c = cacheRef.current;
        fetchNearestAssets((_b = (_a = ac.asMutable) === null || _a === void 0 ? void 0 : _a.call(ac, { deep: true })) !== null && _b !== void 0 ? _b : ac, { lat, lon }).then((rows) => {
            if (cacheRef.current !== c || !jmv)
                return; // superseded by a newer run
            if (c)
                c.assets = rows;
            setAssets(rows);
            drawAssets(jmv.view, rows);
            setDiag((d) => [...d, `Response assets: ${rows.length} nearest oil-spill asset(s) loaded.`]);
        }).catch((e) => {
            if (cacheRef.current !== c)
                return;
            setDiag((d) => [...d, `Asset layer FAILED: ${String(e).slice(0, 100)}`]);
        });
    };
    // ---- open-water drawing (engine v1.7: lakes/reservoirs, GNOME-class) ----
    const owHullHours = (ow) => {
        const avail = ow.hourly.map((h) => h.hour);
        const want = [3, 6, 12, ow.duration_hr].filter((h) => avail.includes(h));
        if (!want.length && avail.length)
            want.push(avail[avail.length - 1]);
        return want;
    };
    const drawOpenWater = (view, ow, append = false) => {
        var _a, _b;
        const layer = ensureLayer(view);
        if (!append)
            layer.removeAll();
        const absHr = (h) => (ow.start_offset_hr || 0) + h;
        // minimum-regret envelope (final uncertainty hull) under everything
        const lastU = ow.uncertainty_hourly[ow.uncertainty_hourly.length - 1];
        if (lastU === null || lastU === void 0 ? void 0 : lastU.hull) {
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: { type: 'polygon', rings: [lastU.hull], spatialReference: { wkid: 4326 } },
                symbol: {
                    type: 'simple-fill', color: [120, 120, 120, 0.08],
                    outline: { color: [90, 90, 90, 0.8], width: 1.5, style: 'dash' },
                },
                popupTemplate: {
                    title: 'Uncertainty envelope',
                    content: `Minimum-regret footprint at hour ${lastU.hour} — plan to this outline, not the best guess.`,
                },
            }));
        }
        // best-guess hulls, latest first so early (small) hulls stay on top
        const hrs = owHullHours(ow);
        for (const hr of [...hrs].reverse()) {
            const h = ow.hourly.find((x) => x.hour === hr);
            if (!(h === null || h === void 0 ? void 0 : h.hull))
                continue;
            const c = bandColor(absHr(hr));
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: { type: 'polygon', rings: [h.hull], spatialReference: { wkid: 4326 } },
                symbol: { type: 'simple-fill', color: [...hexToRgb(c), 0.15], outline: { color: c, width: 2 } },
                popupTemplate: {
                    title: `Hour ${absHr(hr)}${ow.start_offset_hr ? ' (absolute from spill)' : ''}`,
                    content: `Best-guess plume footprint · ${h.beached_count}/${ow.stats.n_particles} particles ashore`
                        + (h.exited_count ? ` · ${h.exited_count} left the modeled area (past the international/data boundary)` : ''),
                },
            }));
        }
        // centroid drift track + labels at drawn hulls
        if (ow.hourly.length > 1) {
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Polyline__WEBPACK_IMPORTED_MODULE_6__["default"]({
                    paths: [ow.hourly.map((h) => [h.centroid.lon, h.centroid.lat])],
                    spatialReference: { wkid: 4326 },
                }),
                symbol: { type: 'simple-line', color: [40, 40, 40, 0.9], width: 2, style: 'short-dot' },
            }));
            for (const hr of hrs) {
                const h = ow.hourly.find((x) => x.hour === hr);
                if (!h)
                    continue;
                layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                    geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: h.centroid.lat, longitude: h.centroid.lon }),
                    symbol: {
                        type: 'text', text: `${absHr(hr)} hr`, color: bandColor(absHr(hr)),
                        haloColor: '#ffffff', haloSize: 1.5, yoffset: 8,
                        font: { size: 10, weight: 'bold', family: 'sans-serif' },
                    },
                }));
            }
        }
        // shoreline impacts — the actionable output
        for (const s of ow.shore_impacts) {
            const c = bandColor((_a = s.first_abs_hr) !== null && _a !== void 0 ? _a : s.first_hr);
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
                geometry: new esri_geometry_Polyline__WEBPACK_IMPORTED_MODULE_6__["default"]({ paths: [s.line], spatialReference: { wkid: 4326 } }),
                symbol: { type: 'simple-line', color: c, width: 6, cap: 'round' },
                popupTemplate: {
                    title: `Shoreline impact — first arrival ~${(_b = s.first_abs_hr) !== null && _b !== void 0 ? _b : s.first_hr} hr`,
                    content: `${s.share_pct}% of spill (${s.count} particles) · median arrival ${s.median_hr} hr · ` +
                        `${(s.length_m / 1000).toFixed(1)} km of shore` +
                        (s.boom ? ` · protective boom ~${s.boom.boom_ft.toLocaleString()} ft (${s.boom.anchors} anchor sets)` : ''),
                },
            }));
        }
        // entry/spill point
        layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_5__["default"]({
            geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_7__["default"]({ latitude: ow.spill_point.lat, longitude: ow.spill_point.lon }),
            symbol: { type: 'simple-marker', style: 'x', size: 14, outline: { color: '#000', width: 3 } },
            popupTemplate: {
                title: append ? 'Water entry point' : 'Spill point',
                content: `${ow.spill_point.lat.toFixed(5)}, ${ow.spill_point.lon.toFixed(5)}` +
                    (ow.start_offset_hr ? ` · river plume arrives ~${ow.start_offset_hr} hr` : ''),
            },
        }));
    };
    const owConfig = () => {
        var _a, _b, _c, _d;
        return ({
            verbose: false,
            openWater: (_d = (_c = (_b = (_a = props.config.openWater) === null || _a === void 0 ? void 0 : _a.asMutable) === null || _b === void 0 ? void 0 : _b.call(_a, { deep: true })) !== null && _c !== void 0 ? _c : props.config.openWater) !== null && _d !== void 0 ? _d : {},
        });
    };
    // reservoir continuation: river trace ended in a lake → keep going as open water
    const continuationFor = (res) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b;
        const sp = res.impound_stop_point || res.coastal_stop_point;
        const key = `${sp.lat.toFixed(4)},${sp.lon.toFixed(4)}`;
        if (!owContRef.current || owContRef.current.key !== key) {
            // reuse the river run's already-fetched site features (no second layer query)
            const cachedProviders = (((_b = (_a = cacheRef.current) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.siteSets) || []).map((s) => ({
                name: s.name, buffer_m: s.buffer_m, fetch: () => __awaiter(void 0, void 0, void 0, function* () { return s.feats; }),
            }));
            const data = yield (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.fetchOpenWaterData)(sp.lat, sp.lon, Object.assign(Object.assign({}, owConfig()), { siteProviders: cachedProviders }), res.terminal_waterbody || null, sp.eta_hr);
            owContRef.current = { key, data };
        }
        const ow = (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.computeOpenWater)((0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.rebaseOpenWaterData)(owContRef.current.data, sp.eta_hr), owConfig());
        ow.continuation_of = { river: res.river_name, entered: sp.name, river_eta_hr: sp.eta_hr };
        ow.warnings.unshift(`Continuation: river plume enters ${sp.name} at ~${sp.eta_hr} h — open-water hours are ABSOLUTE from the spill.`);
        return ow;
    });
    // ---- model config + equipment + compute/render (pure, reusable on cached data) ----
    const modelCfg = (sf) => {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        return ({
            safetyFactor: sf,
            timingModel: (_a = props.config.timingModel) !== null && _a !== void 0 ? _a : 'hydraulic',
            minStreamOrder: (_b = props.config.minStreamOrder) !== null && _b !== void 0 ? _b : 4,
            maxHours: (_c = props.config.maxHours) !== null && _c !== void 0 ? _c : 24,
            maxDistanceKm: (_d = props.config.maxDistanceKm) !== null && _d !== void 0 ? _d : 300,
            // Canadian corridor files (engine v1.6) — URLs or inline docs
            corridors: (_h = (_g = (_f = (_e = props.config.corridors) === null || _e === void 0 ? void 0 : _e.asMutable) === null || _f === void 0 ? void 0 : _f.call(_e, { deep: true })) !== null && _g !== void 0 ? _g : props.config.corridors) !== null && _h !== void 0 ? _h : [],
            verbose: false,
        });
    };
    const applyEquipment = (res, drawn) => {
        var _a, _b, _c, _d, _e;
        const eq = props.config.equipment;
        if ((eq === null || eq === void 0 ? void 0 : eq.enabled) === false)
            return;
        const rules = {
            entrainmentMs: (_a = eq === null || eq === void 0 ? void 0 : eq.entrainmentMs) !== null && _a !== void 0 ? _a : 0.35,
            anchorSpacingFt: (_b = eq === null || eq === void 0 ? void 0 : eq.anchorSpacingFt) !== null && _b !== void 0 ? _b : 100,
            reservePct: (_c = eq === null || eq === void 0 ? void 0 : eq.reservePct) !== null && _c !== void 0 ? _c : 20,
        };
        for (const s of res.sites) {
            if (s.__noBoom)
                continue; // notification-only point — list it, no boom
            const key = normGuid((_e = (_d = s.GlobalID) !== null && _d !== void 0 ? _d : s.globalid) !== null && _e !== void 0 ? _e : s.GLOBALID);
            const drawnFt = key ? drawn.get(key) : undefined;
            if (drawnFt) {
                const boomFt = Math.ceil(drawnFt / 50) * 50;
                s.boom = {
                    boom_ft: boomFt,
                    anchors: Math.max(2, Math.ceil(boomFt / rules.anchorSpacingFt) + 1),
                    source: 'drawn',
                };
            }
            else {
                const est = (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.estimateBoomNeeds)(s.river_width_m, s.velocity_ms, rules);
                if (est)
                    s.boom = Object.assign(Object.assign({}, est), { source: 'est' });
            }
        }
    };
    const computeAndRender = (sf, fromCache = false) => {
        var _a, _b, _c;
        const c = cacheRef.current;
        if (!c || !jmv)
            return;
        const res = (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.computeTrace)(c.data, modelCfg(sf));
        applyEquipment(res, c.drawn);
        draw(jmv.view, res, { lat: c.lat, lon: c.lon });
        if (c.assets)
            drawAssets(jmv.view, c.assets); // draw() wiped the layer
        if (layerRef.current)
            layerRef.current.visible = true;
        setHidden(false);
        setResult(res);
        armListSync(res.sites || []);
        setDiag([...c.fetchNotes, `${res.sites.length} site(s) within buffer of the trace.`]);
        setStatus(`${res.river_name || 'Trace'} — ${res.distance_km_24h.toFixed(1)} km in ≤ ${(_a = props.config.maxHours) !== null && _a !== void 0 ? _a : 24} h` +
            (fromCache ? ' · recomputed instantly from cached hydrology' : ''));
        // reservoir continuation (async — river result is already on screen)
        const owCfg = props.config.openWater || {};
        if ((res.impound_stop_point || res.coastal_stop_point) && ((_b = owCfg.enabled) !== null && _b !== void 0 ? _b : true) && ((_c = owCfg.continueAtImpoundment) !== null && _c !== void 0 ? _c : true)) {
            continuationFor(res).then((ow) => {
                if (cacheRef.current !== c)
                    return; // superseded by a newer run
                res.open_water = ow;
                drawOpenWater(jmv.view, ow, true);
                setResult(Object.assign({}, res));
                // river sites first so an earlier river ETA wins for duplicate sites
                armListSync([...(res.sites || []), ...(ow.sites || [])]);
                setStatus((s) => `${s} · continues into ${ow.waterbody.name}`);
            }).catch((e) => {
                if (cacheRef.current !== c)
                    return;
                setStatus((s) => `${s} · continuation unavailable (${String(e).slice(0, 60)})`);
            });
        }
    };
    // ---- run ----
    // v1.12.2: the run is separate from the map click so a failed run can be retried
    // from the panel (same point) without re-arming the click
    const runAt = useCallback((lat, lon) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b;
        if (!jmv || running)
            return;
        setRunning(true);
        setFailedPoint(null);
        setResult(null);
        setDiag([]);
        setAssets(null);
        setStatus(`Tracing from ${lat.toFixed(4)}, ${lon.toFixed(4)}…`);
        // v1.12.2: the engine reports each network phase — show it instead of a silent spinner
        const onProgress = (msg) => setStatus(msg);
        const notes = [];
        try {
            const cfg = props.config;
            const siteLayers = (cfg.siteLayers || []);
            const receptorLayers = (cfg.receptorLayers || []);
            if (!siteLayers.length)
                notes.push('No site layers configured — add them in the widget settings (Site layers JSON).');
            // v1.7 dispatch: a click inside a lake/reservoir runs the open-water
            // particle model (dam tailraces still route to the river)
            const disp = yield (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.resolveTraceMode)(lat, lon, Object.assign(Object.assign(Object.assign({}, modelCfg(1)), owConfig()), { onProgress }));
            if (disp.probe_failed)
                notes.push(`⚠ ${disp.probe_failed}`);
            if (disp.source_note)
                notes.push(disp.source_note);
            if (disp.mode === 'open-water') {
                setStatus(`Open water (${disp.waterbody.name}) — running wind-drift particle model…`);
                const owData = yield (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.fetchOpenWaterData)(lat, lon, Object.assign(Object.assign({}, owConfig()), { onProgress, siteProviders: siteLayers.map((lc, i) => makeSiteProvider(lc, 500, `Site layer ${i + 1}`, notes)) }), disp.waterbody);
                const owRes = (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.computeOpenWater)(owData, owConfig());
                cacheRef.current = { lat, lon, mode: 'open-water', owData, fetchNotes: notes.slice() };
                drawOpenWater(jmv.view, owRes);
                if (layerRef.current)
                    layerRef.current.visible = true;
                setHidden(false);
                setResult(owRes);
                armListSync(owRes.sites || []);
                setDiag([...notes,
                    `${owRes.stats.n_particles} particles · ${owRes.runRecord.shoreline_segments} shoreline segments · ${owRes.stats.compute_ms} ms`]);
                setStatus(`${disp.waterbody.name} — open-water drift, ${owRes.duration_hr} h · ${owRes.shore_impacts.length} shoreline impact(s)`);
                loadAssets(lat, lon);
                return;
            }
            // fetch everything once (trace, flows, widths, site/receptor features)
            const data = yield (0,_trace_engine__WEBPACK_IMPORTED_MODULE_9__.fetchTraceData)(lat, lon, Object.assign(Object.assign({}, modelCfg(safety)), { onProgress, widthProvider: makeWidthProvider(), siteProviders: siteLayers.map((lc, i) => makeSiteProvider(lc, 500, `Site layer ${i + 1}`, notes)), receptorProviders: receptorLayers.map((lc, i) => makeSiteProvider(lc, 800, `Receptor layer ${i + 1}`, notes)) }));
            // drawn boom lines: per-site-layer boomLayer (+ legacy global equipment.boomLayer)
            const drawn = new Map();
            const eq = cfg.equipment;
            if ((eq === null || eq === void 0 ? void 0 : eq.enabled) !== false) {
                const boomCfgs = [];
                for (const lc of siteLayers)
                    if ((_a = lc.boomLayer) === null || _a === void 0 ? void 0 : _a.url)
                        boomCfgs.push(lc.boomLayer);
                if ((_b = eq === null || eq === void 0 ? void 0 : eq.boomLayer) === null || _b === void 0 ? void 0 : _b.url)
                    boomCfgs.push(eq.boomLayer);
                const seen = new Set();
                for (const bc of boomCfgs) {
                    const sig = `${bc.url}|${bc.siteKeyField}`;
                    if (seen.has(sig))
                        continue;
                    seen.add(sig);
                    try {
                        const m = yield fetchDrawnBoom(bc);
                        m.forEach((v, k) => drawn.set(k, (drawn.get(k) || 0) + v));
                        notes.push(`Boom lines (${sig.split('/').slice(-2)[0]}): drawn footage for ${m.size} site(s)`);
                    }
                    catch (e) {
                        notes.push(`Boom layer FAILED: ${String(e).slice(0, 90)}`);
                    }
                }
            }
            cacheRef.current = { lat, lon, data, drawn, fetchNotes: notes.slice() };
            computeAndRender(safety);
            loadAssets(lat, lon);
        }
        catch (e) {
            setStatus(`Trace failed: ${String(e).slice(0, 120)}`);
            setDiag(notes);
            setFailedPoint({ lat, lon });
        }
        finally {
            setRunning(false);
        }
    }), [jmv, running, safety, props.config]);
    const armClick = useCallback(() => {
        if (!jmv || arming || running)
            return;
        setArming(true);
        setStatus('Click the spill location on the map…');
        clickHandleRef.current = jmv.view.on('click', (evt) => {
            clickHandleRef.current.remove();
            clickHandleRef.current = null;
            setArming(false);
            const mp = evt.mapPoint;
            runAt(mp.latitude, mp.longitude);
        });
    }, [jmv, arming, running, runAt]);
    const clearAll = () => {
        if (clickHandleRef.current) {
            clickHandleRef.current.remove();
            clickHandleRef.current = null;
        }
        if (layerRef.current)
            layerRef.current.removeAll();
        clearListSync();
        cacheRef.current = null;
        owContRef.current = null;
        setArming(false);
        setFailedPoint(null);
        setResult(null);
        setDiag([]);
        setAssets(null);
        setHidden(false);
        setStatus('Cleared. Click "Set spill point" to run again.');
    };
    // full-page map: CSS maximize instead of the Fullscreen API — everything stays
    // mounted (plume, panels, popups) and this floating panel remains on top;
    // Esc or the button exits
    const [maxed, setMaxed] = useState(false);
    const maxedRef = useRef(false);
    const escHandlerRef = useRef(null);
    const setMapMaximized = (on) => {
        var _a;
        const el = document.querySelector('[data-widgetid="' + (((_a = props.useMapWidgetIds) === null || _a === void 0 ? void 0 : _a[0]) || '') + '"]');
        if (!el)
            return;
        if (on) {
            el.style.position = 'fixed';
            el.style.inset = '0';
            el.style.width = '100vw';
            el.style.height = '100vh';
            el.style.zIndex = '999';
            const esc = (e) => { if (e.key === 'Escape')
                setMapMaximized(false); };
            escHandlerRef.current = esc;
            document.addEventListener('keydown', esc);
        }
        else {
            el.style.position = '';
            el.style.inset = '';
            el.style.width = '';
            el.style.height = '';
            el.style.zIndex = '';
            if (escHandlerRef.current) {
                document.removeEventListener('keydown', escHandlerRef.current);
                escHandlerRef.current = null;
            }
        }
        maxedRef.current = on;
        setMaxed(on);
        window.dispatchEvent(new Event('resize'));
    };
    const toggleFullMap = () => setMapMaximized(!maxedRef.current);
    // briefing toggle: hide/show the trajectory graphics WITHOUT touching the
    // cached run — presenter can flip the model off during a slide and back
    const toggleVisible = () => {
        if (!layerRef.current)
            return;
        const v = !layerRef.current.visible;
        layerRef.current.visible = v;
        setHidden(!v);
    };
    const isOpenWater = (result === null || result === void 0 ? void 0 : result.mode) === 'open-water';
    const sites = (isOpenWater ? [] : result === null || result === void 0 ? void 0 : result.sites) || [];
    const warnings = (result === null || result === void 0 ? void 0 : result.warnings) || [];
    // compact per-run summary when the app list carries the site display
    const ListSyncSummary = ({ rows, label }) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { margin: '6px 0', fontSize: 12 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("b", { children: [rows.length, " site", rows.length > 1 ? 's' : '', " ", label] }), " \u2014 highlighted in the site list by ETA band.", rows.some((s) => s.boom) && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginTop: 2 }, children: ["Boom totals (", rows.filter((s) => { var _a; return ((_a = s.boom) === null || _a === void 0 ? void 0 : _a.source) === 'drawn'; }).length, " drawn \u2713 /", ' ', rows.filter((s) => { var _a; return ((_a = s.boom) === null || _a === void 0 ? void 0 : _a.source) === 'est'; }).length, " est):", ' ', rows.reduce((t, s) => { var _a; return t + (((_a = s.boom) === null || _a === void 0 ? void 0 : _a.boom_ft) || 0); }, 0).toLocaleString(), " ft \u00B7", ' ', rows.reduce((t, s) => { var _a; return t + (((_a = s.boom) === null || _a === void 0 ? void 0 : _a.anchors) || 0); }, 0), " anchors"] })), paintStats && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginTop: 2, opacity: 0.7 }, children: ["list sync: ", paintStats] }))] }));
    // shared panel for a lake/reservoir result (primary run or continuation)
    const OpenWaterPanel = ({ ow }) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { marginBottom: 6 }, children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", { children: ow.headline }) }), ow.shore_impacts.length > 0
                ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("thead", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { textAlign: 'left', borderBottom: `1px solid ${WRI.border}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "First arrival" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Shore" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "%" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Boom (protective)" })] }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tbody", { children: ow.shore_impacts.map((s, i) => {
                                var _a;
                                const hr = (_a = s.first_abs_hr) !== null && _a !== void 0 ? _a : s.first_hr;
                                return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { borderBottom: `1px solid ${WRI.rule}` }, title: `${s.count} particles · median arrival ${s.median_hr} hr`, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: {
                                                        display: 'inline-block', width: 10, height: 10, borderRadius: 5,
                                                        background: bandColor(hr), marginRight: 4,
                                                    } }), hr, " hr"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '2px 4px' }, children: [(s.length_m / 1000).toFixed(1), " km"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '2px 4px' }, children: [s.share_pct, "%"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: s.boom ? `${s.boom.boom_ft.toLocaleString()} ft` : '—' })] }, i));
                            }) })] })
                : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.dim }, children: ["No shoreline arrival within ", ow.duration_hr, " h (best guess) \u2014 watch the uncertainty envelope."] }), listSyncField && ow.sites.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ListSyncSummary, { rows: ow.sites, label: "in the drift path" })), !listSyncField && ow.sites.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse', marginTop: 6 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("thead", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { textAlign: 'left', borderBottom: `1px solid ${WRI.border}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "ETA" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Site" })] }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tbody", { children: ow.sites.map((s, i) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { borderBottom: `1px solid ${WRI.rule}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: {
                                                display: 'inline-block', width: 10, height: 10, borderRadius: 5,
                                                background: bandColor(s.eta_hr), marginRight: 4,
                                            } }), s.eta_hr.toFixed(1), " hr"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: s.name })] }, i))) })] })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: WRI.dim, marginTop: 4 }, children: "Filled outlines = best-guess plume at labeled hours \u00B7 dashed grey = minimum-regret envelope (plan to this) \u00B7 thick shore lines = predicted impacts \u00B7 protective boom = shore length +20%, 50-ft sticks." })] }));
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget", style: {
            padding: 10, overflow: 'auto', fontSize: 13,
            color: WRI.text, background: WRI.surface, height: '100%',
        }, children: [((_b = props.useMapWidgetIds) === null || _b === void 0 ? void 0 : _b.length) > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: props.useMapWidgetIds[0], onActiveViewChange: (v) => setJmv(v) })), !((_c = props.useMapWidgetIds) === null || _c === void 0 ? void 0 : _c.length) && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: '#ff8a80' }, children: "Select a Map widget in this widget's settings." })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, marginBottom: 8 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-primary btn-sm", style: btnPrimary, disabled: !jmv || arming || running, onClick: armClick, children: arming ? 'Click the map…' : running ? 'Tracing…' : 'Set spill point' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: btnSecondary, disabled: running, onClick: clearAll, children: "Clear" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: btnSecondary, title: "Toggle full-page map (plume stays visible; this panel stays on top; Esc exits)", onClick: toggleFullMap, children: maxed ? '⛶ Exit full' : '⛶ Full map' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: btnSecondary, disabled: !result, onClick: toggleVisible, title: "Hide/show the trajectory on the map without losing the run (briefings)", children: hidden ? '👁 Show' : '👁 Hide' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: btnSecondary, disabled: !result, title: "Copy run provenance record (JSON) for after-action documentation \u2014 includes a replay URL", onClick: () => {
                            if (!(result === null || result === void 0 ? void 0 : result.runRecord) || !cacheRef.current)
                                return;
                            const rec = Object.assign({}, result.runRecord);
                            const u = new URL('https://whitewaterrescue.github.io/wri-exb-widgets/embed/');
                            u.searchParams.set('config', 'snake');
                            u.searchParams.set('lat', cacheRef.current.lat.toFixed(5));
                            u.searchParams.set('lon', cacheRef.current.lon.toFixed(5));
                            if (rec.as_of)
                                u.searchParams.set('asOf', rec.as_of !== 'live' ? rec.as_of : rec.generated_at.slice(0, 10));
                            u.searchParams.set('sf', String(safety));
                            rec.replay_url = u.toString();
                            navigator.clipboard.writeText(JSON.stringify(rec, null, 1)).then(() => setStatus('Run record copied (includes replay_url).'));
                        }, children: "\u2398 Record" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", { style: { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }, title: "Safety factor \u2014 changing it re-runs instantly from cached hydrology", children: ["SF", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("select", { value: safety, disabled: running, style: fieldStyle, onChange: (e) => {
                                    const v = parseFloat(e.target.value);
                                    setSafety(v);
                                    if (!cacheRef.current || running)
                                        return;
                                    if (cacheRef.current.mode === 'open-water') {
                                        setStatus('Safety factor does not apply to open-water (wind-drift) runs — uncertainty is the dashed envelope.');
                                        return;
                                    }
                                    computeAndRender(v, true);
                                }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 1.0, children: "1.0" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 1.25, children: "1.25" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 1.5, children: "1.5" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 2.0, children: "2.0" })] })] })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginBottom: 8, minHeight: 18 }, children: [running && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { className: "jimu-secondary-loading" }), " ", status, failedPoint && !running && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { className: "btn btn-secondary btn-sm", style: Object.assign(Object.assign({}, btnSecondary), { marginLeft: 8 }), title: "Run the same spill point again. USGS services recover on their own; when the National Map NHD is down the engine switches to the NHDPlus mirror after 15 s.", onClick: () => runAt(failedPoint.lat, failedPoint.lon), children: "\u21BB Retry" }))] }), diag.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: WRI.dim, fontSize: 11, marginBottom: 8 }, children: diag.map((d, i) => (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { children: d }, i)) })), warnings.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { background: WRI.warnBg, color: WRI.warnText, border: `1px solid ${WRI.warnBorder}`, padding: 6, marginBottom: 8, borderRadius: 4 }, children: warnings.map((w, i) => (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginBottom: 2 }, children: ["\u26A0 ", w] }, i)) })), result && !isOpenWater && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginBottom: 8, color: WRI.dim }, children: ["ETAs are estimates (\u00B120%), safety factor \u00D7", result.safety_factor, " applied \u2014 treat as bands, not appointments.", result.gauges_used.length
                        ? ` Flows: ${result.gauges_used.map((g) => g.station_id).join(', ')}.`
                        : ' No live gauges found — drainage-area flow estimate.'] })), isOpenWater && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(OpenWaterPanel, { ow: result }), listSyncField && sites.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ListSyncSummary, { rows: sites, label: "in the plume path" })), !listSyncField && sites.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("thead", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { textAlign: 'left', borderBottom: `1px solid ${WRI.border}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "ETA" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Site" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "km" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Boom" })] }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tbody", { children: sites.map((s, i) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { borderBottom: `1px solid ${WRI.rule}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, title: s.eta_early_hr !== undefined
                                        ? `earliest credible ${s.eta_early_hr} hr · first arrival ${s.eta_hr} hr · peak ${s.eta_peak_hr} hr${s.clear_hr ? ` · clear ~${s.clear_hr} hr` : ''}`
                                        : '', children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: {
                                                display: 'inline-block', width: 10, height: 10, borderRadius: 5,
                                                background: bandColor(s.eta_hr), marginRight: 4,
                                            } }), s.eta_early_hr !== undefined
                                            ? `${s.eta_early_hr.toFixed(1)}–${s.eta_hr.toFixed(1)} hr`
                                            : s.eta_hr < 1 ? `${Math.round(s.eta_hr * 60)} min` : `${s.eta_hr.toFixed(1)} hr`] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: s.name }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: s.dist_km.toFixed(1) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, title: s.boom
                                        ? `${s.boom.anchors} anchor sets${s.boom.boom_angle_deg ? ` · ${s.boom.boom_angle_deg}° deployment` : ''}${s.boom.cascade_advised ? ' · fast water: cascade multiple booms' : ''} (${s.boom.source === 'drawn' ? 'from drawn boom lines' : 'estimated from modeled width/velocity'})`
                                        : '', children: s.boom
                                        ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, { children: [s.boom.boom_ft.toLocaleString(), " ft", s.boom.cascade_advised && ' ⚡', (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { color: WRI.dim }, children: [" ", s.boom.source === 'drawn' ? '✓' : 'est.'] })] })
                                        : '—' })] }, i))) }), sites.some((s) => s.boom) && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tfoot", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { borderTop: `2px solid ${WRI.border}`, fontWeight: 600 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { colSpan: 3, style: { padding: '3px 4px' }, children: ["Totals (", sites.filter((s) => s.boom).length, " boom sites)"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '3px 4px', whiteSpace: 'nowrap' }, children: [sites.reduce((t, s) => { var _a; return t + (((_a = s.boom) === null || _a === void 0 ? void 0 : _a.boom_ft) || 0); }, 0).toLocaleString(), " ft \u00B7", ' ', sites.reduce((t, s) => { var _a; return t + (((_a = s.boom) === null || _a === void 0 ? void 0 : _a.anchors) || 0); }, 0), " anchors"] })] }) }))] })), !listSyncField && result && sites.some((s) => s.boom) && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.dim, marginTop: 4 }, children: ["\u2713 = drawn boom lines \u00B7 est. = sized from modeled width/velocity (boom angled to keep normal flow \u2264 ", ((_e = (_d = props.config.equipment) === null || _d === void 0 ? void 0 : _d.entrainmentMs) !== null && _e !== void 0 ? _e : 0.35), " m/s, +", (_g = (_f = props.config.equipment) === null || _f === void 0 ? void 0 : _f.reservePct) !== null && _g !== void 0 ? _g : 20, "% reserve) \u00B7 \u26A1 = fast water, cascade booms"] })), result && !isOpenWater && sites.length === 0 && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: WRI.dim }, children: "No configured sites within reach of this trace." }), (result === null || result === void 0 ? void 0 : result.open_water) && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginTop: 10, paddingTop: 6, borderTop: `2px solid ${WRI.border}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { marginBottom: 4 }, children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("b", { children: ["Into ", result.open_water.waterbody.name, " (open water)"] }) }), result.open_water.warnings.map((w, i) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { background: WRI.warnBg, color: WRI.warnText, border: `1px solid ${WRI.warnBorder}`, padding: 4, marginBottom: 4, borderRadius: 4 }, children: ["\u26A0 ", w] }, i))), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(OpenWaterPanel, { ow: result.open_water })] })), result && (assets === null || assets === void 0 ? void 0 : assets.length) > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginTop: 10, paddingTop: 6, borderTop: `2px solid ${WRI.border}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { marginBottom: 4 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", { children: "Nearest oil-spill assets" }), " ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { color: WRI.dim }, children: "(\u25C6 on map)" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("thead", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { textAlign: 'left', borderBottom: `1px solid ${WRI.border}` }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Asset" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Dist" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Boom" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Skim" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Stor" })] }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tbody", { children: assets.map((r, i) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { borderBottom: `1px solid ${WRI.rule}` }, title: `${r.name}${r.location ? ` · ${r.location}` : ''}${r.status ? ` · ${r.status}` : ''}` +
                                        (r.skimmers ? ` · EDRC ${r.edrc_bbl_day.toLocaleString()} bbl/day` : ''), children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: r.label }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: fmtMi(r.dist_km) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: r.boom_ft ? `${r.boom_ft.toLocaleString()} ft` : '—' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: r.skimmers || '—' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px', whiteSpace: 'nowrap' }, children: r.storage_bbl ? `${Math.round(r.storage_bbl)} bbl` : '—' })] }, i))) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tfoot", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { borderTop: `2px solid ${WRI.border}`, fontWeight: 600 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { colSpan: 2, style: { padding: '3px 4px' }, children: "Listed total" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '3px 4px', whiteSpace: 'nowrap' }, children: [assets.reduce((t, r) => t + r.boom_ft, 0).toLocaleString(), " ft"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '3px 4px' }, children: assets.reduce((t, r) => t + r.skimmers, 0) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '3px 4px', whiteSpace: 'nowrap' }, children: [Math.round(assets.reduce((t, r) => t + r.storage_bbl, 0)), " bbl"] })] }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: WRI.dim, marginTop: 4 }, children: ["Straight-line distance from the spill point \u2014 not drive time. Skim = drum skimmers (EDRC ", ((_j = (_h = props.config.assetLayer) === null || _h === void 0 ? void 0 : _h.edrcPerSkimmer) !== null && _j !== void 0 ? _j : 2931).toLocaleString(), " bbl/day each) \u00B7 Stor = fast-tank storage. Hover a row for warehouse & status."] })] })), result && assets && assets.length === 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: WRI.dim, marginTop: 6 }, children: "No oil-spill assets within range of this spill point." }))] }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Widget);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9zcGlsbC10cmFjZS1zbmFrZS9kaXN0L3J1bnRpbWUvd2lkZ2V0LmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsY0FBYztBQUNkOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQW1DRzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRUksTUFBTSxjQUFjLEdBQUcsUUFBUSxDQUFDO0FBRXZDLE1BQU0sU0FBUyxHQUFHLGlDQUFpQyxDQUFDO0FBQ3BELE1BQU0sU0FBUyxHQUFHLGtEQUFrRCxDQUFDO0FBQ3JFLE1BQU0sT0FBTyxHQUFHLHlDQUF5QyxDQUFDO0FBQzFELE1BQU0sU0FBUyxHQUFHLDJDQUEyQyxDQUFDO0FBQzlELE1BQU0sU0FBUyxHQUFHLDJDQUEyQyxDQUFDO0FBQzlELE1BQU0sUUFBUSxHQUFHLHVDQUF1QyxDQUFDO0FBRXpEOzs7O0dBSUc7QUFDSSxNQUFNLDBCQUEwQixHQUFHLElBQUksR0FBRyxDQUFDO0lBQ2hELDBGQUEwRjtJQUMxRixRQUFRLEVBQUUsUUFBUSxFQUFFLFFBQVE7SUFFNUIsMEVBQTBFO0lBQzFFLHNFQUFzRTtJQUN0RSwwRUFBMEU7SUFDMUUsMEVBQTBFO0lBQzFFLHVFQUF1RTtJQUN2RSxpRUFBaUU7SUFDakUsOEVBQThFO0lBRTlFLGlFQUFpRTtJQUNqRSxRQUFRLEVBQUUsUUFBUSxFQUFFLFFBQVE7SUFDNUIsdUVBQXVFO0lBQ3ZFLFFBQVEsRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLFFBQVEsRUFBRSxRQUFRLEVBQUUsUUFBUSxFQUFFLFFBQVE7SUFFcEUsNkVBQTZFO0lBQzdFLHlFQUF5RTtJQUN6RSwwRUFBMEU7SUFDMUUsMEVBQTBFO0lBQzFFLE1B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QyxDQUFDLEdBQUcsT0FBTyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQztRQUN4QyxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxNQUFNLEVBQUUsQ0FBQyxHQUFHLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQztRQUNsQyxPQUFPLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxRQUFRLEVBQUUsQ0FBQztZQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7WUFBQyxDQUFDLEVBQUUsQ0FBQztRQUFDLENBQUM7SUFDNUUsQ0FBQztJQUNELEtBQUssSUFBSSxDQUFDLEdBQUcsRUFBRSxFQUFFLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFO1FBQUUsSUFBSSxLQUFLLENBQUMsQ0FBQyxDQUFDLEtBQUssSUFBSTtZQUFFLEtBQUssQ0FBQyxDQUFDLENBQUMsR0FBRyxRQUFRLENBQUM7SUFDeEUsT0FBTyxLQUFLLENBQUM7QUFDZixDQUFDO0FBRUQ7OztHQUdHO0FBQ0gsU0FBZSxzQkFBc0IsQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRSxZQUFZLEVBQUUsR0FBRyxFQUFFLEdBQUc7O1FBQzFFLE1BQU0sSUFBSSxHQUFHLElBQUksR0FBRyxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFFekQscUNBQXFDO1FBQ3JDLE1BQU0sS0FBSyxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDckIsTUFBTSxJQUFJLEdBQUcsSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztRQUNoQyxJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUM7UUFDZixPQUFPLEdBQUcsQ0FBQyxZQUFZLElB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QUUsRUFBRSxDQUFDO1lBQ3BDLEdBQUcsSUFBSSxVQUFVLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7WUFDMUUsSUFBSSxHQUFHLElBQUksR0FBRyxDQUFDLFdBQVcsSUFBSSxDQUFDLEtBQUssR0FBRyxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUUsQ0FBQztnQkFBQyxPQUFPLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO2dCQUFDLEdBQUcsR0FBRyxDQUFDLENBQUM7WUFBQyxDQUFDO1FBQ3hGLENBQUM7UUFFRCxxREFBcUQ7UUFDckQsTUFBTSxJQUFJLEdBQUcsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsbUJBQU0sQ0FBQyxFQUFHLENBQUMsQ0FBQztRQUM1QyxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDO1FBQ3RCLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxRQUFRLEdBQUcsR0FBRyxDQUFDO1FBQ3ZCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztZQUMzQixJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLFVBQVUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUM1RixDQUFDO1FBQ0QsSUFBSSxHQUFHLEdBQUcsR0FBRyxDQUFDO1FBQ2QsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztZQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsUUFBUSxDQUFDO1lBQUMsQ0FBQyxDQUFDLFFBQVEsR0FBRyxHQUFHLENBQUM7UUFBQyxDQUFDO1FBQzlELEtBQUssTUFBTSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7WUFDckIsQ0FBQyxDQUFDLGtCQUFrQixHQUFHLENBQUMsQ0FBQyxpQkFBaUIsR0FBRyxRQUFRLENBQUM7WUFDdEQsQ0FBQyxDQUFDLGFBQWEsR0FBRyxzQkFBc0IsQ0FBQyxDQUFDLENBQUMsa0JBQWtCLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztZQUNsRSxDQUFDLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQztZQUNsQixxRUFBcUU7WUFDckUsdUVBQXVFO1lBQ3ZFLENBQUMsQ0FBQyxPQUFPLEdBQUcsQ0FBQyxDQUFDLGdCQUFnQixDQUFDO1lBQy9CLENBQUMsQ0FBQyxlQUFlLEdBQUcsQ0FBQyxDQUFDLGdCQUFnQixHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLGdCQUFnQixDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsYUFBYSxDQUFDO1FBQ3BGLENBQUM7UUFDRCxDQUFDO1lBQ0MsTUFBTSxDQUFDLEdBQUcsRUFBRSxDQUFDO1lBQ2IsSUFBSSxHQUFHLEdBQUcsQ0FBQyxDQUFDO1lBQ1osS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO2dCQUMzQixHQUFHLElBQUksSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLGVBQWUsQ0FBQztnQkFDL0IsSUFBSSxDQUFDLElBQUksQ0FBQztvQkFBRSxHQUFHLElBQUksSUFBSSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxlQUFlLENBQUM7Z0JBQy9DLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztZQUNqRCxDQUFDO1FBQ0gsQ0FBQztRQUVELHFFQUFxRTtRQUNyRSx5RUFBeUU7UUFDekUsb0VBQW9FO1FBQ3BFLE1BQU0sV0FBVyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsS0FBSyxFQUFFLENBQUMsQ0FBQyxDQUFDO1FBQ3ZDLE1BQU0sRUFBRSxHQUFHLEVBQUUsQ0FBQztRQUNkLE1BQU0sZ0JBQWdCLEdBQUcsRUFBRSxDQUFDO1FBQzVCLE1BQU0sU0FBUyxHQUFHLEVBQUUsQ0FBQztRQUNyQixLQUFLLE1BQU0sSUFBSSxJQUFJLFlBQVksRUFBRSxDQUFDO1lBQ2hDLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQzVCLE1BQU0sQ0FBQyxHQUFHLE1BQU0sWUFBWSxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxDQUFDO1lBQy9DLElBQUksQ0FBQyxDQUFDLEVBQUUsQ0FBQztnQkFDUCxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxpR0FBaUcsQ0FBQyxDQUFDO2dCQUNsSSxTQUFTO1lBQ1gsQ0FBQztZQUNELE1BQU0sU0FBUyxHQUFHLENBQUMsQ0FBQyxLQUFLLEdBQUcsUUFBUSxDQUFDO1lBQ3JDLE1BQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxXQUFXLEtBQUssSUFBSSxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUMsS0FBSyxLQUFLLFVBQVUsQ0FBQyxDQUFDO1lBQ3RGLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTTtnQkFBRSxTQUFTO1lBQzVCLEtBQUssTUFBTSxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLEVBQUUsS0FBSyxDQUFDLEtBQUssQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO2dCQUNyRCxNQUFNLE1BQU0sR0FBRyxFQUFFLENBQUMsa0JBQWtCLENBQUM7Z0JBQ3JDLElBQUksQ0FBQyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsU0FBUyxHQUFHLENBQUMsQ0FBQztvQkFBRSxTQUFTO2dCQUNoRCxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsSUFBSSxHQUFHLFdBQVcsR0FBRyxDQUFDLE1BQU0sR0FBRyxTQUFTLENBQUMsQ0FBQztnQkFDdEQsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxVQUFVLEdBQUcsRUFBRSxDQUFDLFFBQVEsQ0FBQyxHQUFHLENBQUMsQ0FBQztvQkFBRSxTQUFTO2dCQUN2RSxNQUFNLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxHQUFHLHNCQUFzQixDQUFDLE1BQU0sQ0FBQyxDQUFDO2dCQUNoRCxFQUFFLENBQUMsSUFBSSxDQUFDO29CQUNOLFVBQVUsRUFBRSxHQUFHLElBQUksQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDLE1BQU0sRUFBRTtvQkFDcEMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxDQUFDLElBQUksS0FBSyxDQUFDLENBQUMsSUFBSSxJQUFJLENBQUMsQ0FBQyxNQUFNLEdBQUc7b0JBQ3pDLEdBQUcsRUFBRSxFQUFFLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxFQUFFLENBQUMsR0FBRztvQkFDeEIsU0FBUyxFQUFFLENBQUMsRUFBRSxhQUFhLEVBQUUsTUFBTTtvQkFDbkMsUUFBUSxFQUFFLENBQUMsQ0FBQyxNQUFNO29CQUNsQixJQUFJLEVBQUUsQ0FBQyxHQUFHLEdBQUcsRUFBRSxVQUFVLEVBQUUsRUFBRSxDQUFDLFFBQVE7aUJBQ3ZDLENBQUMsQ0FBQztZQUNMLENBQUM7WUFDRCxJQUFJLENBQUMsQ0FBQyxNQUFNLEtBQUssU0FBUyxFQUFFLENBQUM7Z0JBQzNCLGdCQUFnQixDQUFDLElBQUksQ0FDbkIsR0FBRyxDQUFDLENBQUMsSUFBSSwwQ0FBMEMsQ0FBQyxDQUFDLElBQUksSUFBSSxpQkFBaUIsMEJBQTBCLENBQUMsQ0FBQztZQUM5RyxDQUFDO1lBQ0QsU0FBUyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLEtBQUssQ0FBQyxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLG1CQUFtQixJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsU0FBUyxDQUFDLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQztZQUMxRyxLQUFLLE1BQU0sS0FBSyxJQUFJLENBQUMsQ0FBQyxRQUFRLElBQUksRUFBRSxFQUFFLENBQUM7Z0JBQ3JDLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDO29CQUFFLGdCQUFnQixDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQztZQUN0RSxDQUFDO1FBQ0gsQ0FBQztRQUNELEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxHQUFHLENBQUMsQ0FBQyxVQUFVLENBQUMsQ0FBQztRQUMvQyxLQUFLLE1BQU0sQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUFDO1lBQ25CLEdBQUcsQ0FBQyxvQkFBb0IsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLElBQUksTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLFVBQVUsR0FBRyxJQUFJLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxRQUFRLENBQUMsQ0FBQyxRQUFRLEdBQUcsQ0FBQyxDQUFDO1FBQzdLLENBQUM7UUFFRCx1REFBdUQ7UUFDdkQsTUFBTSxTQUFTLEdBQUcsQ0FBTyxTQUFTLEVBQUUsRUFBRTtZQUFDLGNBQU8sQ0FBQyxHQUFHLENBQ2hELENBQUMsU0FBUyxJQUFJLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFPLENBQUMsRUFBRSxFQUFFOztnQkFBQyxRQUFDO29CQUNsQyxRQUFRLEVBQUUsT0FBQyxDQUFDLFFBQVEsbUNBQUksR0FBRztvQkFDM0IsS0FBSyxFQUFFLE1BQU0sQ0FBQyxDQUFDLEtBQUssRUFBRTtpQkFDdkIsQ0FBQztjQUFBLENBQUMsQ0FDSjtVQUFBLENBQUM7UUFDRixNQUFNLENBQUMsUUFBUSxFQUFFLFlBQVksQ0FBQyxHQUFHLE1BQU0sT0FBTyxDQUFDLEdBQUcsQ0FDaEQsQ0FBQyxTQUFTLENBQUMsR0FBRyxDQUFDLGFBQWEsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxHQUFHLENBQUMsaUJBQWlCLENBQUMsQ0FBQyxDQUNqRSxDQUFDO1FBRUYsTUFBTSxTQUFTLEdBQUcsWUFBWSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDO1FBQzNFLEdBQUcsQ0FBQyxxQkFBcUIsU0FBUyxLQUFLLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsUUFBUSxFQUFFLENBQUMsTUFBTSxpQkFBaUIsQ0FBQyxDQUFDO1FBRWhJLDJFQUEyRTtRQUMzRSx1RUFBdUU7UUFDdkUsSUFBSSxLQUFLLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLE1BQU0sU0FBUyxHQUFHLFlBQVksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsS0FBSyxJQUFJLENBQUMsQ0FBQyxLQUFLLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDdkcsSUFBSSxTQUFTLEVBQUUsQ0FBQztZQUNkLElBQUksQ0FBQztnQkFDSCxLQUFLLEdBQUcsTUFBTSxvQkFBb0IsQ0FBQyxTQUFTLENBQUMsS0FBSyxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUcsQ0FBQyxRQUFRLEVBQUUsR0FBRyxDQUFDLENBQUM7WUFDM0YsQ0FBQztZQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7Z0JBQ1gsZ0JBQWdCLENBQUMsSUFBSSxDQUNuQiwwQkFBMEIsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLDJDQUEyQztvQkFDM0YsZ0ZBQWdGLENBQUMsQ0FBQztnQkFDcEYsR0FBRyxDQUFDLHlCQUF5QixDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ3BDLENBQUM7UUFDSCxDQUFDO1FBRUQsT0FBTztZQUNMLEdBQUcsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxRQUFRLEVBQUUsSUFBSSxDQUFDLElBQUksRUFBRSxTQUFTLEVBQUUsU0FBUztZQUNoRSxJQUFJLEVBQUUsRUFBRSxFQUFFLFFBQVEsRUFBRSxZQUFZLEVBQUUsS0FBSztZQUN2QyxJQUFJLEVBQUUsR0FBRyxDQUFDLElBQUksSUFBSSxNQUFNO1lBQ3hCLFNBQVMsRUFBRSxJQUFJLElBQUksRUFBRSxDQUFDLFdBQVcsRUFBRTtZQUNuQyxnQkFBZ0I7WUFDaEIsWUFBWSxFQUFFO2dCQUNaLEtBQUssRUFBRSxZQUFZLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsT0FBTyxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLE9BQU8sR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHLEVBQUUsQ0FBQyxDQUFDO2dCQUMxRixJQUFJLEVBQUUsU0FBUzthQUNoQjtTQUNGLENBQUM7SUFDSixDQUFDO0NBQUE7QUFFRCw4RUFBOEU7QUFDOUUsRUFBRTtBQUNGLDREQUE0RDtBQUM1RCwrRUFBK0U7QUFDL0UsNkVBQTZFO0FBQzdFLCtDQUErQztBQUMvQyw0RUFBNEU7QUFDNUUsOEVBQThFO0FBQzlFLDhFQUE4RTtBQUM5RSw0Q0FBNEM7QUFDNUMsb0VBQW9FO0FBRTdELFNBQWUsY0FBYzt5REFBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sR0FBRyxFQUFFO1FBQ3hELE1BQU0sR0FBRyxtQ0FBUSxjQUFjLEdBQUssTUFBTSxDQUFFLENBQUM7UUFDN0MsTUFBTSxHQUFHLEdBQUcsR0FBRyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsR0FBRSxDQUFDLENBQUM7UUFDakUsTUFBTSxRQUFRLEdBQUcsVUFBVSxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ2pDLE1BQU0sUUFBUSxHQUFHLFFBQVEsQ0FBQyxVQUFVLENBQUM7UUFFckMsR0FBRyxDQUFDLGtCQUFrQixHQUFHLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxLQUFLLEdBQUcsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLFdBQVcsR0FBRyxDQUFDLElBQUksSUFBSSxNQUFNLEVBQUUsQ0FBQyxDQUFDO1FBRXhGLHVFQUF1RTtRQUN2RSwyRUFBMkU7UUFDM0UsSUFBSSxHQUFHLENBQUMsU0FBUyxJQUFJLEdBQUcsQ0FBQyxTQUFTLENBQUMsTUFBTSxFQUFFLENBQUM7WUFDMUMsUUFBUSxDQUFDLHlCQUF5QixDQUFDLENBQUM7WUFDcEMsTUFBTSxJQUFJLEdBQUcsTUFBTSxhQUFhLENBQUMsR0FBRyxDQUFDLFNBQVMsRUFBRSxHQUFHLENBQUMsQ0FBQztZQUNyRCxJQUFJLElBQUksR0FBRyxJQUFJLENBQUM7WUFDaEIsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztnQkFDckIsTUFBTSxFQUFFLEtBQUssRUFBRSxHQUFHLHFCQUFxQixDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUM7Z0JBQ3JELElBQUksS0FBSyxJQUFJLENBQUMsQ0FBQyxDQUFDLE1BQU0sSUFBSSxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxJQUFJLEtBQUssR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDO29CQUFFLElBQUksR0FBRyxFQUFFLENBQUMsRUFBRSxLQUFLLEVBQUUsQ0FBQztZQUN2RixDQUFDO1lBQ0QsSUFBSSxJQUFJLEVBQUUsQ0FBQztnQkFDVCxHQUFHLENBQUMscUJBQXFCLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxLQUFLLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDO2dCQUNwRixPQUFPLHNCQUFzQixDQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsSUFBSSxDQUFDLENBQUMsRUFBRSxJQUFJLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDO1lBQ2xFLENBQUM7UUFDSCxDQUFDO1FBRUQscURBQXFEO1FBQ3JELE1BQU0sRUFBRSxHQUFHLGNBQWMsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUMvQixRQUFRLENBQUMscURBQXFELENBQUMsQ0FBQztRQUNoRSxNQUFNLENBQUMsS0FBSyxFQUFFLFFBQVEsRUFBRSxLQUFLLEVBQUUsT0FBTyxDQUFDLEdBQUcsTUFBTSxTQUFTLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsY0FBYyxFQUFFO1lBQ3RGLE9BQU8sRUFBRSxHQUFHLENBQUMsV0FBVyxFQUFFLE1BQU0sRUFBRSxHQUFHLENBQUMsVUFBVSxFQUFFLEdBQUc7WUFDckQsUUFBUSxFQUFFLElBQUksR0FBRyxDQUFDLEVBQUUsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLFFBQVEsRUFBRSxJQUFJLEdBQUcsQ0FBQyxFQUFFLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7U0FDMUYsQ0FBQyxDQUFDO1FBQ0gsR0FBRyxDQUFDLFdBQVcsS0FBSyxFQUFFLEdBQUcsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLEtBQUssUUFBUSxhQUFhLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO1FBQ3RHLFFBQVEsQ0FBQyx1Q0FBdUMsUUFBUSxJQUFJLFFBQVEsR0FBRyxLQUFLLGVBQWUsQ0FBQyxDQUFDO1FBQzdGLE1BQU0sS0FBSyxHQUFHLE1BQU0sZUFBZSxDQUFDLEtBQUssRUFBRSxHQUFHLENBQUMsYUFBYSxDQUFDLENBQUM7UUFDOUQsR0FBRyxDQUFDLHdCQUF3QixLQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsQ0FBQztRQUUxQyx5RkFBeUY7UUFDekYsMEZBQTBGO1FBQzFGLG9GQUFvRjtRQUNwRixNQUFNLE9BQU8sR0FBRyxFQUFFLENBQUM7UUFDbkIsS0FBSyxNQUFNLENBQUMsSUFBSSxFQUFFLEVBQUUsQ0FBQztZQUNuQixNQUFNLEdBQUcsR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQy9DLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTTtnQkFBRSxTQUFTLENBQXVCLHFDQUFxQztZQUN0RixJQUFJLENBQUMsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUM7Z0JBQzNCLEdBQUcsQ0FBQyxzQkFBc0IsQ0FBQyxDQUFDLElBQUksbUJBQW1CLEtBQUssMkJBQTJCLENBQUMsQ0FBQztnQkFDckYsU0FBUztZQUNYLENBQUM7WUFDRCxNQUFNLE9BQU8sR0FBRyxJQUFJLEdBQUcsQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsRUFBRSxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQzNELEtBQUssTUFBTSxDQUFDLElBQUksR0FBRztnQkFBRSxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3JDLE9BQU8sQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDcEMsQ0FBQztRQUNELFFBQVEsQ0FBQyxnQ0FBZ0MsS0FBSyxDQUFDLElBQUksNEJBQTRCLENBQUMsQ0FBQztRQUNqRixNQUFNLEdBQUcsR0FBRyxNQUFNLFFBQVEsQ0FBQyxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksRUFBRSxFQUFFLEdBQUcsT0FBTyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDbEYsTUFBTSxRQUFRLEdBQUcsRUFBRSxDQUFDO1FBQ3BCLEtBQUssTUFBTSxFQUFFLENBQUMsRUFBRSxPQUFPLEVBQUUsR0FBRyxFQUFFLElBQUksT0FBTyxFQUFFLENBQUM7WUFDMUMsTUFBTSxFQUFFLEdBQUcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFBSSxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLFFBQVEsSUFBSSxJQUFJLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQztZQUMzRixNQUFNLE1BQU0sR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFBSSxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksSUFBSSxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUMzRixNQUFNLE9BQU8sR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxLQUFLLElBQUk7bUJBQzVDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsS0FBSyxJQUFJLElBQUksRUFBRSxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUM7bUJBQzdDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxNQUFNLENBQUMsS0FBSyxJQUFJLElBQUksRUFBRSxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ3RELElBQUksQ0FBQyxNQUFNLElBQUksQ0FBQyxPQUFPLEVBQUUsQ0FBQztnQkFDeEIsS0FBSyxNQUFNLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxJQUFJLE9BQU87b0JBQUUsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7Z0JBQzlDLEdBQUcsQ0FBQywwQkFBMEIsQ0FBQyxDQUFDLElBQUksT0FBTyxNQUFNLENBQUMsQ0FBQyxDQUFDLDZCQUE2QixDQUFDLENBQUMsQ0FBQyw4QkFBOEIscUJBQXFCLENBQUMsQ0FBQztnQkFDekksU0FBUztZQUNYLENBQUM7WUFDRCxLQUFLLE1BQU0sQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHO2dCQUFFLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUM7WUFDckQsUUFBUSxDQUFDLElBQUksQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLENBQUMsSUFBSSxFQUFFLE9BQU8sRUFBRSxHQUFHLENBQUMsTUFBTSxFQUFFLEtBQUssRUFBRSxDQUFDLENBQUMsR0FBRyxDQUFDLE1BQU0sRUFBRSxDQUFDLENBQUM7WUFDcEYsR0FBRyxDQUFDLHNCQUFzQixDQUFDLENBQUMsSUFBSSxNQUFNLEdBQUcsQ0FBQyxNQUFNLFlBQVksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxNQUFNLEVBQUUsQ0FBQyxDQUFDO1FBQzlFLENBQUM7UUFDRCxNQUFNLENBQUMsR0FBRyxFQUFFLFNBQVMsQ0FBQyxHQUFHLGFBQWEsQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEtBQUssRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLFdBQVcsRUFBRSxHQUFHLENBQUMsQ0FBQztRQUNuRixJQUFJLEdBQUcsQ0FBQyxNQUFNLEdBQUcsQ0FBQztZQUFFLE1BQU0sSUFBSSxLQUFLLENBQUMsaUJBQWlCLENBQUMsQ0FBQztRQUV2RCwyQ0FBMkM7UUFDM0MsTUFBTSxDQUFDLEdBQUcsR0FBRyxDQUFDLE1BQU0sQ0FBQztRQUNyQixNQUFNLElBQUksR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxtQkFBTSxDQUFDLEVBQUcsQ0FBQyxDQUFDO1FBQ3hDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxRQUFRLEdBQUcsR0FBRyxDQUFDO1FBQ3ZCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztZQUMzQixJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLFVBQVUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUM1RixDQUFDO1FBQ0QsSUFBSSxHQUFHLEdBQUcsR0FBRyxDQUFDO1FBQ2QsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztZQUFDLEdBQUcsSUFBSSxDQUFDLENBQUMsUUFBUSxDQUFDO1lBQUMsQ0FBQyxDQUFDLFFBQVEsR0FBRyxHQUFHLENBQUM7UUFBQyxDQUFDO1FBQzlELEtBQUssTUFBTSxDQUFDLElBQUksSUFBSTtZQUFFLENBQUMsQ0FBQyxrQkFBa0IsR0FBRyxDQUFDLENBQUMsaUJBQWlCLEdBQUcsUUFBUSxDQUFDO1FBRTVFLHNGQUFzRjtRQUN0RixLQUFLLE1BQU0sQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO1lBQ3JCLENBQUMsQ0FBQyxhQUFhLEdBQUcsc0JBQXNCLENBQUMsQ0FBQyxDQUFDLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDbEUsQ0FBQyxDQUFDLE9BQU8sR0FBRyxHQUFHLENBQUM7UUFDbEIsQ0FBQztRQUNELGtGQUFrRjtRQUNsRixpRkFBaUY7UUFDakYsQ0FBQztZQUNDLE1BQU0sQ0FBQyxHQUFHLEVBQUUsQ0FBQztZQUNiLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztnQkFDM0IsSUFBSSxPQUFPLEdBQUcsS0FBSyxDQUFDO2dCQUNwQixLQUFLLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxDQUFDLElBQUksSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO29CQUNsRSxJQUFJLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxVQUFVLEdBQUcsQ0FBQyxFQUFFLENBQUM7d0JBQUMsT0FBTyxHQUFHLElBQUksQ0FBQzt3QkFBQyxNQUFNO29CQUFDLENBQUM7Z0JBQ3hELENBQUM7Z0JBQ0QsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLE9BQU8sR0FBRyxPQUFPLENBQUM7WUFDNUIsQ0FBQztZQUNELE1BQU0sRUFBRSxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxNQUFNLENBQUM7WUFDaEQsSUFBSSxFQUFFO2dCQUFFLEdBQUcsQ0FBQyxtQkFBbUIsRUFBRSxJQUFJLENBQUMsdUVBQXVFLENBQUMsQ0FBQztRQUNqSCxDQUFDO1FBRUQsSUFBSSxHQUFHLENBQUMsYUFBYSxFQUFFLENBQUM7WUFDdEIsUUFBUSxDQUFDLGlEQUFpRCxDQUFDLENBQUM7WUFDNUQseUVBQXlFO1lBQ3pFLHFEQUFxRDtZQUNyRCxJQUFJLElBQUksR0FBRyxFQUFFLENBQUM7WUFDZCxJQUFJLENBQUM7Z0JBQ0gsTUFBTSxJQUFJLEdBQUcsR0FBRyxDQUFDLGlCQUFpQixDQUFDO2dCQUNuQyxNQUFNLEdBQUcsR0FBRyxJQUFJLENBQUM7Z0JBQ2pCLEtBQUssSUFBSSxFQUFFLEdBQUcsQ0FBQyxFQUFFLEVBQUUsR0FBRyxDQUFDLEVBQUUsRUFBRSxJQUFJLElBQUksRUFBRSxDQUFDO29CQUNwQyxNQUFNLEdBQUcsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLEdBQUcsSUFBSSxDQUFDLENBQUM7b0JBQ3RDLE1BQU0sR0FBRyxHQUFHO3dCQUNWLElBQUksRUFBRSxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsR0FBRzt3QkFDOUMsSUFBSSxFQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxHQUFHO3dCQUM5QyxJQUFJLEVBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLEdBQUc7d0JBQzlDLElBQUksRUFBRSxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsR0FBRztxQkFDL0MsQ0FBQztvQkFDRixNQUFNLEtBQUssR0FBRyxNQUFNLEdBQUcsQ0FBQyxhQUFhLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxzQkFBc0I7b0JBQ2xFLElBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxLQUFLLENBQUMsQ0FBQztnQkFDdEIsQ0FBQztZQUNILENBQUM7WUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO2dCQUNYLEdBQUcsQ0FBQyw0QkFBNEIsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLG9DQUFvQyxDQUFDLENBQUM7Z0JBQzVGLElBQUksR0FBRyxFQUFFLENBQUM7WUFDWixDQUFDO1lBQ0QsSUFBSSxJQUFJLENBQUMsTUFBTSxFQUFFLENBQUM7Z0JBQ2hCLEtBQUssTUFBTSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7b0JBQ3JCLElBQUksQ0FBQyxDQUFDLE9BQU8sRUFBRSxDQUFDO3dCQUFDLENBQUMsQ0FBQyxPQUFPLEdBQUcsR0FBRyxDQUFDO3dCQUFDLFNBQVM7b0JBQUMsQ0FBQyxDQUFDLG1DQUFtQztvQkFDakYsSUFBSSxLQUFLLEdBQUcsUUFBUSxFQUFFLEtBQUssR0FBRyxDQUFDLENBQUM7b0JBQ2hDLEtBQUssTUFBTSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7d0JBQ3JCLE1BQU0sQ0FBQyxHQUFHLFVBQVUsQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7d0JBQ2pELElBQUksQ0FBQyxHQUFHLEtBQUssRUFBRSxDQUFDOzRCQUFDLEtBQUssR0FBRyxDQUFDLENBQUM7NEJBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQyxLQUFLLElBQUksQ0FBQyxDQUFDO3dCQUFDLENBQUM7b0JBQ3JELENBQUM7b0JBQ0QsQ0FBQyxDQUFDLE9BQU8sR0FBRyxLQUFLLElBQUksR0FBRyxDQUFDLGtCQUFrQixDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQztnQkFDNUQsQ0FBQztnQkFDRCxNQUFNLE9BQU8sR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsT0FBTyxHQUFHLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQztnQkFDekQsR0FBRyxDQUFDLDBCQUEwQixJQUFJLENBQUMsTUFBTSxtQ0FBbUMsT0FBTyxJQUFJLENBQUMsZUFBZSxDQUFDLENBQUM7WUFDM0csQ0FBQztRQUNILENBQUM7UUFDRCxLQUFLLE1BQU0sQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO1lBQ3JCLENBQUMsQ0FBQyxlQUFlO2dCQUNmLENBQUMsQ0FBQyxPQUFPLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQyxPQUFPLElBQUksQ0FBQyxDQUFDLGFBQWEsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxhQUFhLENBQUM7UUFDdEYsQ0FBQztRQUNELG9FQUFvRTtRQUNwRSxDQUFDO1lBQ0MsTUFBTSxDQUFDLEdBQUcsRUFBRSxDQUFDO1lBQ2IsSUFBSSxHQUFHLEdBQUcsQ0FBQyxDQUFDO1lBQ1osS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO2dCQUMzQixHQUFHLElBQUksSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLGVBQWUsQ0FBQztnQkFDL0IsSUFBSSxDQUFDLElBQUksQ0FBQztvQkFBRSxHQUFHLElBQUksSUFBSSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxlQUFlLENBQUM7Z0JBQy9DLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQztZQUNqRCxDQUFDO1FBQ0gsQ0FBQztRQUVELGdGQUFnRjtRQUNoRixRQUFRLENBQUMsd0NBQXdDLENBQUMsQ0FBQztRQUNuRCwrRUFBK0U7UUFDL0UsMkVBQTJFO1FBQzNFLCtFQUErRTtRQUMvRSxJQUFJLE1BQU0sR0FBRyxFQUFFLEVBQUUsU0FBUyxHQUFHLElBQUksQ0FBQztRQUNsQyxNQUFNLFdBQVcsR0FBRyxFQUFFLFNBQVMsRUFBRSxHQUFHLENBQUMsb0JBQW9CLElBQUksS0FBSyxFQUFFLEtBQUssRUFBRSxDQUFDLEVBQUUsQ0FBQztRQUMvRSxJQUFJLENBQUM7WUFDSCxNQUFNLEdBQUcsTUFBTSxVQUFVLENBQUMsS0FBSyxFQUFFLEdBQUcsQ0FBQyxhQUFhLEVBQUUsSUFBSSxFQUFFLFdBQVcsQ0FBQyxDQUFDO1FBQ3pFLENBQUM7UUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1lBQ1gsU0FBUyxHQUFHLDZFQUE2RTtnQkFDdkYsMEdBQTBHLENBQUM7WUFDN0csR0FBRyxDQUFDLDZCQUE2QixNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsb0NBQW9DLENBQUMsQ0FBQztRQUNoRyxDQUFDO1FBQ0QsOEVBQThFO1FBQzlFLHVFQUF1RTtRQUN2RSxJQUFJLE9BQU8sR0FBRyxFQUFFLENBQUM7UUFDakIsSUFBSSxHQUFHLENBQUMsZUFBZSxHQUFHLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxDQUFDLENBQUcsNENBQTRDO1lBQ3pGLElBQUksQ0FBQztnQkFDSCxNQUFNLEtBQUssR0FBRyxJQUFJLEdBQUcsQ0FBQyxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLENBQUMsQ0FBQztnQkFDdkQsT0FBTyxHQUFHLENBQUMsTUFBTSxVQUFVLENBQUMsS0FBSyxFQUFFLEdBQUcsQ0FBQyxlQUFlLEVBQUUsSUFBSSxFQUFFLFdBQVcsQ0FBQyxDQUFDO3FCQUN4RSxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLENBQUM7cUJBQ3ZDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsaUNBQU0sQ0FBQyxLQUFFLFVBQVUsRUFBRSxVQUFVLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxHQUFHLENBQUMsSUFBRyxDQUFDO3FCQUN0RSxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLElBQUksR0FBRyxDQUFDLGVBQWUsR0FBRyxJQUFJLENBQUM7cUJBQ3pELElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLEdBQUcsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxDQUFDO1lBQ2pELENBQUM7WUFBQyxPQUFPLENBQUMsRUFBRSxDQUFDO2dCQUNYLEdBQUcsQ0FBQyw2QkFBNkIsTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLHdCQUF3QixDQUFDLENBQUM7WUFDbkYsQ0FBQztRQUNILENBQUM7UUFDRCxNQUFNLE1BQU0sR0FBRyxDQUFDLEdBQUcsSUFBSSxHQUFHLENBQUMsQ0FBQyxHQUFHLE1BQU0sRUFBRSxHQUFHLE9BQU8sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUM5RSxRQUFRLENBQUMseUJBQXlCLE1BQU0sQ0FBQyxNQUFNLHdCQUF3QixDQUFDLENBQUM7UUFDekUsTUFBTSxLQUFLLEdBQUcsTUFBTSxTQUFTLENBQUMsTUFBTSxFQUFFLEdBQUcsQ0FBQyxJQUFJLEVBQUUsR0FBRyxDQUFDLGlCQUFpQixDQUFDLENBQUM7UUFDdkUsTUFBTSxFQUFFLEdBQUcsRUFBRSxDQUFDO1FBQ2QsS0FBSyxNQUFNLENBQUMsSUFBSSxNQUFNLEVBQUUsQ0FBQztZQUN2QixNQUFNLENBQUMsR0FBRyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsSUFBSSxFQUFFLENBQUM7WUFDeEMsSUFBSSxDQUFDLENBQUMsU0FBUyxLQUFLLFNBQVMsSUFBSSxDQUFDLENBQUMsQ0FBQyxhQUFhO2dCQUFFLFNBQVM7WUFDNUQsSUFBSSxLQUFLLEdBQUcsUUFBUSxFQUFFLEdBQUcsR0FBRyxDQUFDLENBQUM7WUFDOUIsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO2dCQUMzQixNQUFNLENBQUMsR0FBRyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDO2dCQUM3RCxJQUFJLENBQUMsR0FBRyxLQUFLLEVBQUUsQ0FBQztvQkFBQyxLQUFLLEdBQUcsQ0FBQyxDQUFDO29CQUFDLEdBQUcsR0FBRyxDQUFDLENBQUM7Z0JBQUMsQ0FBQztZQUN4QyxDQUFDO1lBQ0QsSUFBSSxLQUFLLEdBQUcsSUFBSTtnQkFBRSxTQUFTLENBQUMsa0NBQWtDO1lBQzlELE1BQU0sQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLEdBQUcsc0JBQXNCLENBQUMsQ0FBQyxDQUFDLGFBQWEsQ0FBQyxDQUFDO1lBQ3pELEVBQUUsQ0FBQyxJQUFJLGlDQUNGLENBQUMsS0FBRSxTQUFTLEVBQUUsQ0FBQyxDQUFDLFNBQVMsRUFBRSxhQUFhLEVBQUUsQ0FBQyxDQUFDLGFBQWEsRUFDNUQsUUFBUSxFQUFFLENBQUMsQ0FBQyxRQUFRLElBQUksSUFBSSxFQUM1QixJQUFJLEVBQUUsQ0FBQyxHQUFHLEdBQUcsRUFBRSxVQUFVLEVBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLFFBQVEsSUFDN0MsQ0FBQztRQUNMLENBQUM7UUFDRCxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLFVBQVUsR0FBRyxDQUFDLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDL0MsNEVBQTRFO1FBQzVFLDZFQUE2RTtRQUM3RSx5RUFBeUU7UUFDekUsd0RBQXdEO1FBQ3hELElBQUksRUFBRSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLFFBQVEsS0FBSyxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsUUFBUSxLQUFLLFVBQVUsQ0FBQyxFQUFFLENBQUM7WUFDckYsTUFBTSxPQUFPLEdBQUcsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLFFBQVEsS0FBSyxVQUFVLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsQ0FBQztZQUNyRixHQUFHLENBQUMsZ0VBQWdFLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQzFGLEtBQUssSUFBSSxDQUFDLEdBQUcsRUFBRSxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLEVBQUU7Z0JBQUUsSUFBSSxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxLQUFLLFVBQVU7b0JBQUUsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFDOUYsQ0FBQztRQUNELE1BQU0sV0FBVyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxrQkFBa0IsQ0FBQztRQUMvQyxLQUFLLE1BQU0sQ0FBQyxJQUFJLE9BQU8sRUFBRSxDQUFDO1lBQ3hCLE1BQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxJQUFJLEVBQUUsQ0FBQztZQUN4QyxJQUFJLENBQUMsQ0FBQyxTQUFTLEtBQUssU0FBUyxJQUFJLENBQUMsQ0FBQyxDQUFDLGFBQWE7Z0JBQUUsU0FBUztZQUM1RCx3RUFBd0U7WUFDeEUsK0JBQStCO1lBQy9CLElBQUksQ0FBQyxDQUFDLENBQUMsUUFBUSxJQUFJLElBQUksQ0FBQyxLQUFLLFVBQVUsSUFBSSxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsUUFBUSxLQUFLLElBQUksQ0FBQztnQkFBRSxTQUFTO1lBQ3pGLElBQUksbUJBQW1CLENBQUMsRUFBRSxrQ0FBTyxDQUFDLEtBQUUsU0FBUyxFQUFFLENBQUMsQ0FBQyxTQUFTLEVBQUUsYUFBYSxFQUFFLENBQUMsQ0FBQyxhQUFhLEVBQUUsUUFBUSxFQUFFLENBQUMsQ0FBQyxRQUFRLElBQUksSUFBSSxLQUFJLFdBQVcsQ0FBQyxFQUFFLENBQUM7Z0JBQ3pJLEdBQUcsQ0FDRCxxQkFBcUIsQ0FBQyxDQUFDLFVBQVUsSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLEtBQUssSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLE9BQU87b0JBQzNGLEtBQUssQ0FBQyxDQUFDLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsbUJBQW1CLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDLFNBQVMsR0FBRyxDQUFDLFdBQVcsR0FBRyxDQUFDLENBQUMsYUFBYSxDQUFDLENBQUMsT0FBTztvQkFDeEgsdUJBQXVCLENBQUMsV0FBVyxHQUFHLENBQUMsQ0FBQyxhQUFhLENBQUMsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FDckUsQ0FBQztnQkFDRixNQUFNO1lBQ1IsQ0FBQztZQUNELCtFQUErRTtZQUMvRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLGVBQWUsSUFBSSxDQUFDLENBQUMsVUFBVSxJQUFJLEdBQUcsQ0FBQztnQkFBRSxNQUFNO1FBQ3ZFLENBQUM7UUFDRCxLQUFLLE1BQU0sQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUFDO1lBQ25CLEdBQUcsQ0FBQyxXQUFXLENBQUMsQ0FBQyxVQUFVLElBQUksQ0FBQyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUMsSUFBSSxNQUFNLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxDQUFDLENBQUMsVUFBVSxHQUFHLElBQUksQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLGVBQWUsQ0FBQyxDQUFDLENBQUMsb0JBQW9CLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUMsUUFBUSxLQUFLLFVBQVUsQ0FBQyxDQUFDLENBQUMsb0JBQW9CLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUM7UUFDblIsQ0FBQztRQUVELDBFQUEwRTtRQUMxRSxRQUFRLENBQUMsdUNBQXVDLENBQUMsQ0FBQztRQUNsRCxNQUFNLFNBQVMsR0FBRyxDQUFPLFNBQVMsRUFBRSxFQUFFO1lBQUMsY0FBTyxDQUFDLEdBQUcsQ0FDaEQsQ0FBQyxTQUFTLElBQUksRUFBRSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQU8sQ0FBQyxFQUFFLEVBQUU7O2dCQUFDLFFBQUM7b0JBQ2xDLFFBQVEsRUFBRSxPQUFDLENBQUMsUUFBUSxtQ0FBSSxHQUFHO29CQUMzQixLQUFLLEVBQUUsTUFBTSxDQUFDLENBQUMsS0FBSyxFQUFFLEVBQUUsK0JBQStCO2lCQUN4RCxDQUFDO2NBQUEsQ0FBQyxDQUNKO1VBQUEsQ0FBQztRQUNGLE1BQU0sQ0FBQyxRQUFRLEVBQUUsWUFBWSxDQUFDLEdBQUcsTUFBTSxPQUFPLENBQUMsR0FBRyxDQUNoRCxDQUFDLFNBQVMsQ0FBQyxHQUFHLENBQUMsYUFBYSxDQUFDLEVBQUUsU0FBUyxDQUFDLEdBQUcsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLENBQ2pFLENBQUM7UUFFRixvRUFBb0U7UUFDcEUsNEVBQTRFO1FBQzVFLHVFQUF1RTtRQUN2RSxvRUFBb0U7UUFDcEUsMkVBQTJFO1FBQzNFLDJFQUEyRTtRQUMzRSxJQUFJLGFBQWEsR0FBRyxJQUFJLENBQUM7UUFDekIsSUFBSSxDQUFDO1lBQ0gsTUFBTSxJQUFJLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDbkMsTUFBTSxPQUFPLEdBQUcsSUFBSSxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQ2hELElBQUksSUFBSSxJQUFJLE9BQU8sR0FBRyxHQUFHLENBQUMsYUFBYSxHQUFHLElBQUksRUFBRSxDQUFDO2dCQUMvQyxRQUFRLENBQUMsNkRBQTZELENBQUMsQ0FBQztnQkFDeEUsTUFBTSxFQUFFLG1DQUFRLGlCQUFpQixHQUFLLENBQUMsTUFBTSxDQUFDLFNBQVMsSUFBSSxFQUFFLENBQUMsQ0FBRSxDQUFDO2dCQUNqRSxNQUFNLE9BQU8sR0FBRyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQUMsZ0JBQWdCLENBQUMsRUFBRSxFQUFFLEVBQUUsQ0FBQyxDQUFDO2dCQUNqRCxJQUFJLEVBQUUsR0FBRyxNQUFNLGNBQWMsQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEVBQUUsTUFBTSxDQUFDLENBQUM7Z0JBQzFELElBQUksQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQztvQkFDakIsc0VBQXNFO29CQUN0RSxpREFBaUQ7b0JBQ2pELE1BQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7b0JBQ2hELE1BQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxHQUFHLEdBQUcsSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLEdBQUcsSUFBSSxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDO29CQUM3RCxNQUFNLElBQUksR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksRUFBRSxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7b0JBQ3pDLEVBQUUsR0FBRyxNQUFNLGNBQWMsQ0FBQyxJQUFJLENBQUMsR0FBRyxHQUFHLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxHQUFHLEtBQUssRUFBRSxJQUFJLENBQUMsR0FBRyxHQUFHLENBQUMsSUFBSSxHQUFHLElBQUksQ0FBQyxHQUFHLEtBQUssRUFBRSxNQUFNLENBQUMsQ0FBQztnQkFDeEcsQ0FBQztnQkFDRCxJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUM7b0JBQ2pCLHVFQUF1RTtvQkFDdkUsc0VBQXNFO29CQUN0RSxzRUFBc0U7b0JBQ3RFLHNFQUFzRTtvQkFDdEUsRUFBRSxHQUFHLE1BQU0sa0JBQWtCLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxJQUFJLENBQUMsR0FBRyxFQUFFLE1BQU0sQ0FBQyxDQUFDO29CQUMxRCxJQUFJLEVBQUUsSUFBSSxDQUFDLGFBQWEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxLQUFLLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSTt3QkFBRSxFQUFFLEdBQUcsSUFBSSxDQUFDO2dCQUNwRSxDQUFDO2dCQUNELElBQUksT0FBTyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUM7b0JBQ2hCLGFBQWEsR0FBRyxFQUFFLENBQUM7b0JBQ25CLEdBQUcsQ0FBQywwQkFBMEIsRUFBRSxDQUFDLElBQUksSUFBSSxhQUFhLE9BQU8sT0FBTyxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsS0FBSzt3QkFDbEYsR0FBRyxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxNQUFNLEVBQUUsQ0FBQyxLQUFLLDhCQUE4QixDQUFDLENBQUMsQ0FBQyxFQUFFLGtDQUFrQyxDQUFDLENBQUM7Z0JBQ3ZHLENBQUM7WUFDSCxDQUFDO1FBQ0gsQ0FBQztRQUFDLE9BQU8sQ0FBQyxFQUFFLENBQUM7WUFBQyxHQUFHLENBQUMsdUNBQXVDLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxzQkFBc0IsQ0FBQyxDQUFDO1FBQUMsQ0FBQztRQUV6RyxPQUFPO1lBQ0wsR0FBRyxFQUFFLEdBQUcsRUFBRSxLQUFLLEVBQUUsUUFBUSxFQUFFLFNBQVMsRUFBRSxLQUFLLEVBQUUsT0FBTyxFQUFFLE9BQU8sSUFBSSxJQUFJLEVBQUUsU0FBUztZQUNoRixJQUFJLEVBQUUsRUFBRSxFQUFFLFFBQVEsRUFBRSxZQUFZLEVBQUUsYUFBYSxFQUFFLFFBQVE7WUFDekQsZUFBZSxFQUFFLGFBQWEsQ0FBQyxRQUFRLENBQUM7WUFDeEMsVUFBVSxFQUFFLFNBQVM7WUFDckIsSUFBSSxFQUFFLEdBQUcsQ0FBQyxJQUFJLElBQUksTUFBTTtZQUN4QixTQUFTLEVBQUUsSUFBSSxJQUFJLEVBQUUsQ0FBQyxXQUFXLEVBQUU7U0FDcEMsQ0FBQztJQUNKLENBQUM7Q0FBQTtBQUVELDhGQUE4RjtBQUM5RixFQUFFO0FBQ0YsOEVBQThFO0FBQzlFLDBFQUEwRTtBQUMxRSw0RUFBNEU7QUFDNUUseUVBQXlFO0FBQ3pFLDJFQUEyRTtBQUNwRSxTQUFTLGdCQUFnQixDQUFDLElBQUksRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLEtBQUs7SUFDdkQsSUFBSSxDQUFDLENBQUMsSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUM7UUFBRSxPQUFPLElBQUksQ0FBQztJQUM1RCxNQUFNLENBQUMsR0FBRyxHQUFHLENBQUM7SUFDZCxNQUFNLEVBQUUsR0FBRyxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxLQUFLLENBQUMsQ0FBQyxhQUFhO0lBQ3ZFLE1BQU0sRUFBRSxHQUFHLElBQUksR0FBRyxLQUFLLENBQUMsQ0FBbUMsYUFBYTtJQUN4RSxNQUFNLE9BQU8sR0FBRyxJQUFJLEdBQUcsSUFBSSxDQUFDO0lBQzVCLElBQUksRUFBRSxFQUFFLEdBQUcsQ0FBQztJQUNaLElBQUksS0FBSyxHQUFHLE9BQU8sRUFBRSxDQUFDO1FBQ3BCLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLEtBQUssQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsS0FBSyxDQUFDLEdBQUcsT0FBTyxDQUFDO1FBQ3hGLEVBQUUsR0FBRyxLQUFLLEdBQUcsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFHLFFBQVE7UUFDbkMsR0FBRyxHQUFHLElBQUksR0FBRyxJQUFJLEdBQUcsQ0FBQyxDQUFDLENBQUssMENBQTBDO0lBQ3ZFLENBQUM7U0FBTSxDQUFDO1FBQ04sTUFBTSxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEVBQUUsS0FBSyxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxLQUFLLENBQUMsR0FBRyxPQUFPLENBQUM7UUFDL0QsRUFBRSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsQ0FBQyxDQUFDLENBQUksUUFBUTtRQUNuQyxHQUFHLEdBQUcsR0FBRyxHQUFHLEtBQUssR0FBRyxDQUFDLENBQUMsQ0FBSyxRQUFRO0lBQ3JDLENBQUM7SUFDRCxPQUFPLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxNQUFNLEVBQUUsRUFBRSxFQUFFLENBQUM7QUFDakMsQ0FBQztBQUVNLFNBQVMsa0JBQWtCLENBQUMsT0FBTyxFQUFFLE1BQU07SUFDaEQsd0VBQXdFO0lBQ3hFLElBQUksQ0FBQyxDQUFDLE9BQU8sR0FBRyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQztRQUFFLE9BQU8sSUFBSSxDQUFDO0lBQ2pELE1BQU0sR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLE9BQU8sRUFBRSxDQUFDLEtBQUssQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsTUFBTSxFQUFFLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxPQUFPO0lBQy9FLE9BQU8sR0FBRyxHQUFHLEdBQUcsR0FBRyxJQUFJLENBQUM7QUFDMUIsQ0FBQztBQUVEOzs7Ozs7Ozs7O0dBVUc7QUFDSSxTQUFTLGNBQWMsQ0FBQyxJQUFJLEVBQUUsS0FBSyxFQUFFLFFBQVEsR0FBRyxHQUFHLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRSxHQUFFLENBQUM7SUFDeEUsTUFBTSxJQUFJLEdBQUcsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssR0FBRyxDQUFDLElBQUksQ0FBQyxDQUFDLGlCQUFpQixHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssR0FBRyxDQUFDLENBQUMsaUJBQWlCLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQ3BHLE1BQU0sR0FBRyxHQUFHLENBQUMsQ0FBQyxFQUFFLEVBQUU7UUFDaEIsQ0FBQyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsS0FBSyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDO1FBQ3hDLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztRQUNyRCxDQUFDLENBQUMsWUFBWSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDO1FBQ3BDLENBQUMsQ0FBQyxZQUFZLEdBQUcsS0FBSyxDQUFDO0lBQ3pCLENBQUMsQ0FBQztJQUNGLE1BQU0sR0FBRyxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLEtBQUssQ0FBQyxJQUFJLElBQUksQ0FBQyxDQUFDLENBQUMsS0FBSyxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO0lBQy9HLElBQUksR0FBRyxDQUFDLE1BQU0sR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsRUFBRSxJQUFJLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxFQUFFLENBQUM7UUFBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQUMsT0FBTyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsVUFBVSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsQ0FBQyxFQUFFLENBQUM7SUFBQyxDQUFDO0lBQ3BILE1BQU0sR0FBRyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsTUFBTSxJQUFJLENBQUMsQ0FBQyxDQUFDO0lBQ2pDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxJQUFJLEdBQUcsQ0FBQyxFQUFFLEtBQUssR0FBRyxDQUFDLENBQUM7SUFDL0IsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztRQUNyQixNQUFNLEVBQUUsR0FBRyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDbkIsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLGlCQUFpQixHQUFHLENBQUMsQ0FBQyxJQUFJLENBQUMsRUFBRSxLQUFLLElBQUksSUFBSSxFQUFFLElBQUksUUFBUSxHQUFHLEdBQUcsQ0FBQyxFQUFFLENBQUM7WUFBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFBQyxTQUFTO1FBQUMsQ0FBQztRQUM5RixNQUFNLEVBQUUsR0FBRyxHQUFHLEdBQUcsQ0FBQyxDQUFDLGlCQUFpQixDQUFDO1FBQ3JDLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxLQUFLLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDO1FBQzVDLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBQyxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxVQUFVLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQztRQUNyRCxDQUFDLENBQUMsTUFBTSxHQUFHLEVBQUUsQ0FBQztRQUNkLENBQUMsQ0FBQyxZQUFZLEdBQUcsQ0FBQyxDQUFDLEtBQUssSUFBSSxJQUFJLEVBQUUsR0FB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Q0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLEdBQUcsRUFDN0MsT0FBTyxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLEVBQUUsQ0FBQyxHQUFHLEVBQUUsRUFDdEQsUUFBUSxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDO29CQUMzQixtRUFBbUU7b0JBQ25FLGFBQWEsRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxXQUFXLEdBQUcsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUN0RCxXQUFXLEVBQUUsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsUUFBUSxHQUFHLElBQUksQ0FBQyxHQUFHLElBQUksRUFDckQsT0FBTyxFQUFFLElBQUksQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHLEdBQzdDLENBQUM7Z0JBQ0YsSUFBSSxNQUFNLEVBQUUsQ0FBQztvQkFDWCxHQUFHLENBQUMsWUFBWSxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLFVBQVUsR0FBRyxHQUFHLENBQUMsR0FBRyxHQUFHLENBQUM7b0JBQzVELEdBQUcsQ0FBQyxXQUFXLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsTUFBTSxHQUFHLEdBQUcsQ0FBQyxHQUFHLEdBQUcsQ0FBQztvQkFDdkQsR0FBRyxDQUFDLFFBQVEsR0FBRyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxLQUFLLElBQUksQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsT0FBTyxHQUFHLEdBQUcsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsSUFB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QUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUM7UUFDN0csQ0FBQyxDQUFDLFNBQVMsRUFBQyxLQUFLLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLENBQUM7SUFDaEUsaUJBQWlCO0lBQ2pCLENBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFFBQVEsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLE9BQU8sQ0FBQztRQUMzRyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsT0FBTyxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsUUFBUSxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDO1FBQzNHLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUM7UUFDN0csQ0FBQyxDQUFDLFNBQVMsRUFBQyxNQUFNLENBQUMsQ0FBQztJQUNyQixpQkFBaUI7SUFDakIsQ0FBQyxDQUFDLENBQUMsU0FBUyxFQUFDLE1BQU0sQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsT0FBTyxDQUFDO1FBQzFHLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxPQUFPLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFFBQVEsRUFBQyxRQUFRLENBQUM7UUFDM0csQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLE9BQU8sQ0FBQztRQUM1RyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsUUFBUSxDQUFDLEVBQUMsQ0FBQyxDQUFDLFNBQVMsRUFBQyxRQUFRLENBQUMsRUFBQyxDQUFDLENBQUMsU0FBUyxFQUFDLFFBQVEsQ0FBQyxFQUFDLENBQUMsQ0FBQyxTQUFTLEVBQUMsT0FBTyxDQUFDLENBQUM7Q0FDL0csQ0FBQztBQUVGLHFFQUFxRTtBQUNyRSxTQUFTLFdBQVcsQ0FBQyxJQUFJLEVBQUUsR0FBRyxFQUFFLEdBQUc7SUFDakMsTUFBTSxJQUFJLEdBQUcsTUFBTSxFQUFFLElBQUksR0FBRyxNQUFNLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsR0FBRyxJQUFJLENBQUMsRUFBRSxDQUFDLEdBQUcsR0FBRyxDQUFDLENBQUM7SUFDckUsSUFBSSxJQUFJLEdBQUcsUUFBUSxDQUFDO0lBQ3BCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO1FBQ3pDLE1BQU0sRUFBRSxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxHQUFHLElBQUksRUFBRSxFQUFFLEdBQUcsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO1FBQ3JFLE1BQU0sRUFBRSxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxJQUFJLEVBQUUsRUFBRSxHQUFHLENBQUMsSUFBSSxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxHQUFHLENBQUMsR0FBRyxJQUFJLENBQUM7UUFDN0UsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQztRQUNqQyxNQUFNLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUM7UUFDN0IsTUFBTSxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUMzRSxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQUUsR0FBRyxDQUFDLEdBQUcsRUFBRSxFQUFFLEVBQUUsR0FBRyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUM7UUFDL0MsSUFBSSxDQUFDLEdBQUcsSUFBSTtZQUFFLElBQUksR0FBRyxDQUFDLENBQUM7SUFDekIsQ0FBQztJQUNELE9BQU8sSUFBSSxDQUFDO0FBQ2QsQ0FBQztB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Q0FBQztvQkFDMUIsT0FBTyxFQUFFLENBQUMsRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUMsR0FBRyxHQUFHLENBQUMsRUFBRSxDQUFDLEVBQUUsR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEdBQUcsR0FBRyxJQUFJLENBQUMsR0FBRyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUM7Z0JBQzNHLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksTUFBTSxDQUFDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztnQkFDL0QsSUFBSSxNQUFNLENBQUMsTUFBTSxHQUFHLEVBQUU7b0JBQUUsTUFBTSxJQUFJLEtBQUssQ0FBQyxhQUFhLENBQUMsQ0FBQztnQkFDdkQsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLElBQUksRUFBRSxDQUFDLENBQUMsSUFBSSxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLE9BQU8sRUFBRSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxNQUFNLEdBQUcsR0FBRyxDQUFDLEdBQUcsRUFBRSxFQUFFLE1BQU0sRUFBRSxDQUFDLENBQUM7Z0JBQy9HLElBQUksR0FBRztvQkFBRSxHQUFHLENBQUMscUJBQXFCLENBQUMsQ0FBQyxFQUFFLElBQUksQ0FBQyxDQUFDLElBQUksTUFBTSxDQUFDLENBQUMsQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLENBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQyxTQUFTLE1BQU0sQ0FBQyxNQUFNLE1BQU0sQ0FBQyxDQUFDO1lBQ2xILENBQUM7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Q0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUN6RixNQUFNLEtBQUssR0FBRyxFQUFFLENBQUM7SUFDakIsS0FBSyxNQUFNLENBQUMsSUFBSSxHQUFHLEVBQUUsQ0FBQztRQUNwQixPQUFPLEtBQUssQ0FBQyxNQUFNLElBQUksQ0FBQyxJQUFJLEtBQUssQ0FBQyxLQUFLLENBQUMsS0FBSyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsRUFBRSxLQUFLLENBQUMsS0FBSyxDQUFDLE1BQU0sR0FBRyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDO1lBQUUsS0FBSyxDQUFDLEdBQUcsRUFBRSxDQUFDO1FBQ3pHLEtBQUssQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDaEIsQ0FBQztJQUNELE1BQU0sS0FBSyxHQUFHLEVBQUUsQ0FBQztJQUNqQixLQUFLLElBQUksQ0FBQyxHQUFHLEdBQUcsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztRQUN6QyxNQUFNLENBQUMsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDakIsT0FBTyxLQUFLLENBQUMsTUFBTSxJQUFJLENBQUMsSUFBSSxLQUFLLENBQUMsS0FBSyxDQUFDLEtBQUssQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLEVBQUUsS0FBSyxDQUFDLEtBQUssQ0FBQyxNQUFNLEdBQUcsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLElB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RSxJQUFJLEdBQUcsSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUM7WUFDbkQsTUFBTSxFQUFFLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLEdBQUcsSUFBSSxFQUFFLElBQUksR0FBRyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7WUFDckQsTUFBTSxLQUFLLEdBQUc7Z0JBQ1osRUFBRSxHQUFHLEVBQUUsSUFBSSxDQUFDLEdBQUcsR0FBRyxDQUFDLElBQUksR0FBRyxJQUFJLEdBQUcsRUFBRSxDQUFDLEdBQUcsQ0FBQyxLQUFLLEdBQUcsSUFBSSxDQUFDLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEdBQUcsQ0FBQyxJQUFJLEdBQUcsSUFBSSxHQUFHLEVBQUUsQ0FBQyxHQUFHLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQyxFQUFFO2dCQUM1RyxFQUFFLEdBQUcsRUFBRSxJQUFJLENBQUMsR0FBRyxHQUFHLEtBQUssR0FBRyxJQUFJLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxJQUFJLENBQUMsR0FBRyxHQUFHLEtBQUssR0FBRyxJQUFJLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEVBQUU7Z0JBQ2hHLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEdBQUcsS0FBSyxHQUFHLElBQUksRUFBRSxFQUFFLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEdBQUcsS0FBSyxHQUFHLElBQUksRUFBRTthQUNqRyxDQUFDO1lBQ0YsTUFBTSxHQUFHLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsYUFBYSxDQUFDLE1BQU0sRUFBRSxDQUFDLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1lBQ25FLElBQUksQ0FBQyxHQUFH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LEVBQ1IsMEVBQUssS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLEVBQUUsU0FBUyxFQUFFLENBQUMsRUFBRSwrR0FFbkMsQ0FBQyxZQUFDLEtBQUssQ0FBQyxNQUFNLENBQUMsVUFBa0IsMENBQUUsY0FBYyxtQ0FBSSxJQUFJLENBQUMsQ0FBQyxjQUFjLEVBQUUsMkZBRTlFLElBQ0YsQ0FDUCxFQUNBLE1BQU0sSUFBSSxNQUFNLElBQUksTUFBTSxDQUFDLE1BQU0sS0FBSyxDQUFDLElBQUksQ0FDMUMseUVBQUssS0FBSyxFQUFFLEVBQUUsS0FBSyxFQUFFLEdBQUcsQ0FBQyxHQUFHLEVBQUUsU0FBUyxFQUFFLENBQUMsRUFBRSxzRUFBNkQsQ0FDMUcsSUFDRyxDQUNQO0FBQ0gsQ0FBQztBQUVELGlFQUFlLE1BQU07QUFFYixTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9zcGlsbC10cmFjZS1zbmFrZS9zcmMvdHJhY2UtZW5naW5lLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9HcmFwaGljXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2dlb21ldHJ5L1BvaW50XCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2dlb21ldHJ5L1BvbHlsaW5lXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2dlb21ldHJ5L2dlb21ldHJ5RW5naW5lXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9GZWF0dXJlTGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvbGF5ZXJzL0dyYXBoaWNzTGF5ZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtYXJjZ2lzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9lbW90aW9uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9zcGlsbC10cmFjZS1zbmFrZS9zcmMvcnVudGltZS93aWRnZXQudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8vIEB0cy1ub2NoZWNrXHJcbi8qKlxyXG4gKiB0cmFjZS1lbmdpbmUuanMg4oCUIE5hdGlvbmFsIHNwaWxsIHRyYWplY3RvcnkgZW5naW5lIChKUyBwb3J0IG9mIHNwaWxsX3RyYWNlLnB5KVxyXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cclxuICpcclxuICogRmFpdGhmdWwgcG9ydCBvZiB0aGUgUHl0aG9uIG9yYWNsZS4gRGVwZW5kZW5jeS1mcmVlIEVTTTogcnVucyBpbiBwbGFpbiBOb2RlXHJcbiAqICg+PTE4LCBnbG9iYWwgZmV0Y2gpIGZvciBnb2xkZW4gdGVzdGluZyBhbmQgaW4gdGhlIGJyb3dzZXIgaW5zaWRlIHRoZSBFeEJcclxuICogd2lkZ2V0LiBOTyBAYXJjZ2lzIGltcG9ydHMgaGVyZSDigJQgdGhlIHdpZGdldCB3cmFwcyB0aGlzIG1vZHVsZSBhbmQgc3VwcGxpZXNcclxuICogbGF5ZXIgYWNjZXNzIHRocm91Z2ggaW5qZWN0YWJsZSBwcm92aWRlcnM6XHJcbiAqXHJcbiAqICAgY29uZmlnLndpZHRoUHJvdmlkZXIoZW52ZWxvcGUpICAtPiBbe2xhdCwgbG9uLCB3aWR0aH1dICAgKEdMT1cgbWlkcG9pbnRzIGluIGJib3gpXHJcbiAqICAgY29uZmlnLnNpdGVQcm92aWRlcnMgICAgICAgICAgICAtPiBbe25hbWUsIGJ1ZmZlcl9tLCBmZXRjaDogYXN5bmMgKCkgPT4gW3tuYW1lLCBsYXQsIGxvbiwgLi4uZXh0cmF9XX1dXHJcbiAqICAgY29uZmlnLnJlY2VwdG9yUHJvdmlkZXJzICAgICAgICAtPiBzYW1lIHNoYXBlIGFzIHNpdGVQcm92aWRlcnNcclxuICpcclxuICogUG9ydCBnb3RjaGFzIGhvbm9yZWQgKHNlZSBSRUFETUUpOlxyXG4gKiAgIDEuIGdlb3NlcnZlciBDUUwgQkJPWCBpcyBsYXQsbG9uIGF4aXMgb3JkZXIgKEVQU0c6NDI2OSAvIFdGUyAyLjApXHJcbiAqICAgMi4gSFIgTkhEUGx1c0lEICE9IE1SIGNvbWlkIOKAlCB3aWR0aHMgc2FtcGxlZCBzcGF0aWFsbHksIG5ldmVyIElELWpvaW5lZFxyXG4gKiAgIDMuIGltcG91bmRtZW50ID0gd2JhcmVhdHlwZSBpbiAoTGFrZVBvbmQsIFJlc2Vydm9pcilcclxuICogICA0LiB3aWR0aCBvdmVycmlkZSBzYW1wbGVkIGluIHdpbmRvd3M7IGZhaWx1cmUgZGVncmFkZXMgdG8gZm9ybXVsYSB3aWR0aHNcclxuICogICA1LiBOTERJL2dlb3NlcnZlciBlbXB0eS0yMDAgLT4gcmV0cnkgM3ggd2l0aCBiYWNrb2ZmXHJcbiAqICAgNi4gc25hcCBjbGljayB0byBzdHJlYW1vcmRlID49IG1pblN0cmVhbU9yZGVyXHJcbiAqICAgNy4gTmF0aW9uYWwgTWFwIE5IRCBwb2x5Z29uczogMTUgcyBidWRnZXQgKyA1LW1pbiBicmVha2VyICsgTkhEUGx1cyBNUlxyXG4gKiAgICAgIG1pcnJvciBvbiB0aGUgVVNHUyBnZW9zZXJ2ZXIgKHYxLjEyLjIpIOKAlCBzZWUgbmhkRmVhdHVyZXMoKVxyXG4gKiAgIDguIE5MREkgZ2F1Z2UgbG9va3VwIChud2lzc2l0ZSkgb24gaXRzIG93biBidWRnZXQ7IGlmIGl0IGZhaWxzIHRoZSB0cmFjZVxyXG4gKiAgICAgIGNvbnRpbnVlcyBXSVRIT1VUIGxpdmUgZ2F1Z2VzIChFUk9NIG1vbnRobHkgbW9kZWxlZCBmbG93KSBhbmQgc2F5cyBzb1xyXG4gKiAgICAgIGluIHRoZSB3YXJuaW5ncyAodjEuMTIuMywgMjAyNi0xMC0yMyBVU0dTIE5MREkgb3V0YWdlIGh1bmcgZXZlcnkgdHJhY2UpXHJcbiAqXHJcbiAqIENvcnJpZG9yIG1vZGUgKHYxLjYpOiBVUyBmZWRlcmFsIHNlcnZpY2VzIChOTERJL05IRFBsdXMvTldJUykgZW5kIGF0IHRoZVxyXG4gKiBib3JkZXIuIGNvbmZpZy5jb3JyaWRvcnMgbGlzdHMgcHJlY29tcHV0ZWQgY29ycmlkb3IgZmlsZXMgKHNlZVxyXG4gKiBjb3JyaWRvcnMvYnVpbGRfY29ycmlkb3JzLnB5KSDigJQgYSBzdGF0aW9uZWQgY2VudGVybGluZSArIGF1dGhvcmVkIGh5ZHJhdWxpY1xyXG4gKiBhdHRyaWJ1dGVzICsgYSBmbG93IG1vZGVsIGJvdW5kIHRvIEVDQ0MgKFdhdGVyIFN1cnZleSBvZiBDYW5hZGEpIGdhdWdlcy5cclxuICogQSBjbGljayB0aGF0IGxhbmRzIHdpdGhpbiBhIGNvcnJpZG9yJ3Mgc25hcF9tIHJ1bnMgZW50aXJlbHkgb24gY29ycmlkb3JcclxuICogZGF0YTsgY29ycmlkb3JzIGNoYWluIGRvd25zdHJlYW0gdmlhIGNvbnRpbnVlc190byAoQnJ1bmV0dGUgLT4gRnJhc2VyKSxcclxuICogd2l0aCBzaG9ydCBjb25mbHVlbmNlIGdhcHMgYnJpZGdlZCBieSBhIHN0cmFpZ2h0IGNvbm5lY3RvciB0aGF0IGluaGVyaXRzXHJcbiAqIHRoZSBET1dOU1RSRUFNIGNvcnJpZG9yJ3MgaHlkcmF1bGljcy4gQWxsIHBoeXNpY3MgKGNvbXB1dGVUcmFjZSkgaXMgc2hhcmVkXHJcbiAqIHdpdGggdGhlIFVTIHBhdGguXHJcbiAqL1xyXG5cclxuZXhwb3J0IGNvbnN0IEVOR0lORV9WRVJTSU9OID0gXCIxLjEyLjNcIjtcclxuXHJcbmNvbnN0IE5MRElfQkFTRSA9IFwiaHR0cHM6Ly9hcGkud2F0ZXIudXNncy5nb3YvbmxkaVwiO1xyXG5jb25zdCBHRU9TRVJWRVIgPSBcImh0dHBzOi8vYXBpLndhdGVyLnVzZ3MuZ292L2dlb3NlcnZlci93bWFkYXRhL293c1wiO1xyXG5jb25zdCBOV0lTX0lWID0gXCJodHRwczovL3dhdGVyc2VydmljZXMudXNncy5nb3Yvbndpcy9pdi9cIjtcclxuY29uc3QgTldJU19TSVRFID0gXCJodHRwczovL3dhdGVyc2VydmljZXMudXNncy5nb3Yvbndpcy9zaXRlL1wiO1xyXG5jb25zdCBOV0lTX1NUQVQgPSBcImh0dHBzOi8vd2F0ZXJzZXJ2aWNlcy51c2dzLmdvdi9ud2lzL3N0YXQvXCI7XHJcbmNvbnN0IEVDQ0NfQVBJID0gXCJodHRwczovL2FwaS53ZWF0aGVyLmdjLmNhL2NvbGxlY3Rpb25zXCI7XHJcblxyXG4vKipcclxuICogTkhEUGx1cyBNUiB3YXRlcmJvZHkgZmxhZ3MgbGFnIHJlYWxpdHkg4oCUIHJlYWNoZXMgdGhyb3VnaCBSRU1PVkVEIGRhbXMgc3RpbGxcclxuICogY2Fycnkgd2JhcmVhdHlwZSBMYWtlUG9uZCBhbmQgd291bGQgZmFsc2Utc3RvcCB0aGUgY2xvY2suIEtub3duIHJlbW92YWxzXHJcbiAqIGFyZSBleGNsdWRlZCBoZXJlIChleHRlbmRhYmxlIHBlci1ydW4gdmlhIGNvbmZpZy5pbXBvdW5kRXhjbHVkZUNvbWlkcykuXHJcbiAqL1xyXG5leHBvcnQgY29uc3QgUkVNT1ZFRF9JTVBPVU5ETUVOVF9DT01JRFMgPSBuZXcgU2V0KFtcclxuICAvLyBNaWxsdG93biBEYW0sIENsYXJrIEZvcmsgYXQgQm9ubmVyIE1UIOKAlCByZW1vdmVkIDIwMDgtMjAxMCAocmVwb3J0ZWQgYnkgQ29keSAyMDI2LTA3LTA3KVxyXG4gIDI0MjkzMTIwLCAyNDI5MzEyMiwgMjQyOTMxMjQsXHJcblxyXG4gIC8vIC0tLSB2MS4xMSBzd2VlcCAoMjAyNi0wOS0xNCkuIEV2ZXJ5IGNvbWlkIGJlbG93IHdhcyBjb25maXJtZWQgYWdhaW5zdCBhXHJcbiAgLy8gbGl2ZSB3bWFkYXRhOm5oZGZsb3dsaW5lX25ldHdvcmsgcXVlcnkgYXMgc3RpbGwgY2Fycnlpbmcgd2JhcmVhdHlwZVxyXG4gIC8vICdMYWtlUG9uZCcuIFJlYWNoZXMgd2VyZSBvbmx5IGFkZGVkIHdoZXJlIHRoZSByZW1vdmFsIGlzIGRvY3VtZW50ZWQgQU5EXHJcbiAgLy8gdGhlIHJlYWNoIHNpdHMgaW4gdGhlIGZvcm1lciBwb29sOiBCdWxsIFJ1biAoT1IpLCBMYWtlIFdhbGNvdHQgKElEKSBhbmRcclxuICAvLyBGbGF0aGVhZCAoTVQpIGNhbWUgYmFjayBpbiB0aGUgc2FtZSBzd2VlcCBhbmQgYXJlIFJFQUwg4oCUIGxlZnQgYWxvbmUuXHJcbiAgLy8gUm9ndWUgKFNhdmFnZSBSYXBpZHMvR29sZCBSYXkpLCBIb29kIChQb3dlcmRhbGUpIGFuZCBQZW5vYnNjb3RcclxuICAvLyAoVmVhemllL0dyZWF0IFdvcmtzKSBjYW1lIGJhY2sgY2xlYW4g4oCUIE5IRCBhbHJlYWR5IHVwZGF0ZWQsIG5vdGhpbmcgdG8gYWRkLlxyXG5cclxuICAvLyBFbHdoYSBEYW0sIEVsd2hhIFJpdmVyIFdBIOKAlCByZW1vdmVkIDIwMTIgKGZvcm1lciBMYWtlIEFsZHdlbGwpXHJcbiAgMjM5OTcwNTgsIDIzOTk3MDYwLCAyMzk5NzA2MixcclxuICAvLyBHbGluZXMgQ2FueW9uIERhbSwgRWx3aGEgUml2ZXIgV0Eg4oCUIHJlbW92ZWQgMjAxNCAoZm9ybWVyIExha2UgTWlsbHMpXHJcbiAgMjM5OTcxMTIsIDIzOTk3MTE0LCAyMzk5NzExNiwgMjM5OTcxMTgsIDIzOTk3MTIwLCAyMzk5NzEyMiwgMjM5OTcxNTgsXHJcblxyXG4gIC8vIEtsYW1hdGggUml2ZXIgQ0EvT1Ig4oCUIEouQy4gQm95bGUsIENvcGNvIDEgJiAyLCBJcm9uIEdhdGUsIHJlbW92ZWQgMjAyMy0yNC5cclxuICAvLyBOT1RFOiB0aGUgTkhEICpwb2x5Z29uKiBsYXllciBpcyBzdGFsZSBoZXJlIHRvbyAoSXJvbiBHYXRlIDMuOCBrbcKyIGFuZFxyXG4gIC8vIENvcGNvIExha2UgNC4wIGttwrIgc3RpbGwgcHJlc2VudCksIHNvIHRoZXNlIGFsc28gbmVlZCBuZWFyUml2ZXJSZWFjaCB0b1xyXG4gIC8vIHRyZWF0IHRoZW0gYXMgZnJlZS1mbG93aW5nIG9yIGEgcG9vbCBjbGljayBzdGlsbCBkaXNwYXRjaGVzIG9wZW4gd2F0ZXIuXHJcbiAgMzU5MzExLCAzNTkzMTUsIDM1OTMxOSwgMzU5MzIxLCAzNTkzMjcsIDM1OTMzMSwgMzU5MzMzLFxyXG4gIDM2Mjg2NywgMzYyODY5LCAzNjI4NzEsIDM2Mjg3NSwgMzYyODgxLCAzNjI4ODMsIDM2Mjg4OSwgMzYyODkzLCAzNjI4OTUsXHJcbiAgMzYyODk5LCAzNjI5MDksIDM2MjkxNywgMzYyOTE5LCAzNjI5MjMsIDM2MjkyNyxcclxuICAvLyAuLi5hbmQgdGhlIHRyaWJ1dGFyeSBhcm1zIHRoYXQgbGF5IGluc2lkZSB0aG9zZSBwb29sc1xyXG4gIDM1OTMwOSwgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gdW5uYW1lZCwgaW4gSm9obiBDIEJveWxlIFJlc2Vydm9pclxyXG4gIDM2Mjg1NSwgMzYyODYxLCAzNjI4NzMsICAgICAgICAgICAgICAgICAgLy8gdW5uYW1lZCArIFNjb3RjaCBDcmVlaywgaW4gSXJvbiBHYXRlIFJlc2Vydm9pclxyXG4gIDM2Mjg1MSwgMzY0NzQ3LCAzNjI4NTMsICAgICAgICAgICAgICAgICAgLy8gQ2FtcCBDcmVlayArIFNjb3RjaCBDcmVlayBhcm1zLCBJcm9uIEdhdGVcclxuICAvLyBKZW5ueSBDcmVlayAzNTkzMjUgaXMgZmxhZ2dlZCBMYWtlUG9uZCB3aXRoIG5vIHBvb2wgcG9seWdvbiBhbmQgbm9cclxuICAvLyBkb2N1bWVudGVkIHJlbW92YWwg4oCUIGRlbGliZXJhdGVseSBOT1QgZXhjbHVkZWQgKGFuIGlzb2xhdGVkIHJlYWNoIGNhbm5vdFxyXG4gIC8vIHJlYWNoIGltcG91bmRTdG9wS20gYW55d2F5LCBhbmQgYSBzdGFsZSBzdG9wIGlzIHRoZSBzYWZlIGZhaWx1cmUgbW9kZSkuXHJcblxyXG4gIC8vIENvbmRpdCBEYW0sIFdoaXRlIFNhbG1vbiBSaXZlciBXQSDigJQgcmVtb3ZlZCAyMDExIChmb3JtZXIgTm9ydGh3ZXN0ZXJuIExha2UpXHJcbiAgMjQ1MDQ4MDIsIDI0NTA0ODA0LCAyNDUwNDgwNixcclxuXSk7XHJcblxyXG4vKiogUmVtb3ZlZC1kYW0gY29taWRzIGZvciB0aGlzIHJ1bjogdGhlIGJ1aWx0LWluIGxpc3QgcGx1cyBwZXItcnVuIGFkZGl0aW9ucy4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGV4Y2x1ZGVkSW1wb3VuZG1lbnRzKGNmZykge1xyXG4gIHJldHVybiBuZXcgU2V0KFsuLi5SRU1PVkVEX0lNUE9VTkRNRU5UX0NPTUlEUywgLi4uKGNmZy5pbXBvdW5kRXhjbHVkZUNvbWlkcyB8fCBbXSldKTtcclxufVxyXG5cclxuLyoqXHJcbiAqIENoYW5uZWwgcmVyb3V0ZXMgKHYxLjEyKS4gTkhEUGx1cyBNUidzIG1haW4gcGF0aCAoZGl2ZXJnZW5jZT0xKSBpcyBzb21ldGltZXMgdGhlIFdST05HXHJcbiAqIGNoYW5uZWw6IGF0IE5ldyBIYXJtb255IElOIHRoZSBtYWluIHBhdGggaXMgdGhlIH4xMyBrbSBkcnkgaGlzdG9yaWMgbWVhbmRlciAoXCJXYWJhc2ggUml2ZXJcclxuICogT2xkIENoYW5uZWxcIikgYW5kIHRoZSBsaXZlIHJpdmVyIGlzIHRoZSAzLjMwIGttIGRpdmVyZ2VuY2U9MiBjdXRvZmYgMTAzODIxMzMuIE5MREkgRE1cclxuICogbmF2aWdhdGlvbiBmb2xsb3dzIHRoZSBtYWluIHBhdGgsIHNvIHRoZSBETSBjb21pZCBzZXQgaXMgc3BsaWNlZDogYGRyb3BgIGxlYXZlcywgYGFkZGBcclxuICogam9pbnMgd2l0aCBnZW9tZXRyeSArIFZBQXMgZnJvbSB0aGUgc2FtZSB2YWFCYXRjaCBjYWxsLiBPcmRlcmluZyBuZWVkcyBubyBzcGVjaWFsIGNvZGU6XHJcbiAqIGFzc2VtYmxlVHJhY2Ugc29ydHMgYnkgaHlkcm9zZXEgYW5kIE5IRFBsdXMgZ3VhcmFudGVlcyBoeWRyb3NlcShzcGxpdCkgPiBoeWRyb3NlcShhZGQpID5cclxuICogaHlkcm9zZXEocmVqb2luKSBvbiBldmVyeSBkb3duc3RyZWFtIHBhdGgsIG1haW4gb3IgbWlub3IgLS0gdGhlIHNwbGljZSBjaGVja3MgaXQgYW55d2F5XHJcbiAqIGFuZCByZXN0b3JlcyB0aGUgbWFpbiBwYXRoIGlmIHRoZSBjaGVjayBmYWlscy4gRXh0ZW5kYWJsZSBwZXItcnVuIHZpYSBjb25maWcucmVyb3V0ZXM7XHJcbiAqIGNvbmZpZy5hcHBseVJlcm91dGVzPWZhbHNlIGdpdmVzIHRoZSByYXcgTkxESSBwYXRoIChiZWZvcmUvYWZ0ZXIgdGVzdHMpLlxyXG4gKi9cclxuZXhwb3J0IGNvbnN0IENIQU5ORUxfUkVST1VURVMgPSBbXHJcbiAge1xyXG4gICAgaWQ6IFwibmV3LWhhcm1vbnktY3V0b2ZmXCIsXHJcbiAgICBuYW1lOiBcIk5ldyBIYXJtb255IGN1dG9mZlwiLFxyXG4gICAgcml2ZXI6IFwiV2FiYXNoIFJpdmVyLCBJTC9JTlwiLFxyXG4gICAgbm90ZTogXCJDb25maXJtZWQgbGl2ZSAyMDI2LTA5LTIzLiBVU0dTIDAzMzc4NTAwIGlzIGluZGV4ZWQgdG8gdGhlIHNwbGl0IGNvbWlkIGFuZCBzdGF5cyBvbiB0aGUgdHJhY2UuXCIsXHJcbiAgICBzcGxpdDogMTAzODIxMjUsICAgLy8gbGFzdCBzaGFyZWQgY29taWQgYWJvdmUgdGhlIGRpdmVyZ2VuY2UgKERBIDc1LDU4NiBrbTIpXHJcbiAgICByZWpvaW46IDEwMzgyMTM5LCAgLy8gZmlyc3Qgc2hhcmVkIGNvbWlkIGJlbG93IChoeWRyb3NlcSA0MzAwMDEzMTkpXHJcbiAgICBkcm9wOiBbMTAzODIxMjcsIDEwMzgxNzQ1LCAxMDM4MTc2MSwgMTAzODIxMjksIDEwMzgyMTMxLCA5MzUxMjAwNjAsIDkzNTEyMDA1OSxcclxuICAgICAgICAgICAxMDM4MzE0NSwgMTAzODIxNDEsIDEwMzgxNzg1LCAxMDM4MjEzNV0sXHJcbiAgICBhZGQ6IFsxMDM4MjEzM10sICAgLy8gZGl2ZXJnZW5jZSAyLCBzdHJlYW1vcmRlIDQsIDMuMzAga20sIGh5ZHJvc2VxIDQzMDAwMTM2N1xyXG4gIH0sXHJcbl07XHJcblxyXG4vKiogUmVyb3V0ZXMgZm9yIHRoaXMgcnVuOiB0aGUgYnVpbHQtaW4gdGFibGUgcGx1cyBwZXItcnVuIGFkZGl0aW9ucyAobm9uZSB3aGVuIGRpc2FibGVkKS4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGFjdGl2ZVJlcm91dGVzKGNmZykge1xyXG4gIHJldHVybiBjZmcuYXBwbHlSZXJvdXRlcyA9PT0gZmFsc2UgPyBbXSA6IFsuLi5DSEFOTkVMX1JFUk9VVEVTLCAuLi4oY2ZnLnJlcm91dGVzIHx8IFtdKV07XHJcbn1cclxuXHJcbmV4cG9ydCBjb25zdCBERUZBVUxUX0NPTkZJRyA9IHtcclxuICBtYXhEaXN0YW5jZUttOiAzMDAsXHJcbiAgbWF4SG91cnM6IDI0LFxyXG4gIHJlc29sdXRpb25NOiAxMDAuMCxcclxuICBzYWZldHlGYWN0b3I6IDEuNSxcclxuICBtYW5uaW5nTjogMC4wNDUsXHJcbiAgbWluU3RyZWFtT3JkZXI6IDQsXHJcbiAgd2lkdGhQcm92aWRlcjogbnVsbCwgICAgICAgIC8vIGFzeW5jIChlbnYge3htaW4seW1pbix4bWF4LHltYXh9KSA9PiBbe2xhdCwgbG9uLCB3aWR0aH1dXHJcbiAgd2lkdGhTYW1wbGVSYWRpdXNNOiA4MDAsXHJcbiAgd2lkdGhXaW5kb3dQb2ludHM6IDEwMCwgICAgIC8vIHRyYWNlIHBvaW50cyBwZXIgb3ZlcnJpZGUgc2FtcGxpbmcgd2luZG93ICh+MTAga20pXHJcbiAgc2l0ZVByb3ZpZGVyczogW10sXHJcbiAgcmVjZXB0b3JQcm92aWRlcnM6IFtdLFxyXG4gIHVwc3RyZWFtR2F1Z2VLbTogMzAsICAgICAgICAvLyBzZWFyY2ggVU0gdGhpcyBmYXIgZm9yIGFuIHVwc3RyZWFtIGFuY2hvciBnYXVnZTsgMCA9IG9mZlxyXG4gIGdhdWdlTG9va3VwVGltZW91dE1zOiAyNTAwMCwgLy8gdjEuMTIuMzogcGVyLXRyeSBidWRnZXQgZm9yIHRoZSBOTERJIGdhdWdlIGxvb2t1cCAoMiB0cmllcylcclxuICBxSW50ZXJwOiBcImRyYWluYWdlLWFyZWFcIiwgICAvLyAnZHJhaW5hZ2UtYXJlYScgKFEganVtcHMgYXQgY29uZmx1ZW5jZXMpIHwgJ2Rpc3RhbmNlJyAobGVnYWN5IGxpbmVhciBzbWVhcilcclxuICBnYXVnZVN0YXRGYWxsYmFjazogdHJ1ZSwgICAgLy8gZ2F1Z2UgSVYgZmVlZCBkb3duIC0+IHBlcmlvZC1vZi1yZWNvcmQgbWVkaWFuIGRhaWx5IGZsb3cgKFBheXRvbidzIGdldF9kaXNjaGFyZ2UgcGF0dGVybilcclxuICBpbXBvdW5kU3RvcEttOiAyLjAsXHJcbiAgaW1wb3VuZEV4Y2x1ZGVDb21pZHM6IFtdLCAgIC8vIGV4dHJhIHJlbW92ZWQtZGFtIGNvbWlkcyBiZXlvbmQgUkVNT1ZFRF9JTVBPVU5ETUVOVF9DT01JRFNcclxuICByZXJvdXRlczogW10sICAgICAgICAgICAgICAgLy8gZXh0cmEgY2hhbm5lbCByZXJvdXRlcyAoQ0hBTk5FTF9SRVJPVVRFUyBzaGFwZSksIHYxLjEyXHJcbiAgYXBwbHlSZXJvdXRlczogdHJ1ZSwgICAgICAgIC8vIGZhbHNlID0gcmF3IE5MREkgRE0gcGF0aCAoYmVmb3JlL2FmdGVyIGNvbXBhcmlzb25zKVxyXG4gIHNuYXBQcmVmZXJNOiAzMDAsICAgICAgICAgICAvLyBwcmVmZXIgYSBtYWluLXBhdGggLyBoaWdoZXN0LW9yZGVyIHJlYWNoIHdpdGhpbiB0aGlzIG9mIHRoZSBjbGlja1xyXG4gIHNuYXBNZXRyaWM6IFwic2VnbWVudFwiLCAgICAgIC8vICdzZWdtZW50JyAocG9pbnQtdG8tc2VnbWVudCkgfCAndmVydGV4JyAodjEuMDogZXZlcnkgM3JkIHZlcnRleDsgcGFyaXR5IGZpeHR1cmVzKVxyXG4gIGpvYnNvblFhTWluU3BlY2lmaWNSYXRpbzogMC4yLCAvLyBFUk9NIHJvd3MgYmVsb3cgdGhpcyB4IHRyYWNlLW1lZGlhbiBzcGVjaWZpYyBmbG93IGFyZSByZWJ1aWx0IChzaWRlIGNoYW5uZWxzKVxyXG4gIGNvcnJpZG9yczogW10sICAgICAgICAgICAgICAvLyBjb3JyaWRvciBkb2NzIG9yIFVSTHMgKENhbmFkaWFuIHJpdmVycywgc2VlIGNvcnJpZG9ycy8pXHJcbiAgY29ycmlkb3JHYXBNYXhNOiAyMDAwLCAgICAgIC8vIG1heCBjb25mbHVlbmNlIGdhcCBicmlkZ2VkIHdoZW4gY2hhaW5pbmcgY29ycmlkb3JzXHJcbiAgdGltaW5nTW9kZWw6IFwiaHlkcmF1bGljXCIsICAgLy8gJ2h5ZHJhdWxpYycgKFY9US9BIHggc2FmZXR5KSB8ICdqb2Jzb24nIChVU0dTIFdSSVIgOTYtNDAxMyBkeWUtc3R1ZHkgcmVncmVzc2lvbnMpXHJcbiAgYXNPZjogbnVsbCwgICAgICAgICAgICAgICAgIC8vICdZWVlZLU1NLUREJyBoaXN0b3JpY2FsIFE7IG51bGwgPSBsaXZlXHJcbiAgdmVyYm9zZTogdHJ1ZSxcclxuICBvcGVuV2F0ZXI6IHt9LCAgICAgICAgICAgICAgLy8gb3ZlcnJpZGVzIGZvciBERUZBVUxUX09QRU5XQVRFUiAodjEuNyBsYWtlL3Jlc2Vydm9pciBtb2RlKVxyXG59O1xyXG5cclxuLyoqIE9wZW4td2F0ZXIgKGxha2UvcmVzZXJ2b2lyKSBtb2RlIOKAlCBHTk9NRS1zdHlsZSBwYXJ0aWNsZSB0cmFuc3BvcnRcclxuICogIChOT0FBIFRlY2ggRG9jIE5PUyBPUiZSIDQwLCBwdWJsaWMgZG9tYWluKS4gVmFsaWRhdGVkIGluIG9wZW53YXRlci1zcGlrZS8uICovXHJcbmV4cG9ydCBjb25zdCBERUZBVUxUX09QRU5XQVRFUiA9IHtcclxuICBlbmFibGVkOiB0cnVlLCAgICAgICAgICAgICAgLy8gbGFrZS1jbGljayBkaXNwYXRjaCArIGltcG91bmRtZW50IGNvbnRpbnVhdGlvblxyXG4gIG1pbkxha2VTcUttOiAxLjAsICAgICAgICAgICAvLyBQSVAgaGl0cyBzbWFsbGVyIHRoYW4gdGhpcyBzdGF5IG9uIHRoZSByaXZlciBwYXRoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIChndWFyZHMgcmVtb3ZlZC1kYW0gcmVsaWMgcG9seWdvbnMsIGZhcm0gcG9uZHMpXHJcbiAgcml2ZXJPdmVycmlkZU06IDQwMCwgICAgICAgIC8vIG5vbi1pbXBvdW5kZWQgcmVhY2ggdGhpcyBjbG9zZSDihpIgcml2ZXIgbW9kZSB3aW5zXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIChkYW0gdGFpbHJhY2VzIHNpdCBpbnNpZGUgcmVzZXJ2b2lyIHBvbHlnb25zKVxyXG4gIHJpdmVyQXJlYURpc3BhdGNoU3FLbTogMTAsICAvLyB2MS4xMDogRlRZUEUgNDYwIHJpdmVyLUFyZWEgcG9seWdvbnMgdGhpcyBiaWcgYXJlXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIGVzdHVhcmllcyBpbiBwcmFjdGljZSAoRHVsdXRoJ3MgU3QuIExvdWlzIEJheSBpcyBhXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIDMwIGttwrIgdW5uYW1lZCA0NjAgd2l0aCBubyBXYXRlcmJvZHkgcG9seWdvbiBhdFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBhbGwpIOKAlCBkaXNwYXRjaC9jb250aW51ZSBvcGVuIHdhdGVyIHRoZXJlOyAwID0gb2ZmXHJcbiAgblBhcnRpY2xlczogMTAwMCxcclxuICBkdXJhdGlvbkhyOiAyNCwgICAgICAgICAgICAgLy8gc2ltIGxlbmd0aCBmcm9tIHdhdGVyIGVudHJ5IChjb250aW51YXRpb25zIHRvbylcclxuICB0aW1lc3RlcFM6IDkwMCxcclxuICB3aW5kYWdlTWluOiAwLjAxLCAgICAgICAgICAgLy8gR05PTUUgMeKAkzQlIG9mIFUxMCwgdW5pZm9ybSBwZXIgcGFydGljbGVcclxuICB3aW5kYWdlTWF4OiAwLjA0LFxyXG4gIHdpbmRhZ2VQZXJzaXN0UzogOTAwLFxyXG4gIGRpZmZ1c2lvbk0yczogMS4wLCAgICAgICAgICAvLyBsYWtlcy9wcm90ZWN0ZWQgd2F0ZXIgKEdOT01FIFwibG93XCIpOyBjb2FzdGFsID0gMTBcclxuICByZWZsb2F0SGFsZkxpZmVIcjogMS4wLFxyXG4gIGNvbnRpbnVlQXRJbXBvdW5kbWVudDogdHJ1ZSxcclxuICBzaG9yZUdhcFNlZ3M6IDMsICAgICAgICAgICAgLy8gYmVhY2hlZC1jbHVzdGVyIG1lcmdlIHRvbGVyYW5jZSAoc2hvcmVsaW5lIHNlZ21lbnRzKVxyXG4gIG1heFNob3JlSW1wYWN0czogMTAsXHJcbiAgc2VlZDogMTIzNDUsICAgICAgICAgICAgICAgIC8vIGRldGVybWluaXN0aWMgcmVwbGF5czsgcnVuUmVjb3JkIGNhcnJpZXMgaXRcclxuICAvLyBjb2FzdGFsIChUaWVyIDMpOiBlc3R1YXJ5L3NvdW5kIGNsaWNrcyBibGVuZCBDTy1PUFMgdGlkYWwtY3VycmVudFxyXG4gIC8vIHByZWRpY3Rpb25zIGZyb20gdGhlIG5lYXJlc3Qgc3RhdGlvbnMgaW50byB0aGUgYWR2ZWN0aW9uXHJcbiAgY29hc3RhbEN1cnJlbnRzOiB0cnVlLFxyXG4gIGN1cnJlbnRTdGF0aW9uc01heDogMyxcclxuICBjdXJyZW50U3RhdGlvbk1heEttOiAxNSxcclxuICBjb2FzdGFsRGlmZnVzaW9uTTJzOiAxMCwgICAgLy8gR05PTUUgY29hc3RhbCBkZWZhdWx0IChsYWtlcyBzdGF5IGF0IDEpXHJcbiAgLy8gdjEuMTEgZG9tYWluOiBOSEQgc3BsaXRzIHdhdGVyIGludG8gYWJ1dHRpbmcgcG9seWdvbnMsIGFuZCBvbmUgcG9seWdvbidzXHJcbiAgLy8gZWRnZSBpcyBub3QgYSBzaG9yZWxpbmUuIFRoZSBkb21haW4gaXMgZXZlcnkgd2F0ZXIgcG9seWdvbiBuZWFyIHRoZSBydW47XHJcbiAgLy8gc2VnbWVudHMgd2l0aCBkb21haW4gd2F0ZXIgb24gdGhlIGZhciBzaWRlIGFyZSBzZWFtcywgbm90IGxhbmQuXHJcbiAgZG9tYWluU2VhcmNoS206IDQwLCAgICAgICAgIC8vIGVudmVsb3BlIHJhZGl1cyBmb3IgbmVpZ2hib3VyaW5nIHBvbHlnb25zXHJcbiAgZG9tYWluTWF4UG9seXM6IDEyLCAgICAgICAgIC8vIGNhcCAoYmlnZ2VzdCBmaXJzdDsgdGhlIGNsaWNrJ3Mgb3duIGlzIGtlcHQpXHJcbiAgZG9tYWluTWluU3FLbTogMS4wLCAgICAgICAgIC8vIGlnbm9yZSBwb25kcyB0aGlzIHNtYWxsIHVubGVzcyB0aGV5IGFyZSBtYXJpbmVcclxuICBzZWFtUHJvYmVNOiAxNTAsICAgICAgICAgICAgLy8gcHJvYmUgb2Zmc2V0IGZvciB0aGUgd2F0ZXItb24tdGhlLWZhci1zaWRlIHRlc3RcclxuICBzZWFtQ29pbmNpZGVuY2VNOiA4MCwgICAgICAgLy8gLi4uYW5kIHRoZSBuZWlnaGJvdXIncyBlZGdlIG11c3QgYmUgdGhpcyBjbG9zZVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyAob3Igb3ZlcmxhcCksIHNvIGEgbmFycm93IHNwaXQgaXMgbm90IGp1bXBlZFxyXG4gIC8vIHYxLjExIG9wZW4gYm91bmRhcmllczogZWRnZXMgd2hlcmUgdGhlIERBVEEgZW5kcywgbm90IHRoZSB3YXRlciDigJQgdGhlXHJcbiAgLy8gVVMvQ2FuYWRhIGxpbmUgdGhyb3VnaCB0aGUgU3RyYWl0IG9mIEp1YW4gZGUgRnVjYSBhbmQgdGhlIEdyZWF0IExha2VzLlxyXG4gIC8vIFBhcnRpY2xlcyBjcm9zc2luZyBvbmUgbGVhdmUgdGhlIG1vZGVsZWQgZG9tYWluIGluc3RlYWQgb2YgYmVhY2hpbmcuXHJcbiAgb3BlbkJvdW5kYXJpZXM6IFtdLCAgICAgICAgIC8vIGF1dGhvcmVkIHBvbHlsaW5lIGRvY3Mgb3IgVVJMcyAoc2VlIG1hcmluZS8pXHJcbiAgb3BlbkJvdW5kYXJ5VG9sTTogMzAwLCAgICAgIC8vIHNlZ21lbnQgd2l0aGluIHRoaXMgb2YgYW4gYXV0aG9yZWQgbGluZSA9IG9wZW5cclxuICBvcGVuQm91bmRhcnlNaW5TZWdNOiAyMDAwLCAgLy8gLi4ub3IgbG9uZ2VyIHRoYW4gdGhpcy4gTkhEIGNvYXN0IGF0IH4zMCBtXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8vIHNpbXBsaWZpY2F0aW9uIG5ldmVyIGV4Y2VlZHMgfjEuMyBrbS9zZWdtZW50O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBtYXJpbmUgZGF0YSBlZGdlcyBydW4gMy0yOSBrbS4gMCA9IG9mZi5cclxufTtcclxuXHJcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gaGVscGVyc1xyXG5cclxuY29uc3QgUl9FQVJUSCA9IDYzNzEwMDguODtcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBoYXZlcnNpbmVNKGxhdDEsIGxvbjEsIGxhdDIsIGxvbjIpIHtcclxuICBjb25zdCBwMSA9IChsYXQxICogTWF0aC5QSSkgLyAxODA7XHJcbiAgY29uc3QgcDIgPSAobGF0MiAqIE1hdGguUEkpIC8gMTgwO1xyXG4gIGNvbnN0IGRwID0gcDIgLSBwMTtcclxuICBjb25zdCBkbCA9ICgobG9uMiAtIGxvbjEpICogTWF0aC5QSSkgLyAxODA7XHJcbiAgY29uc3QgYSA9IE1hdGguc2luKGRwIC8gMikgKiogMiArIE1hdGguY29zKHAxKSAqIE1hdGguY29zKHAyKSAqIE1hdGguc2luKGRsIC8gMikgKiogMjtcclxuICByZXR1cm4gMiAqIFJfRUFSVEggKiBNYXRoLmFzaW4oTWF0aC5zcXJ0KGEpKTtcclxufVxyXG5cclxuLyoqIFBheXRvbidzIHdpZHRoL2RlcHRoIGZvcm11bGFzIChmYWxsYmFjayB3aGVuIG5vIEdMT1cgZGF0YSkuIFZlcmJhdGltLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gZXN0aW1hdGVHZW9tZXRyeVBheXRvbihkcmFpbmFnZUFyZWFTcU1pKSB7XHJcbiAgbGV0IHdpZHRoLCBkZXB0aDtcclxuICBpZiAoZHJhaW5hZ2VBcmVhU3FNaSA8IDEwMCkge1xyXG4gICAgd2lkdGggPSAxMC4wICogTWF0aC5wb3coZHJhaW5hZ2VBcmVhU3FNaSAvIDUwLCAwLjUpO1xyXG4gICAgZGVwdGggPSAwLjUgKiBNYXRoLnBvdyhkcmFpbmFnZUFyZWFTcU1pIC8gNTAsIDAuMyk7XHJcbiAgfSBlbHNlIGlmIChkcmFpbmFnZUFyZWFTcU1pIDwgMTAwMCkge1xyXG4gICAgd2lkdGggPSA1MC4wICogTWF0aC5wb3coZHJhaW5hZ2VBcmVhU3FNaSAvIDUwMCwgMC41KTtcclxuICAgIGRlcHRoID0gMS41ICogTWF0aC5wb3coZHJhaW5hZ2VBcmVhU3FNaSAvIDUwMCwgMC4zKTtcclxuICB9IGVsc2Uge1xyXG4gICAgd2lkdGggPSAxNTAuMCAqIE1hdGgucG93KGRyYWluYWdlQXJlYVNxTWkgLyA1MDAwLCAwLjQpO1xyXG4gICAgZGVwdGggPSAzLjAgKiBNYXRoLnBvdyhkcmFpbmFnZUFyZWFTcU1pIC8gNTAwMCwgMC4zKTtcclxuICB9XHJcbiAgcmV0dXJuIFt3aWR0aCwgZGVwdGhdO1xyXG59XHJcblxyXG4vKipcclxuICogTWFubmluZydzIGRlcHRoIHZpYSBiaXNlY3Rpb24gKFB5dGhvbiB1c2VkIHNjaXB5IGJyZW50cSBvbiBbMC4xLCAyMF0pLlxyXG4gKiBUaGUgcmVzaWR1YWwgaXMgbW9ub3RvbmljYWxseSBpbmNyZWFzaW5nIGluIGRlcHRoLCBzbyBiaXNlY3Rpb24gY29udmVyZ2VzIHRvXHJcbiAqIHRoZSBzYW1lIHJvb3QuIFJlcGxpY2F0ZXMgYnJlbnRxJ3MgZmFpbHVyZSBtb2RlOiBubyBzaWduIGNoYW5nZSBhY3Jvc3MgdGhlXHJcbiAqIGJyYWNrZXQgLT4gbnVsbCAoY2FsbGVyIGZhbGxzIGJhY2sgdG8gZm9ybXVsYSBkZXB0aCkuXHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlRGVwdGhNYW5uaW5nKFFtM3MsIHdpZHRoTSwgc2xvcGUsIG4gPSAwLjA0NSkge1xyXG4gIGlmIChRbTNzIDw9IDAgfHwgd2lkdGhNIDw9IDAgfHwgc2xvcGUgPD0gMC4wMDAwMSkgcmV0dXJuIG51bGw7XHJcbiAgY29uc3QgcmVzaWR1YWwgPSAoZGVwdGgpID0+IHtcclxuICAgIGlmIChkZXB0aCA8PSAwLjAxKSByZXR1cm4gLVFtM3M7XHJcbiAgICBjb25zdCBBID0gd2lkdGhNICogZGVwdGg7XHJcbiAgICBjb25zdCBQID0gd2lkdGhNICsgMiAqIGRlcHRoO1xyXG4gICAgY29uc3QgUiA9IEEgLyBQO1xyXG4gICAgcmV0dXJuICgxIC8gbikgKiBBICogTWF0aC5wb3coUiwgMiAvIDMpICogTWF0aC5zcXJ0KHNsb3BlKSAtIFFtM3M7XHJcbiAgfTtcclxuICBsZXQgbG8gPSAwLjEsIGhpID0gMjAuMDtcclxuICBsZXQgZmxvID0gcmVzaWR1YWwobG8pLCBmaGkgPSByZXNpZHVhbChoaSk7XHJcbiAgaWYgKGZsbyA9PT0gMCkgcmV0dXJuIGxvO1xyXG4gIGlmIChmaGkgPT09IDApIHJldHVybiBoaTtcclxuICBpZiAoZmxvICogZmhpID4gMCkgcmV0dXJuIG51bGw7IC8vIGJyZW50cSByYWlzZXMgLT4gUHl0aG9uIHJldHVybnMgTm9uZVxyXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMTAwOyBpKyspIHtcclxuICAgIGNvbnN0IG1pZCA9IDAuNSAqIChsbyArIGhpKTtcclxuICAgIGNvbnN0IGZtID0gcmVzaWR1YWwobWlkKTtcclxuICAgIGlmIChmbSA9PT0gMCB8fCAoaGkgLSBsbykgLyAyIDwgMWUtMTApIHJldHVybiBtaWQ7XHJcbiAgICBpZiAoZmxvICogZm0gPCAwKSB7IGhpID0gbWlkOyBmaGkgPSBmbTsgfSBlbHNlIHsgbG8gPSBtaWQ7IGZsbyA9IGZtOyB9XHJcbiAgfVxyXG4gIHJldHVybiAwLjUgKiAobG8gKyBoaSk7XHJcbn1cclxuXHJcbmNvbnN0IHNsZWVwID0gKG1zKSA9PiBuZXcgUHJvbWlzZSgocikgPT4gc2V0VGltZW91dChyLCBtcykpO1xyXG5cclxuLyoqIHYxLjEyLjI6IG9wdGlvbmFsIFVJIGhvb2sg4oCUIGNvbmZpZy5vblByb2dyZXNzKG1lc3NhZ2UpIGZpcmVzIGF0IGVhY2ggbmV0d29yayBwaGFzZVxyXG4gKiAgc28gYSB3aWRnZXQgY2FuIHNheSB3aGF0IGl0IGlzIHdhaXRpbmcgb24gaW5zdGVhZCBvZiBzcGlubmluZyBzaWxlbnRseS4gTmV2ZXIgdGhyb3dzLFxyXG4gKiAgbmV2ZXIgYWZmZWN0cyByZXN1bHRzLiAqL1xyXG5mdW5jdGlvbiBwcm9ncmVzc0ZuKGNmZykge1xyXG4gIGNvbnN0IGYgPSBjZmcgJiYgY2ZnLm9uUHJvZ3Jlc3M7XHJcbiAgaWYgKHR5cGVvZiBmICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiAoKSA9PiB7fTtcclxuICByZXR1cm4gKG1zZykgPT4geyB0cnkgeyBmKG1zZyk7IH0gY2F0Y2ggeyAvKiBhIFVJIGhvb2sgbXVzdCBuZXZlciBicmVhayBhIHRyYWNlICovIH0gfTtcclxufVxyXG5cclxuLyoqIEdFVC9QT1NUIHdpdGggcmV0cnkg4oCUIE5MREkvZ2Vvc2VydmVyIGludGVybWl0dGVudGx5IHJldHVybiBlbXB0eSAyMDAgYm9kaWVzLiAqL1xyXG5hc3luYyBmdW5jdGlvbiBnZXRKc29uKHVybCwgeyBwYXJhbXMgPSBudWxsLCBkYXRhID0gbnVsbCwgdHJpZXMgPSAzLCB0aW1lb3V0TXMgPSA5MDAwMCB9ID0ge30pIHtcclxuICBsZXQgbGFzdCA9IG51bGw7XHJcbiAgZm9yIChsZXQgYXR0ZW1wdCA9IDA7IGF0dGVtcHQgPCB0cmllczsgYXR0ZW1wdCsrKSB7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBjdHJsID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xyXG4gICAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4gY3RybC5hYm9ydCgpLCB0aW1lb3V0TXMpO1xyXG4gICAgICBsZXQgcmVzcDtcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBpZiAoZGF0YSAhPT0gbnVsbCkge1xyXG4gICAgICAgICAgcmVzcCA9IGF3YWl0IGZldGNoKHVybCwge1xyXG4gICAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxyXG4gICAgICAgICAgICBoZWFkZXJzOiB7IFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkXCIgfSxcclxuICAgICAgICAgICAgYm9keTogbmV3IFVSTFNlYXJjaFBhcmFtcyhkYXRhKS50b1N0cmluZygpLFxyXG4gICAgICAgICAgICBzaWduYWw6IGN0cmwuc2lnbmFsLFxyXG4gICAgICAgICAgfSk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIGNvbnN0IHFzID0gcGFyYW1zID8gXCI/XCIgKyBuZXcgVVJMU2VhcmNoUGFyYW1zKHBhcmFtcykudG9TdHJpbmcoKSA6IFwiXCI7XHJcbiAgICAgICAgICByZXNwID0gYXdhaXQgZmV0Y2godXJsICsgcXMsIHsgc2lnbmFsOiBjdHJsLnNpZ25hbCB9KTtcclxuICAgICAgICB9XHJcbiAgICAgIH0gZmluYWxseSB7XHJcbiAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcclxuICAgICAgfVxyXG4gICAgICBpZiAoIXJlc3Aub2spIHRocm93IG5ldyBFcnJvcihgSFRUUCAke3Jlc3Auc3RhdHVzfWApO1xyXG4gICAgICByZXR1cm4gYXdhaXQgcmVzcC5qc29uKCk7IC8vIGVtcHR5IGJvZHkgLT4gU3ludGF4RXJyb3IgLT4gcmV0cnlcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgbGFzdCA9IGU7XHJcbiAgICAgIGF3YWl0IHNsZWVwKDE1MDAgKiAoYXR0ZW1wdCArIDEpKTtcclxuICAgIH1cclxuICB9XHJcbiAgdGhyb3cgbmV3IEVycm9yKGAke3VybH0gZmFpbGVkIGFmdGVyICR7dHJpZXN9IHRyaWVzOiAke2xhc3R9YCk7XHJcbn1cclxuXHJcbmFzeW5jIGZ1bmN0aW9uIGdldFRleHQodXJsLCBwYXJhbXMsIHRpbWVvdXRNcyA9IDMwMDAwKSB7XHJcbiAgY29uc3QgY3RybCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcclxuICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4gY3RybC5hYm9ydCgpLCB0aW1lb3V0TXMpO1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCByZXNwID0gYXdhaXQgZmV0Y2godXJsICsgXCI/XCIgKyBuZXcgVVJMU2VhcmNoUGFyYW1zKHBhcmFtcykudG9TdHJpbmcoKSwgeyBzaWduYWw6IGN0cmwuc2lnbmFsIH0pO1xyXG4gICAgcmV0dXJuIGF3YWl0IHJlc3AudGV4dCgpO1xyXG4gIH0gZmluYWxseSB7XHJcbiAgICBjbGVhclRpbWVvdXQodGltZXIpO1xyXG4gIH1cclxufVxyXG5cclxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSBkYXRhIGZldGNoXHJcblxyXG4vKipcclxuICogUmFuayBzbmFwIGNhbmRpZGF0ZXMgKHYxLjEyLCBwdXJlIC0tIHVuaXQtdGVzdGVkKS4gV2l0aGluIGBwcmVmZXJNYCBvZiB0aGUgY2xpY2sgcHJlZmVyIGFcclxuICogbWFpbi1wYXRoIHJlYWNoIChkaXZlcmdlbmNlICE9IDIpLCB0aGVuIHRoZSBoaWdoZXN0IHN0cmVhbSBvcmRlciwgdGhlbiB0aGUgbmVhcmVzdDsgYmV5b25kXHJcbiAqIGBwcmVmZXJNYCB0aGUgbmVhcmVzdCB3aW5zIGFzIGJlZm9yZS4gQSBiaWcgcml2ZXIncyBwYXJhbGxlbCBzaWRlIGNoYW5uZWwgY2FycmllcyB0aGUgZnVsbFxyXG4gKiBtYWluLXN0ZW0gREEgYnV0IH4xJSBvZiB0aGUgRVJPTSBmbG93IChXYWJhc2ggYXQgR3JheXZpbGxlOiBvcmRlciA0LCBxZV9tYSAzMDkgdnMgMzEsNTM4KSxcclxuICogd2hpY2ggaW5mbGF0ZWQgSm9ic29uIHZlbG9jaXRpZXMgNXggZm9yIHRoZSBmaXJzdCAxMSBrbSB3aGVuIGEgbWlkLWNoYW5uZWwgY2xpY2sgc25hcHBlZCB0b1xyXG4gKiBpdC4gYGJ5cGFzc2VkYCA9IHJlcm91dGUgZHJvcCBjb21pZHMgKGEgZHJ5IGNoYW5uZWwgaXMgbmV2ZXIgYSBzcGlsbCBzdGFydCk7IGByZXN0b3JlZGAgPVxyXG4gKiByZXJvdXRlIGFkZCBjb21pZHMsIHRyZWF0ZWQgYXMgbWFpbiBwYXRoIGV2ZW4gdGhvdWdoIE5IRFBsdXMgZmxhZ3MgdGhlbSBkaXZlcmdlbmNlPTIuXHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gcmFua1NuYXBDYW5kaWRhdGVzKGNhbmRzLCBwcmVmZXJNLCBieXBhc3NlZCA9IG5ldyBTZXQoKSwgcmVzdG9yZWQgPSBuZXcgU2V0KCkpIHtcclxuICBjb25zdCBsaXZlID0gY2FuZHMuZmlsdGVyKChjKSA9PiAhYnlwYXNzZWQuaGFzKE51bWJlcihjLmNvbWlkKSkpO1xyXG4gIGlmICghbGl2ZS5sZW5ndGgpIHJldHVybiBudWxsO1xyXG4gIGxpdmUuc29ydCgoYSwgYikgPT4gYS5kIC0gYi5kKTtcclxuICBjb25zdCBuZWFyZXN0ID0gbGl2ZVswXTtcclxuICBjb25zdCBuZWFyID0gbGl2ZS5maWx0ZXIoKGMpID0+IGMuZCA8PSAocHJlZmVyTSB8fCAwKSk7XHJcbiAgaWYgKG5lYXIubGVuZ3RoIDwgMikgcmV0dXJuIHsgcGljazogbmVhcmVzdCwgYWx0OiBudWxsIH07XHJcbiAgY29uc3QgbWlub3IgPSAoYykgPT4gKE51bWJlcihjLmRpdmVyZ2VuY2UpID09PSAyICYmICFyZXN0b3JlZC5oYXMoTnVtYmVyKGMuY29taWQpKSA/IDEgOiAwKTtcclxuICBuZWFyLnNvcnQoKGEsIGIpID0+IChtaW5vcihhKSAtIG1pbm9yKGIpKVxyXG4gICAgfHwgKChiLnN0cmVhbW9yZGUgPz8gMCkgLSAoYS5zdHJlYW1vcmRlID8/IDApKVxyXG4gICAgfHwgKGEuZCAtIGIuZCkpO1xyXG4gIHJldHVybiB7IHBpY2s6IG5lYXJbMF0sIGFsdDogbmVhclswXS5jb21pZCAhPT0gbmVhcmVzdC5jb21pZCA/IG5lYXJlc3QgOiBudWxsIH07XHJcbn1cclxuXHJcbi8qKiBTbmFwIHRvIGEgcmVhY2ggd2l0aCBzdHJlYW1vcmRlID49IG1pbk9yZGVyIChnZW9zZXJ2ZXIgYmJveCBzZWFyY2gpOyB2MS4xMiBtZWFzdXJlc1xyXG4gKiAgcG9pbnQtdG8tc2VnbWVudCBkaXN0YW5jZSBhbmQgcHJlZmVycyB0aGUgbWFpbiBjaGFubmVsIChzZWUgcmFua1NuYXBDYW5kaWRhdGVzKS4gKi9cclxuYXN5bmMgZnVuY3Rpb24gc25hcENvbWlkKGxhdCwgbG9uLCBtaW5PcmRlciwgb3B0cyA9IHt9KSB7XHJcbiAgY29uc3QgYm94ID0gMC4yO1xyXG4gIC8vIE5PVEU6IEVQU0c6NDI2OSB1bmRlciBXRlMgMi4wIHVzZXMgbGF0LGxvbiBheGlzIG9yZGVyIGluIENRTCBCQk9YXHJcbiAgY29uc3QgaiA9IGF3YWl0IGdldEpzb24oR0VPU0VSVkVSLCB7XHJcbiAgICBkYXRhOiB7XHJcbiAgICAgIHNlcnZpY2U6IFwiV0ZTXCIsIHZlcnNpb246IFwiMi4wLjBcIiwgcmVxdWVzdDogXCJHZXRGZWF0dXJlXCIsXHJcbiAgICAgIHR5cGVOYW1lOiBcIndtYWRhdGE6bmhkZmxvd2xpbmVfbmV0d29ya1wiLCBvdXRwdXRGb3JtYXQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxyXG4gICAgICBjcWxfZmlsdGVyOlxyXG4gICAgICAgIGBzdHJlYW1vcmRlID49ICR7bWluT3JkZXJ9IEFORCBCQk9YKHRoZV9nZW9tLGAgK1xyXG4gICAgICAgIGAke2xhdCAtIGJveH0sJHtsb24gLSBib3h9LCR7bGF0ICsgYm94fSwke2xvbiArIGJveH0pYCxcclxuICAgICAgY291bnQ6IFwiNTAwXCIsXHJcbiAgICB9LFxyXG4gIH0pO1xyXG4gIGNvbnN0IGNhbmRzID0gW107XHJcbiAgZm9yIChjb25zdCBmIG9mIGouZmVhdHVyZXMgfHwgW10pIHtcclxuICAgIGNvbnN0IGcgPSBmLmdlb21ldHJ5O1xyXG4gICAgaWYgKCFnKSBjb250aW51ZTtcclxuICAgIGNvbnN0IHBhdGhzID0gZy50eXBlID09PSBcIkxpbmVTdHJpbmdcIiA/IFtnLmNvb3JkaW5hdGVzXSA6IGcuY29vcmRpbmF0ZXM7XHJcbiAgICBsZXQgbmVhcjtcclxuICAgIGlmIChvcHRzLm1ldHJpYyA9PT0gXCJ2ZXJ0ZXhcIikge1xyXG4gICAgICAvLyB2MS4wIG1ldHJpYywga2VwdCBmb3IgdGhlIHBhcml0eSBmaXh0dXJlcyAodGhlIFB5dGhvbiBvcmFjbGUgc2FtcGxlcyB2ZXJ0aWNlcyk6XHJcbiAgICAgIC8vIG9uIGEgbG9uZyBzdHJhaWdodCBNUiByZWFjaCB0aGlzIGNhbiBtaXNzIHRoZSB0cnVseSBuZWFyZXN0IHJlYWNoIGJ5IGtpbG9tZXRyZXMuXHJcbiAgICAgIGxldCBkID0gSW5maW5pdHk7XHJcbiAgICAgIGZvciAoY29uc3QgcGF0aCBvZiBwYXRocykgZm9yIChsZXQgaSA9IDA7IGkgPCBwYXRoLmxlbmd0aDsgaSArPSAzKSBkID0gTWF0aC5taW4oZCwgaGF2ZXJzaW5lTShsYXQsIGxvbiwgcGF0aFtpXVsxXSwgcGF0aFtpXVswXSkpO1xyXG4gICAgICBuZWFyID0gTnVtYmVyLmlzRmluaXRlKGQpID8geyBkaXN0X206IGQgfSA6IG51bGw7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICBuZWFyID0gbmVhcmVzdE9uUmluZ3MocGF0aHMsIGxhdCwgbG9uKTsgLy8gcG9pbnQtdG8tc2VnbWVudCwgbm90IGV2ZXJ5LTNyZC12ZXJ0ZXhcclxuICAgIH1cclxuICAgIGlmICghbmVhcikgY29udGludWU7XHJcbiAgICBjb25zdCBwID0gZi5wcm9wZXJ0aWVzO1xyXG4gICAgY2FuZHMucHVzaCh7IGNvbWlkOiBOdW1iZXIocC5jb21pZCksIGduaXNfbmFtZTogcC5nbmlzX25hbWUgPz8gbnVsbCxcclxuICAgICAgICAgICAgICAgICBzdHJlYW1vcmRlOiBwLnN0cmVhbW9yZGUgPz8gbnVsbCwgZGl2ZXJnZW5jZTogcC5kaXZlcmdlbmNlID8/IDAsIGQ6IG5lYXIuZGlzdF9tIH0pO1xyXG4gIH1cclxuICBjb25zdCByYW5rZWQgPSByYW5rU25hcENhbmRpZGF0ZXMoY2FuZHMsIG9wdHMucHJlZmVyTSA/PyAwLCBvcHRzLmJ5cGFzc2VkLCBvcHRzLnJlc3RvcmVkKTtcclxuICBpZiAocmFua2VkKSB7XHJcbiAgICBjb25zdCB7IHBpY2ssIGFsdCB9ID0gcmFua2VkO1xyXG4gICAgY29uc3QgYWx0SW5mbyA9IGFsdCA/IHsgY29taWQ6IGFsdC5jb21pZCwgc3RyZWFtb3JkZTogYWx0LnN0cmVhbW9yZGUsIGRpdmVyZ2VuY2U6IGFsdC5kaXZlcmdlbmNlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzdF9tOiBNYXRoLnJvdW5kKGFsdC5kKSB9IDogbnVsbDtcclxuICAgIGlmIChhbHQgJiYgb3B0cy5sb2cpIHtcclxuICAgICAgb3B0cy5sb2coYCAgc25hcDogcHJlZmVycmVkIGNvbWlkICR7cGljay5jb21pZH0gKG9yZGVyICR7cGljay5zdHJlYW1vcmRlfSwgZGl2ICR7cGljay5kaXZlcmdlbmNlfSwgYFxyXG4gICAgICAgICsgYCR7TWF0aC5yb3VuZChwaWNrLmQpfSBtKSBvdmVyIG5lYXJlc3QgJHthbHQuY29taWR9IChvcmRlciAke2FsdC5zdHJlYW1vcmRlfSwgZGl2ICR7YWx0LmRpdmVyZ2VuY2V9LCBgXHJcbiAgICAgICAgKyBgJHtNYXRoLnJvdW5kKGFsdC5kKX0gbSlgKTtcclxuICAgIH1cclxuICAgIHJldHVybiBbcGljay5jb21pZCwgcGljay5nbmlzX25hbWUsIHBpY2suZCwgYWx0SW5mb107XHJcbiAgfVxyXG4gIHJldHVybiBbYXdhaXQgbmxkaVBvc2l0aW9uQ29taWQobGF0LCBsb24pLCBudWxsLCBudWxsLCBudWxsXTtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gbmxkaVBvc2l0aW9uQ29taWQobGF0LCBsb24pIHtcclxuICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihgJHtOTERJX0JBU0V9L2xpbmtlZC1kYXRhL2NvbWlkL3Bvc2l0aW9uYCwge1xyXG4gICAgcGFyYW1zOiB7IGNvb3JkczogYFBPSU5UKCR7bG9ufSAke2xhdH0pYCB9LCB0aW1lb3V0TXM6IDMwMDAwLFxyXG4gIH0pO1xyXG4gIHJldHVybiBOdW1iZXIoai5mZWF0dXJlc1swXS5wcm9wZXJ0aWVzLmlkZW50aWZpZXIpO1xyXG59XHJcblxyXG5hc3luYyBmdW5jdGlvbiBubGRpRG1GbG93bGluZXMoY29taWQsIGRpc3RhbmNlS20pIHtcclxuICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihgJHtOTERJX0JBU0V9L2xpbmtlZC1kYXRhL2NvbWlkLyR7Y29taWR9L25hdmlnYXRpb24vRE0vZmxvd2xpbmVzYCwge1xyXG4gICAgcGFyYW1zOiB7IGRpc3RhbmNlOiBTdHJpbmcoTWF0aC50cnVuYyhkaXN0YW5jZUttKSkgfSxcclxuICB9KTtcclxuICBjb25zdCBnZW9tcyA9IG5ldyBNYXAoKTsgLy8gY29taWQgLT4gW3BhdGhzXSAoW1tsb24sbGF0XSwuLi5dKVxyXG4gIGZvciAoY29uc3QgZiBvZiBqLmZlYXR1cmVzIHx8IFtdKSB7XHJcbiAgICBjb25zdCBjaWQgPSBOdW1iZXIoZi5wcm9wZXJ0aWVzLm5oZHBsdXNfY29taWQpO1xyXG4gICAgY29uc3QgZyA9IGYuZ2VvbWV0cnk7XHJcbiAgICBpZiAoZy50eXBlID09PSBcIkxpbmVTdHJpbmdcIikgZ2VvbXMuc2V0KGNpZCwgW2cuY29vcmRpbmF0ZXNdKTtcclxuICAgIGVsc2UgaWYgKGcudHlwZSA9PT0gXCJNdWx0aUxpbmVTdHJpbmdcIikgZ2VvbXMuc2V0KGNpZCwgZy5jb29yZGluYXRlcyk7XHJcbiAgfVxyXG4gIHJldHVybiBnZW9tcztcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gbmxkaUdhdWdlcyhjb21pZCwgZGlzdGFuY2VLbSwgbW9kZSwgeyB0aW1lb3V0TXMgPSA5MDAwMCwgdHJpZXMgPSAzIH0gPSB7fSkge1xyXG4gIGNvbnN0IGogPSBhd2FpdCBnZXRKc29uKGAke05MRElfQkFTRX0vbGlua2VkLWRhdGEvY29taWQvJHtjb21pZH0vbmF2aWdhdGlvbi8ke21vZGV9L253aXNzaXRlYCwge1xyXG4gICAgcGFyYW1zOiB7IGRpc3RhbmNlOiBTdHJpbmcoTWF0aC50cnVuYyhkaXN0YW5jZUttKSkgfSwgdGltZW91dE1zLCB0cmllcyxcclxuICB9KTtcclxuICBjb25zdCBvdXQgPSBbXTtcclxuICBmb3IgKGNvbnN0IGYgb2Ygai5mZWF0dXJlcyB8fCBbXSkge1xyXG4gICAgY29uc3Qgc2lkID0gKGYucHJvcGVydGllcy5pZGVudGlmaWVyIHx8IFwiXCIpLnJlcGxhY2UoXCJVU0dTLVwiLCBcIlwiKTtcclxuICAgIGlmIChzaWQubGVuZ3RoID4gMTUpIGNvbnRpbnVlOyAvLyBjb29yZGluYXRlLXN0eWxlIElEcyAobm90ZWJvb2sgcnVsZSlcclxuICAgIG91dC5wdXNoKHtcclxuICAgICAgc3RhdGlvbl9pZDogc2lkLFxyXG4gICAgICBuYW1lOiBmLnByb3BlcnRpZXMubmFtZSB8fCBcIlVua25vd25cIixcclxuICAgICAgbGF0OiBmLmdlb21ldHJ5LmNvb3JkaW5hdGVzWzFdLFxyXG4gICAgICBsb246IGYuZ2VvbWV0cnkuY29vcmRpbmF0ZXNbMF0sXHJcbiAgICB9KTtcclxuICB9XHJcbiAgcmV0dXJuIG91dDtcclxufVxyXG5cclxuLyoqXHJcbiAqIE1lcmdlIHRoZSBuZWFyZXN0IHVwc3RyZWFtIG1haW4tc3RlbSBnYXVnZSBpbnRvIHRoZSBsb2NhdGVkLWdhdWdlIGxpc3QgYXMgYVxyXG4gKiB2aXJ0dWFsIGdhdWdlIGF0IHRoZSBzcGlsbCBwb2ludCAodHJhY2VfZGlzdCAwKS4gV2l0aG91dCB0aGlzLCBjbGlja2luZyBqdXN0XHJcbiAqIERPV05TVFJFQU0gb2YgYSBnYXVnZSBkcm9wcyBpdCBmcm9tIHRoZSBETSBuYXZpZ2F0aW9uIGFuZCB0aGUgbmV4dCBnYXVnZSdzIFFcclxuICogaXMgYmFjay1jbGFtcGVkIG9udG8gdGhlIGZpcnN0IHJlYWNoIOKAlCB3aWxkbHkgd3Jvbmcgd2hlbiB0aGF0IGdhdWdlIHNpdHNcclxuICogYmVsb3cgYSBtYWpvciBjb25mbHVlbmNlIChHYWxsYXRpbiBiZWxvdyBMb2dhbiAtPiBNaXNzb3VyaSBhdCBUb3N0b24pLlxyXG4gKiBRIGlzIHRyYW5zZmVycmVkIGJ5IGRyYWluYWdlLWFyZWEgcmF0aW8gKHN0YW5kYXJkIFVTR1MgdHJhbnNmZXIpLCB3aGljaCBhbHNvXHJcbiAqIGtlZXBzIHRoZSBhbmNob3IgaG9uZXN0IHdoZW4gdGhlIFVNIHBhdGggY3Jvc3NlcyBhIGNvbmZsdWVuY2U6IHRoZSByYXRpb1xyXG4gKiBzY2FsZXMgYSB0cmlidXRhcnkgZ2F1Z2UgYmFjayB1cCB0byB0aGUgZmxvdyBhdCB0aGUgY2xpY2suXHJcbiAqIE5vLW9wIHdoZW4gYW4gb24tdHJhY2UgZ2F1Z2UgYWxyZWFkeSBzaXRzIHdpdGhpbiBhbmNob3JTa2lwTSBvZiB0aGUgc3RhcnRcclxuICogKGl0IGFscmVhZHkgYW5jaG9ycyB0aGUgYm91bmRhcnkpLCB0aGUgc3RhdGlvbiBpcyBhbHJlYWR5IGxvY2F0ZWQsIG9yIHRoZVxyXG4gKiBEQSB0cmFuc2ZlciBpcyBvdXRzaWRlIGl0cyBjcmVkaWJsZSByYW5nZS5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBtZXJnZVVwc3RyZWFtQW5jaG9yKGdkLCB1cCwgc3BpbGxEYVNxbWksIHsgYW5jaG9yU2tpcE0gPSA1MDAsIGRhUmF0aW9NYXggPSA0IH0gPSB7fSkge1xyXG4gIGlmICghdXAgfHwgISh1cC5kaXNjaGFyZ2UgPj0gMCkgfHwgISh1cC5kcmFpbmFnZV9hcmVhID4gMCkgfHwgIShzcGlsbERhU3FtaSA+IDApKSByZXR1cm4gZmFsc2U7XHJcbiAgaWYgKGdkLnNvbWUoKGcpID0+IGcuc3RhdGlvbl9pZCA9PT0gdXAuc3RhdGlvbl9pZCkpIHJldHVybiBmYWxzZTtcclxuICBpZiAoZ2Quc29tZSgoZykgPT4gZy50cmFjZV9kaXN0IDw9IGFuY2hvclNraXBNKSkgcmV0dXJuIGZhbHNlO1xyXG4gIGNvbnN0IHJhdGlvID0gc3BpbGxEYVNxbWkgLyB1cC5kcmFpbmFnZV9hcmVhO1xyXG4gIGlmIChyYXRpbyA8IDEgLyBkYVJhdGlvTWF4IHx8IHJhdGlvID4gZGFSYXRpb01heCkgcmV0dXJuIGZhbHNlO1xyXG4gIGNvbnN0IFt3LCBkZXBdID0gZXN0aW1hdGVHZW9tZXRyeVBheXRvbihzcGlsbERhU3FtaSk7XHJcbiAgZ2QucHVzaCh7XHJcbiAgICBzdGF0aW9uX2lkOiB1cC5zdGF0aW9uX2lkLCBuYW1lOiB1cC5uYW1lLCBsYXQ6IHVwLmxhdCwgbG9uOiB1cC5sb24sXHJcbiAgICBkaXNjaGFyZ2U6IHVwLmRpc2NoYXJnZSAqIHJhdGlvLCBkcmFpbmFnZV9hcmVhOiBzcGlsbERhU3FtaSxcclxuICAgIHFfc291cmNlOiB1cC5xX3NvdXJjZSB8fCBcIml2XCIsXHJcbiAgICBhcmVhOiB3ICogZGVwLCB0cmFjZV9kaXN0OiAwLjAsXHJcbiAgICB1cHN0cmVhbV9hbmNob3I6IHRydWUsXHJcbiAgICBhbmNob3JfZ2F1Z2VfcV9jZnM6IHVwLmRpc2NoYXJnZSwgYW5jaG9yX2dhdWdlX2RhX3NxbWk6IHVwLmRyYWluYWdlX2FyZWEsXHJcbiAgICBhbmNob3JfdXBzdHJlYW1fbTogdXAudXBzdHJlYW1fbSA/PyBudWxsLFxyXG4gIH0pO1xyXG4gIGdkLnNvcnQoKGEsIGIpID0+IGEudHJhY2VfZGlzdCAtIGIudHJhY2VfZGlzdCk7XHJcbiAgcmV0dXJuIHRydWU7XHJcbn1cclxuXHJcbi8qKiBWQUFzIGZvciBhIGxpc3Qgb2YgQ09NSURzIGZyb20gVVNHUyBnZW9zZXJ2ZXIgKGJhdGNoZWQgUE9TVCkuICovXHJcbmFzeW5jIGZ1bmN0aW9uIHZhYUJhdGNoKGNvbWlkcykge1xyXG4gIGNvbnN0IG91dCA9IG5ldyBNYXAoKTtcclxuICBjb25zdCBDSFVOSyA9IDE1MDtcclxuICBmb3IgKGxldCBpID0gMDsgaSA8IGNvbWlkcy5sZW5ndGg7IGkgKz0gQ0hVTkspIHtcclxuICAgIGNvbnN0IGNodW5rID0gY29taWRzLnNsaWNlKGksIGkgKyBDSFVOSyk7XHJcbiAgICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihHRU9TRVJWRVIsIHtcclxuICAgICAgZGF0YToge1xyXG4gICAgICAgIHNlcnZpY2U6IFwiV0ZTXCIsIHZlcnNpb246IFwiMi4wLjBcIiwgcmVxdWVzdDogXCJHZXRGZWF0dXJlXCIsXHJcbiAgICAgICAgdHlwZU5hbWU6IFwid21hZGF0YTpuaGRmbG93bGluZV9uZXR3b3JrXCIsXHJcbiAgICAgICAgb3V0cHV0Rm9ybWF0OiBcImFwcGxpY2F0aW9uL2pzb25cIixcclxuICAgICAgICBjcWxfZmlsdGVyOiBgY29taWQgSU4gKCR7Y2h1bmsuam9pbihcIixcIil9KWAsXHJcbiAgICAgIH0sXHJcbiAgICB9KTtcclxuICAgIGZvciAoY29uc3QgZiBvZiBqLmZlYXR1cmVzIHx8IFtdKSB7XHJcbiAgICAgIGNvbnN0IHAgPSBmLnByb3BlcnRpZXM7XHJcbiAgICAgIC8vIGdlb21ldHJ5IGtlcHQgKHYxLjEyKSBzbyBhIHJlcm91dGUgY2FuIHNwbGljZSBhIHJlYWNoIHRoYXQgTkxESSBETSBuZXZlciByZXR1cm5lZDtcclxuICAgICAgLy8gc2FtZSBbcGF0aHNdIHNoYXBlIGFzIG5sZGlEbUZsb3dsaW5lcyAoW1tsb24sbGF0XSwuLi5dIHBlciBwYXRoKVxyXG4gICAgICBjb25zdCBnID0gZi5nZW9tZXRyeTtcclxuICAgICAgY29uc3QgZ2VvbSA9ICFnID8gbnVsbFxyXG4gICAgICAgIDogZy50eXBlID09PSBcIkxpbmVTdHJpbmdcIiA/IFtnLmNvb3JkaW5hdGVzXVxyXG4gICAgICAgIDogZy50eXBlID09PSBcIk11bHRpTGluZVN0cmluZ1wiID8gZy5jb29yZGluYXRlcyA6IG51bGw7XHJcbiAgICAgIC8vIEVST00gbW9udGhseSBtb2RlbGVkIGZsb3cgKGdhdWdlLWFkanVzdGVkLCBjZnMpIOKAlCB1bmdhdWdlZCBmYWxsYmFjayArIEpvYnNvbiBRYVxyXG4gICAgICBjb25zdCBxZSA9IHt9O1xyXG4gICAgICBmb3IgKGxldCBtID0gMTsgbSA8PSAxMjsgbSsrKSB7XHJcbiAgICAgICAgY29uc3QgayA9IGBxZV8ke1N0cmluZyhtKS5wYWRTdGFydCgyLCBcIjBcIil9YDtcclxuICAgICAgICBxZVttXSA9IHBba10gPz8gbnVsbDtcclxuICAgICAgfVxyXG4gICAgICBvdXQuc2V0KE51bWJlcihwLmNvbWlkKSwge1xyXG4gICAgICAgIGh5ZHJvc2VxOiBwLmh5ZHJvc2VxID8/IG51bGwsXHJcbiAgICAgICAgc3RyZWFtb3JkZTogcC5zdHJlYW1vcmRlID8/IG51bGwsXHJcbiAgICAgICAgc2xvcGU6IHAuc2xvcGUgPz8gbnVsbCxcclxuICAgICAgICB0b3RkYXNxa206IHAudG90ZGFzcWttID8/IG51bGwsXHJcbiAgICAgICAgZnR5cGU6IHAuZnR5cGUgPz8gbnVsbCxcclxuICAgICAgICBmY29kZTogcC5mY29kZSA/PyBudWxsLFxyXG4gICAgICAgIGduaXNfbmFtZTogcC5nbmlzX25hbWUgPz8gbnVsbCxcclxuICAgICAgICAvLyBMYWtlUG9uZC9SZXNlcnZvaXIgPSBpbXBvdW5kZWQ7IFN0cmVhbVJpdmVyID0gYnJhaWRlZCBmcmVlLWZsb3dpbmdcclxuICAgICAgICB3YmFyZWF0eXBlOiBwLndiYXJlYXR5cGUgPz8gbnVsbCxcclxuICAgICAgICB2ZV9tYTogcC52ZV9tYSA/PyBudWxsLFxyXG4gICAgICAgIHFlX21hOiBwLnFlX21hID8/IG51bGwsICAgLy8gRVJPTSBtZWFuIGFubnVhbCBmbG93IChjZnMpIOKAlCBKb2Jzb24gUWFcclxuICAgICAgICBxZV9tb250aGx5OiBxZSxcclxuICAgICAgICAvLyBOSERQbHVzIGRpdmVyZ2VuY2U6IDAgPSBub25lLCAxID0gbWFpbiBwYXRoLCAyID0gbWlub3IgcGF0aCBvZiBhIHNwbGl0XHJcbiAgICAgICAgZGl2ZXJnZW5jZTogcC5kaXZlcmdlbmNlID8/IDAsXHJcbiAgICAgICAgZ2VvbSxcclxuICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfVxyXG4gIHJldHVybiBvdXQ7XHJcbn1cclxuXHJcbi8qKiBEaXNjaGFyZ2UgKGNmcykgKyBkcmFpbmFnZSBhcmVhIChzcSBtaSkgcGVyIGdhdWdlIHZpYSBwbGFpbiBOV0lTIFJFU1QuXHJcbiAqICBzdGF0RmFsbGJhY2sgKHYxLjUsIFBheXRvbidzIGdldF9kaXNjaGFyZ2UgcGF0dGVybik6IGdhdWdlcyB3aG9zZSBJViBmZWVkXHJcbiAqICBpcyBkb3duL25lZ2F0aXZlIGdldCB0aGUgcGVyaW9kLW9mLXJlY29yZCBNRURJQU4gZGFpbHkgZmxvdyAoc3RhdCBzZXJ2aWNlXHJcbiAqICBwNTAsIG5lZWRzID4zIHllYXJzIG9mIHJlY29yZCkgZm9yIHRoZSBydW4gZGF0ZSdzIGNhbGVuZGFyIGRheSwgZmxhZ2dlZFxyXG4gKiAgcV9zb3VyY2U9J3N0YXQtcDUwJyBzbyB0aGUgcnVuIGNhbiB3YXJuIGl0IGlzbid0IGxpdmUgY29uZGl0aW9ucy4gKi9cclxuYXN5bmMgZnVuY3Rpb24gZ2F1Z2VJbmZvKHN0YXRpb25JZHMsIGFzT2YgPSBudWxsLCBzdGF0RmFsbGJhY2sgPSBmYWxzZSkge1xyXG4gIGNvbnN0IGluZm8gPSBuZXcgTWFwKCk7XHJcbiAgaWYgKCFzdGF0aW9uSWRzLmxlbmd0aCkgcmV0dXJuIGluZm87XHJcbiAgY29uc3Qgc2l0ZXMgPSBzdGF0aW9uSWRzLmpvaW4oXCIsXCIpO1xyXG5cclxuICAvLyBkcmFpbmFnZSBhcmVhcyAocmRiLCBleHBhbmRlZCBvdXRwdXQpXHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IHRleHQgPSBhd2FpdCBnZXRUZXh0KE5XSVNfU0lURSwgeyBmb3JtYXQ6IFwicmRiXCIsIHNpdGVzLCBzaXRlT3V0cHV0OiBcImV4cGFuZGVkXCIgfSk7XHJcbiAgICBjb25zdCBsaW5lcyA9IHRleHQuc3BsaXQoXCJcXG5cIikuZmlsdGVyKChsKSA9PiBsICYmICFsLnN0YXJ0c1dpdGgoXCIjXCIpKTtcclxuICAgIGlmIChsaW5lcy5sZW5ndGggPj0gMikge1xyXG4gICAgICBjb25zdCBoZHIgPSBsaW5lc1swXS5zcGxpdChcIlxcdFwiKTtcclxuICAgICAgY29uc3QgaVNpdGUgPSBoZHIuaW5kZXhPZihcInNpdGVfbm9cIik7XHJcbiAgICAgIGNvbnN0IGlEYSA9IGhkci5pbmRleE9mKFwiZHJhaW5fYXJlYV92YVwiKTsgLy8gLTEgaWYgYWJzZW50XHJcbiAgICAgIGZvciAoY29uc3QgbGluZSBvZiBsaW5lcy5zbGljZSgyKSkge1xyXG4gICAgICAgIGNvbnN0IHBhcnRzID0gbGluZS5zcGxpdChcIlxcdFwiKTtcclxuICAgICAgICBpZiAocGFydHMubGVuZ3RoIDw9IE1hdGgubWF4KGlTaXRlLCBpRGEgPiAtMSA/IGlEYSA6IDApKSBjb250aW51ZTtcclxuICAgICAgICBsZXQgZGEgPSBudWxsO1xyXG4gICAgICAgIGlmIChpRGEgPiAtMSkge1xyXG4gICAgICAgICAgY29uc3QgdiA9IHBhcnNlRmxvYXQocGFydHNbaURhXSk7XHJcbiAgICAgICAgICBkYSA9IE51bWJlci5pc0Zpbml0ZSh2KSA/IHYgOiBudWxsO1xyXG4gICAgICAgIH1cclxuICAgICAgICBpbmZvLnNldChwYXJ0c1tpU2l0ZV0sIHsgZHJhaW5hZ2VfYXJlYTogZGEgfSk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9IGNhdGNoIHsgLyogaWdub3JlIOKAlCBtYXRjaGVzIFB5dGhvbiAqLyB9XHJcblxyXG4gIC8vIGRpc2NoYXJnZVxyXG4gIGNvbnN0IHBhcmFtcyA9IHsgZm9ybWF0OiBcImpzb25cIiwgc2l0ZXMsIHBhcmFtZXRlckNkOiBcIjAwMDYwXCIgfTtcclxuICBpZiAoYXNPZikgeyBwYXJhbXMuc3RhcnREVCA9IGFzT2Y7IHBhcmFtcy5lbmREVCA9IGFzT2Y7IH1cclxuICBlbHNlIHBhcmFtcy5wZXJpb2QgPSBcIlAxRFwiO1xyXG4gIHRyeSB7XHJcbiAgICAvLyB2MS4xMjogdHdvIGF0dGVtcHRzLCBub3Qgb25lLiBCYWNrLXRvLWJhY2sgdHJhY2VzICh2YWxpZGF0aW9uIHN1aXRlcywgYSByZXNwb25kZXJcclxuICAgIC8vIHJlLWNsaWNraW5nKSBoaXQgTldJUyB0aHJvdHRsaW5nOyBhIHNpbmdsZSBmYWlsZWQgYXR0ZW1wdCBzaWxlbnRseSBkcm9wcGVkIEVWRVJZIGdhdWdlXHJcbiAgICAvLyBhbmQgdGhlIHJ1biBmZWxsIHRvIHRoZSBuby1nYXVnZSBFUk9NIHBhdGggd2l0aCBubyB3YXJuaW5nLlxyXG4gICAgY29uc3QgaiA9IGF3YWl0IGdldEpzb24oTldJU19JViwgeyBwYXJhbXMsIHRpbWVvdXRNczogNjAwMDAsIHRyaWVzOiAyIH0pO1xyXG4gICAgZm9yIChjb25zdCB0cyBvZiBqPy52YWx1ZT8udGltZVNlcmllcyB8fCBbXSkge1xyXG4gICAgICBjb25zdCBzaWQgPSB0cy5zb3VyY2VJbmZvLnNpdGVDb2RlWzBdLnZhbHVlO1xyXG4gICAgICBjb25zdCB2YWxzID0gdHMudmFsdWVzWzBdLnZhbHVlO1xyXG4gICAgICBpZiAoIXZhbHMgfHwgIXZhbHMubGVuZ3RoKSBjb250aW51ZTtcclxuICAgICAgY29uc3QgcSA9IHBhcnNlRmxvYXQodmFsc1t2YWxzLmxlbmd0aCAtIDFdLnZhbHVlKTtcclxuICAgICAgaWYgKHEgPj0gMCkge1xyXG4gICAgICAgIGlmICghaW5mby5oYXMoc2lkKSkgaW5mby5zZXQoc2lkLCB7fSk7XHJcbiAgICAgICAgaW5mby5nZXQoc2lkKS5kaXNjaGFyZ2UgPSBxO1xyXG4gICAgICAgIGluZm8uZ2V0KHNpZCkucV9zb3VyY2UgPSBcIml2XCI7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9IGNhdGNoIHsgLyogaWdub3JlIOKAlCBtYXRjaGVzIFB5dGhvbiAqLyB9XHJcblxyXG4gIC8vIG1lZGlhbi1kYWlseS1mbG93IGZhbGxiYWNrIGZvciBnYXVnZXMgdGhlIElWIHBhc3MgZGlkbid0IGNvdmVyXHJcbiAgaWYgKHN0YXRGYWxsYmFjaykge1xyXG4gICAgY29uc3QgbWlzc2luZyA9IHN0YXRpb25JZHMuZmlsdGVyKChzKSA9PiBpbmZvLmdldChzKT8uZGlzY2hhcmdlID09PSB1bmRlZmluZWQpO1xyXG4gICAgY29uc3QgW21vbnRoLCBkYXldID0gYXNPZlxyXG4gICAgICA/IFtwYXJzZUludChhc09mLnNsaWNlKDUsIDcpLCAxMCksIHBhcnNlSW50KGFzT2Yuc2xpY2UoOCwgMTApLCAxMCldXHJcbiAgICAgIDogW25ldyBEYXRlKCkuZ2V0TW9udGgoKSArIDEsIG5ldyBEYXRlKCkuZ2V0RGF0ZSgpXTtcclxuICAgIGNvbnN0IFNUQVRfQ0hVTksgPSAxMDsgLy8gc3RhdCBzZXJ2aWNlIDQwMHMgYWJvdmUgMTAgc2l0ZXMgcGVyIHJlcXVlc3RcclxuICAgIGZvciAobGV0IGMgPSAwOyBjIDwgbWlzc2luZy5sZW5ndGg7IGMgKz0gU1RBVF9DSFVOSykge1xyXG4gICAgICB0cnkge1xyXG4gICAgICAgIGNvbnN0IHRleHQgPSBhd2FpdCBnZXRUZXh0KE5XSVNfU1RBVCwge1xyXG4gICAgICAgICAgZm9ybWF0OiBcInJkYlwiLCBzaXRlczogbWlzc2luZy5zbGljZShjLCBjICsgU1RBVF9DSFVOSykuam9pbihcIixcIiksIHBhcmFtZXRlckNkOiBcIjAwMDYwXCIsXHJcbiAgICAgICAgICBzdGF0UmVwb3J0VHlwZTogXCJkYWlseVwiLCBzdGF0VHlwZUNkOiBcInA1MFwiLFxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIGNvbnN0IGxpbmVzID0gdGV4dC5zcGxpdChcIlxcblwiKS5maWx0ZXIoKGwpID0+IGwgJiYgIWwuc3RhcnRzV2l0aChcIiNcIikpO1xyXG4gICAgICAgIGlmIChsaW5lcy5sZW5ndGggPj0gMikge1xyXG4gICAgICAgICAgY29uc3QgaGRyID0gbGluZXNbMF0uc3BsaXQoXCJcXHRcIik7XHJcbiAgICAgICAgICBjb25zdCBjb2wgPSAobmFtZSkgPT4gaGRyLmluZGV4T2YobmFtZSk7XHJcbiAgICAgICAgICBjb25zdCBbaVNpdGUsIGlNb24sIGlEYXksIGlDb3VudCwgaVA1MF0gPVxyXG4gICAgICAgICAgICBbXCJzaXRlX25vXCIsIFwibW9udGhfbnVcIiwgXCJkYXlfbnVcIiwgXCJjb3VudF9udVwiLCBcInA1MF92YVwiXS5tYXAoY29sKTtcclxuICAgICAgICAgIGZvciAoY29uc3QgbGluZSBvZiBsaW5lcy5zbGljZSgyKSkge1xyXG4gICAgICAgICAgICBjb25zdCBwID0gbGluZS5zcGxpdChcIlxcdFwiKTtcclxuICAgICAgICAgICAgaWYgKHAubGVuZ3RoIDw9IE1hdGgubWF4KGlTaXRlLCBpTW9uLCBpRGF5LCBpQ291bnQsIGlQNTApKSBjb250aW51ZTtcclxuICAgICAgICAgICAgY29uc3Qgc2lkID0gcFtpU2l0ZV07XHJcbiAgICAgICAgICAgIGlmIChpbmZvLmdldChzaWQpPy5kaXNjaGFyZ2UgIT09IHVuZGVmaW5lZCkgY29udGludWU7IC8vIGZpcnN0IG1hdGNoaW5nIHNlcmllcyB3aW5zXHJcbiAgICAgICAgICAgIGlmIChwYXJzZUludChwW2lNb25dLCAxMCkgIT09IG1vbnRoIHx8IHBhcnNlSW50KHBbaURheV0sIDEwKSAhPT0gZGF5KSBjb250aW51ZTtcclxuICAgICAgICAgICAgaWYgKCEocGFyc2VJbnQocFtpQ291bnRdLCAxMCkgPiAzKSkgY29udGludWU7IC8vIFBheXRvbidzIHJlY29yZC1sZW5ndGggcnVsZVxyXG4gICAgICAgICAgICBjb25zdCBxID0gcGFyc2VGbG9hdChwW2lQNTBdKTtcclxuICAgICAgICAgICAgaWYgKCEocSA+PSAwKSkgY29udGludWU7XHJcbiAgICAgICAgICAgIGlmICghaW5mby5oYXMoc2lkKSkgaW5mby5zZXQoc2lkLCB7fSk7XHJcbiAgICAgICAgICAgIGluZm8uZ2V0KHNpZCkuZGlzY2hhcmdlID0gcTtcclxuICAgICAgICAgICAgaW5mby5nZXQoc2lkKS5xX3NvdXJjZSA9IFwic3RhdC1wNTBcIjtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH0gY2F0Y2ggeyAvKiBzdGF0IHNlcnZpY2UgZG93biAtPiB0aGlzIGNodW5rJ3MgZ2F1Z2VzIHN0YXkgZHJvcHBlZCwgYXMgYmVmb3JlICovIH1cclxuICAgIH1cclxuICB9XHJcbiAgcmV0dXJuIGluZm87XHJcbn1cclxuXHJcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gdHJhY2UgYXNzZW1ibHlcclxuXHJcbi8qKiBPcmRlciBzZWdtZW50cyBkb3duc3RyZWFtIChoeWRyb3NlcSBkZXNjKSwgb3JpZW50LCB0cmltIHRvIHNwaWxsIHBvaW50LFxyXG4gKiAgZW1pdCB+cmVzb2x1dGlvbk0gc3BhY2VkIHBvaW50cyBjYXJyeWluZyBWQUEgYXR0cmlidXRlcy4gKi9cclxuZnVuY3Rpb24gYXNzZW1ibGVUcmFjZShsYXQsIGxvbiwgZ2VvbXMsIHZhYSwgcmVzb2x1dGlvbk0sIGxvZykge1xyXG4gIGNvbnN0IHNlZ3MgPSBbXTtcclxuICBmb3IgKGNvbnN0IFtjaWQsIHBhdGhzXSBvZiBnZW9tcykge1xyXG4gICAgY29uc3QgdiA9IHZhYS5nZXQoY2lkKTtcclxuICAgIGlmICghdiB8fCB2Lmh5ZHJvc2VxID09PSBudWxsIHx8IHYuaHlkcm9zZXEgPT09IHVuZGVmaW5lZCkgY29udGludWU7XHJcbiAgICBjb25zdCBjb29yZHMgPSBwYXRocy5mbGF0KCk7IC8vIGZsYXR0ZW4gbXVsdGlsaW5lIGludG8gb25lIHZlcnRleCBsaXN0XHJcbiAgICBpZiAoY29vcmRzLmxlbmd0aCA8IDIpIGNvbnRpbnVlO1xyXG4gICAgc2Vncy5wdXNoKHsgY29taWQ6IGNpZCwgY29vcmRzLCAuLi52IH0pO1xyXG4gIH1cclxuICBzZWdzLnNvcnQoKGEsIGIpID0+IGIuaHlkcm9zZXEgLSBhLmh5ZHJvc2VxKTsgLy8gZG93bnN0cmVhbSA9IGRlY3JlYXNpbmcgaHlkcm9zZXFcclxuXHJcbiAgLy8gb3JpZW50IGVhY2ggc2VnbWVudCBzbyBpdCBmbG93cyBzdGFydC0+ZW5kLCBjaGFpbmluZyBlbmRzIHRvIHN0YXJ0c1xyXG4gIGxldCBwcmV2RW5kID0gbnVsbDtcclxuICBmb3IgKGNvbnN0IHMgb2Ygc2Vncykge1xyXG4gICAgbGV0IGMgPSBzLmNvb3JkcztcclxuICAgIGlmIChwcmV2RW5kICE9PSBudWxsKSB7XHJcbiAgICAgIGNvbnN0IGRTdGFydCA9IGhhdmVyc2luZU0ocHJldkVuZFsxXSwgcHJldkVuZFswXSwgY1swXVsxXSwgY1swXVswXSk7XHJcbiAgICAgIGNvbnN0IGRFbmQgPSBoYXZlcnNpbmVNKHByZXZFbmRbMV0sIHByZXZFbmRbMF0sIGNbYy5sZW5ndGggLSAxXVsxXSwgY1tjLmxlbmd0aCAtIDFdWzBdKTtcclxuICAgICAgaWYgKGRFbmQgPCBkU3RhcnQpIGMgPSBjLnNsaWNlKCkucmV2ZXJzZSgpO1xyXG4gICAgfVxyXG4gICAgcy5jb29yZHMgPSBjO1xyXG4gICAgcHJldkVuZCA9IGNbYy5sZW5ndGggLSAxXTtcclxuICB9XHJcblxyXG4gIC8vIHRyaW0gdGhlIGZpcnN0IHNlZ21lbnQgdG8gc3RhcnQgYXQgdGhlIHZlcnRleCBuZWFyZXN0IHRoZSBzcGlsbCBwb2ludFxyXG4gIGlmIChzZWdzLmxlbmd0aCkge1xyXG4gICAgY29uc3QgYzAgPSBzZWdzWzBdLmNvb3JkcztcclxuICAgIGxldCBtaW5JID0gMCwgbWluRCA9IEluZmluaXR5O1xyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjMC5sZW5ndGg7IGkrKykge1xyXG4gICAgICBjb25zdCBkID0gaGF2ZXJzaW5lTShsYXQsIGxvbiwgYzBbaV1bMV0sIGMwW2ldWzBdKTtcclxuICAgICAgaWYgKGQgPCBtaW5EKSB7IG1pbkQgPSBkOyBtaW5JID0gaTsgfVxyXG4gICAgfVxyXG4gICAgY29uc3QgdHJpbW1lZCA9IGMwLnNsaWNlKG1pbkkpO1xyXG4gICAgc2Vnc1swXS5jb29yZHMgPSB0cmltbWVkLmxlbmd0aCA/IHRyaW1tZWQgOiBbYzBbYzAubGVuZ3RoIC0gMV1dO1xyXG4gIH1cclxuXHJcbiAgLy8gZmxhdHRlbiB0byBhdHRyaWJ1dGVkIHBvaW50cywgZG93bnNhbXBsZSB0byByZXNvbHV0aW9uTVxyXG4gIGxldCBwdHMgPSBbXTtcclxuICBmb3IgKGNvbnN0IHMgb2Ygc2Vncykge1xyXG4gICAgbGV0IHNsb3BlID0gcy5zbG9wZTtcclxuICAgIGlmIChzbG9wZSA9PT0gbnVsbCB8fCBzbG9wZSA9PT0gdW5kZWZpbmVkIHx8IHNsb3BlIDwgMCkgc2xvcGUgPSAwLjAwMTsgLy8gLTk5OTggPSBtaXNzaW5nXHJcbiAgICBmb3IgKGNvbnN0IHAgb2Ygcy5jb29yZHMpIHtcclxuICAgICAgcHRzLnB1c2goe1xyXG4gICAgICAgIGxvbjogcFswXSwgbGF0OiBwWzFdLFxyXG4gICAgICAgIGRyYWluYWdlX2FyZWFfa20yOiBzLnRvdGRhc3FrbSB8fCAwLFxyXG4gICAgICAgIHNsb3BlLFxyXG4gICAgICAgIGZ0eXBlOiBzLmZ0eXBlLCB3YmFyZWF0eXBlOiBzLndiYXJlYXR5cGUsXHJcbiAgICAgICAgY29taWQ6IHMuY29taWQsXHJcbiAgICAgICAgZ25pc19uYW1lOiBzLmduaXNfbmFtZSxcclxuICAgICAgICBxZV9tYTogcy5xZV9tYSwgcWVfbW9udGhseTogcy5xZV9tb250aGx5LFxyXG4gICAgICAgIGRpdmVyZ2VuY2U6IHMuZGl2ZXJnZW5jZSB8fCAwLFxyXG4gICAgICAgIHN0cmVhbW9yZGU6IHMuc3RyZWFtb3JkZSA/PyBudWxsLFxyXG4gICAgICB9KTtcclxuICAgIH1cclxuICB9XHJcbiAgaWYgKHB0cy5sZW5ndGggPiAxKSB7XHJcbiAgICBjb25zdCBrZWVwID0gW3B0c1swXV07XHJcbiAgICBsZXQgY3VtID0gMC4wO1xyXG4gICAgbGV0IGxhc3QgPSBwdHNbMF07XHJcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHB0cy5sZW5ndGg7IGkrKykge1xyXG4gICAgICBjb25zdCBwID0gcHRzW2ldO1xyXG4gICAgICBjdW0gKz0gaGF2ZXJzaW5lTShsYXN0LmxhdCwgbGFzdC5sb24sIHAubGF0LCBwLmxvbik7XHJcbiAgICAgIGxhc3QgPSBwO1xyXG4gICAgICBpZiAoY3VtID49IHJlc29sdXRpb25NKSB7IGtlZXAucHVzaChwKTsgY3VtID0gMC4wOyB9XHJcbiAgICB9XHJcbiAgICBwdHMgPSBrZWVwO1xyXG4gIH1cclxuICBsb2coYCAgdHJhY2U6ICR7c2Vncy5sZW5ndGh9IHNlZ21lbnRzIC0+ICR7cHRzLmxlbmd0aH0gcG9pbnRzICgke3NlZ3MubGVuZ3RoID8gc2Vnc1swXS5nbmlzX25hbWUgOiBcIj9cIn0gLi4uKWApO1xyXG4gIHJldHVybiBbcHRzLCBzZWdzLmxlbmd0aCA/IHNlZ3NbMF0uZ25pc19uYW1lIDogbnVsbF07XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBEQS13ZWlnaHRlZCBkaXNjaGFyZ2UgaW50ZXJwb2xhdG9yICh2MS40KTogUSBhcyBhIHBpZWNld2lzZS1saW5lYXIgZnVuY3Rpb25cclxuICogb2YgZHJhaW5hZ2UgYXJlYSBiZXR3ZWVuIGdhdWdlcywgREEtcmF0aW8gZXh0cmFwb2xhdGVkIG91dHNpZGUgdGhlIGdhdWdlXHJcbiAqIHJhbmdlICh1bmlmb3JtLXlpZWxkIGFzc3VtcHRpb24g4oCUIHNhbWUgc2VtYW50aWNzIGFzIHRoZSBzaW5nbGUtZ2F1Z2UgcGF0aCkuXHJcbiAqIEJlY2F1c2UgREEganVtcHMgYXQgY29uZmx1ZW5jZXMsIHRoZSBRIGp1bXAgbGFuZHMgQVQgdGhlIGNvbmZsdWVuY2UgaW5zdGVhZFxyXG4gKiBvZiBzbWVhcmluZyBsaW5lYXJseSBvdmVyIHRoZSBpbnRlci1nYXVnZSBkaXN0YW5jZTsgaXQgYWxzbyBjYW4ndCBiYWNrLWNsYW1wXHJcbiAqIGEgcG9zdC1jb25mbHVlbmNlIGdhdWdlJ3MgZnVsbCBRIG9udG8gYSBzbWFsbCB1cHN0cmVhbSB0cmlidXRhcnkuXHJcbiAqIEdhdWdlcyB3aG9zZSBOV0lTIERBIGJyZWFrcyBkb3duc3RyZWFtIG1vbm90b25pY2l0eSBhcmUgZHJvcHBlZCAoTldJUyBhbmRcclxuICogTkhEUGx1cyBkZWxpbmVhdGlvbnMgZGlzYWdyZWUgb2NjYXNpb25hbGx5KS4gUmV0dXJucyBudWxsIHdoZW4gZmV3ZXIgdGhhbiAyXHJcbiAqIG1vbm90b25pYyBnYXVnZXMgcmVtYWluIOKAlCBjYWxsZXIgZmFsbHMgYmFjayB0byBkaXN0YW5jZSBpbnRlcnBvbGF0aW9uLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGRhV2VpZ2h0ZWRRKGdkKSB7XHJcbiAgY29uc3Qga2VwdCA9IFtdO1xyXG4gIGZvciAoY29uc3QgZyBvZiBnZCkge1xyXG4gICAgaWYgKCEoZy5kcmFpbmFnZV9hcmVhID4gMCkgfHwgIShnLmRpc2NoYXJnZSA+PSAwKSkgY29udGludWU7XHJcbiAgICBpZiAoa2VwdC5sZW5ndGggJiYgZy5kcmFpbmFnZV9hcmVhIDw9IGtlcHRba2VwdC5sZW5ndGggLSAxXS5kcmFpbmFnZV9hcmVhKSBjb250aW51ZTtcclxuICAgIGtlcHQucHVzaChnKTtcclxuICB9XHJcbiAgaWYgKGtlcHQubGVuZ3RoIDwgMikgcmV0dXJuIG51bGw7XHJcbiAgY29uc3QgZlEgPSBpbnRlcnBDbGFtcGVkKGtlcHQubWFwKChnKSA9PiBnLmRyYWluYWdlX2FyZWEpLCBrZXB0Lm1hcCgoZykgPT4gZy5kaXNjaGFyZ2UpKTtcclxuICBjb25zdCBkYTAgPSBrZXB0WzBdLmRyYWluYWdlX2FyZWEsIHEwID0ga2VwdFswXS5kaXNjaGFyZ2U7XHJcbiAgY29uc3QgZGFOID0ga2VwdFtrZXB0Lmxlbmd0aCAtIDFdLmRyYWluYWdlX2FyZWEsIHFOID0ga2VwdFtrZXB0Lmxlbmd0aCAtIDFdLmRpc2NoYXJnZTtcclxuICByZXR1cm4ge1xyXG4gICAga2VwdCxcclxuICAgIHE6IChkYSkgPT4ge1xyXG4gICAgICBpZiAoIShkYSA+IDApKSByZXR1cm4gMS4wO1xyXG4gICAgICBpZiAoZGEgPD0gZGEwKSByZXR1cm4gcTAgKiAoZGEgLyBkYTApO1xyXG4gICAgICBpZiAoZGEgPj0gZGFOKSByZXR1cm4gcU4gKiAoZGEgLyBkYU4pO1xyXG4gICAgICByZXR1cm4gZlEoZGEpO1xyXG4gICAgfSxcclxuICB9O1xyXG59XHJcblxyXG4vKiogQ2xhbXBlZCBsaW5lYXIgaW50ZXJwb2xhdGlvbiAoc2NpcHkgaW50ZXJwMWQgd2l0aCBjbGFtcGVkIGZpbGxfdmFsdWUpLiAqL1xyXG5mdW5jdGlvbiBpbnRlcnBDbGFtcGVkKHhzLCB5cykge1xyXG4gIHJldHVybiAoeCkgPT4ge1xyXG4gICAgaWYgKHggPD0geHNbMF0pIHJldHVybiB5c1swXTtcclxuICAgIGlmICh4ID49IHhzW3hzLmxlbmd0aCAtIDFdKSByZXR1cm4geXNbeXMubGVuZ3RoIC0gMV07XHJcbiAgICBsZXQgaSA9IDE7XHJcbiAgICB3aGlsZSAoeHNbaV0gPCB4KSBpKys7XHJcbiAgICBjb25zdCB0ID0gKHggLSB4c1tpIC0gMV0pIC8gKHhzW2ldIC0geHNbaSAtIDFdKTtcclxuICAgIHJldHVybiB5c1tpIC0gMV0gKyB0ICogKHlzW2ldIC0geXNbaSAtIDFdKTtcclxuICB9O1xyXG59XHJcblxyXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tIGNvcnJpZG9ycyAodjEuNilcclxuLy9cclxuLy8gQSBjb3JyaWRvciBkb2MgKGJ1aWx0IG9mZmxpbmUgYnkgY29ycmlkb3JzL2J1aWxkX2NvcnJpZG9ycy5weSk6XHJcbi8vICAgeyBpZCwgbmFtZSwgc25hcF9tLCBjb250aW51ZXNfdG8sIHRpZGFsX2Zyb21fa20sIGltcG91bmRtZW50czpbe2Zyb21fa20sXHJcbi8vICAgICB0b19rbSwgbmFtZX1dLCB3YXJuaW5nczpbLi4uXSwgYXR0cnM6e2RhX2ttMnxzbG9wZXx3aWR0aF9tfGRlcHRoX206XHJcbi8vICAgICBbW2ttLCB2YWx1ZV0sIC4uLl19LCBmbG93Ontwcm92aWRlciwgLi4ufSwgc3RhdGlvbl9rbTpbLi4uXSxcclxuLy8gICAgIHZlcnRpY2VzOltbbG9uLGxhdF0sIC4uLl0gfVxyXG4vLyBGbG93IHByb3ZpZGVyczpcclxuLy8gICBlY2NjLWxpdmUtc3VtICDigJQgc3VtIGxpdmUgRUNDQyBkaXNjaGFyZ2Ugb3ZlciBmbG93LnN0YXRpb25zIChlYWNoXHJcbi8vICAgICAgICAgICAgICAgICAgICB7aWQsIG5hbWUsIGRhX2ttMn0pOyBEQS1yYXRpbyB0cmFuc2ZlcnJlZCBhbG9uZyB0aGVcclxuLy8gICAgICAgICAgICAgICAgICAgIGNvcnJpZG9yLiBhc09mIHVzZXMgdGhlIEVDQ0MgZGFpbHktbWVhbiBhcmNoaXZlLlxyXG4vLyAgIG1vbnRobHktbWVkaWFuIOKAlCBmbG93Lm1vbnRobHlfbWVkaWFuX20zc1ttb250aF0gYXQgZmxvdy5yZWZfZGFfa20yXHJcbi8vICAgICAgICAgICAgICAgICAgICAocml2ZXJzIHdpdGggbm8gYWN0aXZlIGdhdWdlLCBlLmcuIHRoZSBCcnVuZXR0ZSkuXHJcblxyXG5jb25zdCBDT1JSSURPUl9DQUNIRSA9IG5ldyBNYXAoKTsgLy8gdXJsIC0+IGNvcnJpZG9yIGRvY1xyXG5cclxuYXN5bmMgZnVuY3Rpb24gbG9hZENvcnJpZG9ycyhsaXN0LCBsb2cpIHtcclxuICBjb25zdCBvdXQgPSBbXTtcclxuICBmb3IgKGNvbnN0IGVudHJ5IG9mIGxpc3QgfHwgW10pIHtcclxuICAgIGlmIChlbnRyeSAmJiB0eXBlb2YgZW50cnkgPT09IFwib2JqZWN0XCIgJiYgZW50cnkudmVydGljZXMpIHsgb3V0LnB1c2goZW50cnkpOyBjb250aW51ZTsgfVxyXG4gICAgY29uc3QgdXJsID0gdHlwZW9mIGVudHJ5ID09PSBcInN0cmluZ1wiID8gZW50cnkgOiBlbnRyeT8udXJsO1xyXG4gICAgaWYgKCF1cmwpIGNvbnRpbnVlO1xyXG4gICAgaWYgKCFDT1JSSURPUl9DQUNIRS5oYXModXJsKSkge1xyXG4gICAgICB0cnkge1xyXG4gICAgICAgIENPUlJJRE9SX0NBQ0hFLnNldCh1cmwsIGF3YWl0IGdldEpzb24odXJsLCB7IHRpbWVvdXRNczogMzAwMDAgfSkpO1xyXG4gICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgbG9nKGAgIGNvcnJpZG9yIGxvYWQgRkFJTEVEICgke3VybH0pOiAke1N0cmluZyhlKS5zbGljZSgwLCA4MCl9YCk7XHJcbiAgICAgICAgQ09SUklET1JfQ0FDSEUuc2V0KHVybCwgbnVsbCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIGNvbnN0IGRvYyA9IENPUlJJRE9SX0NBQ0hFLmdldCh1cmwpO1xyXG4gICAgaWYgKGRvYykgb3V0LnB1c2goZG9jKTtcclxuICB9XHJcbiAgcmV0dXJuIG91dDtcclxufVxyXG5cclxuLyoqIENsYW1wZWQgbGluZWFyIGludGVycG9sYXRpb24gb3ZlciBhdXRob3JlZCBbW2ttLCB2YWx1ZV0sIC4uLl0gYnJlYWtwb2ludHMuICovXHJcbmZ1bmN0aW9uIGNvcnJpZG9yQXR0cihicHMsIGttLCBmYWxsYmFjayA9IDApIHtcclxuICBpZiAoIWJwcyB8fCAhYnBzLmxlbmd0aCkgcmV0dXJuIGZhbGxiYWNrO1xyXG4gIGlmIChrbSA8PSBicHNbMF1bMF0pIHJldHVybiBicHNbMF1bMV07XHJcbiAgY29uc3QgbGFzdCA9IGJwc1ticHMubGVuZ3RoIC0gMV07XHJcbiAgaWYgKGttID49IGxhc3RbMF0pIHJldHVybiBsYXN0WzFdO1xyXG4gIGZvciAobGV0IGkgPSAxOyBpIDwgYnBzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICBpZiAoYnBzW2ldWzBdID49IGttKSB7XHJcbiAgICAgIGNvbnN0IHQgPSAoa20gLSBicHNbaSAtIDFdWzBdKSAvIChicHNbaV1bMF0gLSBicHNbaSAtIDFdWzBdKTtcclxuICAgICAgcmV0dXJuIGJwc1tpIC0gMV1bMV0gKyB0ICogKGJwc1tpXVsxXSAtIGJwc1tpIC0gMV1bMV0pO1xyXG4gICAgfVxyXG4gIH1cclxuICByZXR1cm4gbGFzdFsxXTtcclxufVxyXG5cclxuZnVuY3Rpb24gbmVhcmVzdENvcnJpZG9yVmVydGV4KGxhdCwgbG9uLCBjb3JyKSB7XHJcbiAgbGV0IGJlc3QgPSBJbmZpbml0eSwgaWR4ID0gMDtcclxuICBjb25zdCB2ID0gY29yci52ZXJ0aWNlcztcclxuICBmb3IgKGxldCBpID0gMDsgaSA8IHYubGVuZ3RoOyBpKyspIHtcclxuICAgIGNvbnN0IGQgPSBoYXZlcnNpbmVNKGxhdCwgbG9uLCB2W2ldWzFdLCB2W2ldWzBdKTtcclxuICAgIGlmIChkIDwgYmVzdCkgeyBiZXN0ID0gZDsgaWR4ID0gaTsgfVxyXG4gIH1cclxuICByZXR1cm4geyBpZHgsIGRpc3RNOiBiZXN0IH07XHJcbn1cclxuXHJcbi8qKiBQb2ludCBhdHRyaWJ1dGVzIHNhbXBsZWQgZnJvbSBhIGNvcnJpZG9yIGF0IGl0cyBuYXRpdmUgc3RhdGlvbmluZyAoa20pLiAqL1xyXG5mdW5jdGlvbiBjb3JyaWRvclBvaW50KGNvcnIsIGxvbiwgbGF0LCBrbSwgY29ubmVjdG9yID0gZmFsc2UpIHtcclxuICBjb25zdCBhID0gY29yci5hdHRycyB8fCB7fTtcclxuICBjb25zdCBpbXBvdW5kID0gKGNvcnIuaW1wb3VuZG1lbnRzIHx8IFtdKS5maW5kKCh6KSA9PiBrbSA+PSB6LmZyb21fa20gJiYga20gPD0gei50b19rbSk7XHJcbiAgcmV0dXJuIHtcclxuICAgIGxvbiwgbGF0LFxyXG4gICAgZHJhaW5hZ2VfYXJlYV9rbTI6IGNvcnJpZG9yQXR0cihhLmRhX2ttMiwga20sIDApLFxyXG4gICAgc2xvcGU6IE1hdGgubWF4KGNvcnJpZG9yQXR0cihhLnNsb3BlLCBrbSwgMC4wMDEpLCAwLjAwMDAxKSxcclxuICAgIGNvcnJpZG9yX3dpZHRoX206IGNvcnJpZG9yQXR0cihhLndpZHRoX20sIGttLCAwKSxcclxuICAgIGRlcHRoX292ZXJyaWRlOiBjb3JyaWRvckF0dHIoYS5kZXB0aF9tLCBrbSwgMCksXHJcbiAgICB0aWRhbDogY29yci50aWRhbF9mcm9tX2ttICE9PSBudWxsICYmIGNvcnIudGlkYWxfZnJvbV9rbSAhPT0gdW5kZWZpbmVkICYmIGttID49IGNvcnIudGlkYWxfZnJvbV9rbSxcclxuICAgIGZ0eXBlOiBjb25uZWN0b3IgPyBcIkNvcnJpZG9yQ29ubmVjdG9yXCIgOiBcIkNvcnJpZG9yXCIsXHJcbiAgICB3YmFyZWF0eXBlOiBpbXBvdW5kID8gXCJSZXNlcnZvaXJcIiA6IFwiU3RyZWFtUml2ZXJcIixcclxuICAgIGNvbWlkOiBudWxsLFxyXG4gICAgZ25pc19uYW1lOiBpbXBvdW5kID8gKGltcG91bmQubmFtZSB8fCBjb3JyLm5hbWUpIDogY29yci5uYW1lLFxyXG4gICAgcWVfbWE6IG51bGwsIHFlX21vbnRobHk6IG51bGwsXHJcbiAgICBkaXZlcmdlbmNlOiAwLFxyXG4gICAgY29ycmlkb3JfaWQ6IGNvcnIuaWQsXHJcbiAgICBjb3JyaWRvcl9rbToga20sXHJcbiAgfTtcclxufVxyXG5cclxuLyoqIExpdmUvbWVkaWFuIGRpc2NoYXJnZSBmb3IgYSBjb3JyaWRvcidzIGZsb3cgbW9kZWwuXHJcbiAqICBSZXR1cm5zIHsgcU0zcywgZGFLbTIsIHNvdXJjZSwgbm90ZSB9IG9yIG51bGwgKGNhbGxlciB3YXJucyArIGVycm9ycykuICovXHJcbmFzeW5jIGZ1bmN0aW9uIGNvcnJpZG9yRmxvdyhjb3JyLCBhc09mLCBsb2cpIHtcclxuICBjb25zdCBmbG93ID0gY29yci5mbG93IHx8IHt9O1xyXG4gIGNvbnN0IG1vbnRoID0gYXNPZiA/IHBhcnNlSW50KGFzT2Yuc2xpY2UoNSwgNyksIDEwKSA6IG5ldyBEYXRlKCkuZ2V0TW9udGgoKSArIDE7XHJcblxyXG4gIGNvbnN0IG1lZGlhbnMgPSBmbG93Lm1vbnRobHlfbWVkaWFuX20zcyB8fCBudWxsO1xyXG4gIGNvbnN0IG1lZGlhbiA9IG1lZGlhbnMgJiYgbWVkaWFuc1tTdHJpbmcobW9udGgpXSA+IDBcclxuICAgID8geyBxTTNzOiBtZWRpYW5zW1N0cmluZyhtb250aCldLCBkYUttMjogZmxvdy5yZWZfZGFfa20yLCBzb3VyY2U6IFwibW9udGhseS1tZWRpYW5cIixcclxuICAgICAgICBub3RlOiBmbG93LnNvdXJjZV9ub3RlIHx8IG51bGwgfVxyXG4gICAgOiBudWxsO1xyXG5cclxuICBpZiAoZmxvdy5wcm92aWRlciA9PT0gXCJlY2NjLWxpdmUtc3VtXCIpIHtcclxuICAgIGxldCBxU3VtID0gMCwgZGFTdW0gPSAwO1xyXG4gICAgY29uc3QgbGl2ZSA9IFtdLCBkb3duID0gW107XHJcbiAgICBmb3IgKGNvbnN0IHN0IG9mIGZsb3cuc3RhdGlvbnMgfHwgW10pIHtcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBsZXQgcSA9IG51bGw7XHJcbiAgICAgICAgaWYgKGFzT2YpIHtcclxuICAgICAgICAgIGNvbnN0IGogPSBhd2FpdCBnZXRKc29uKGAke0VDQ0NfQVBJfS9oeWRyb21ldHJpYy1kYWlseS1tZWFuL2l0ZW1zYCwge1xyXG4gICAgICAgICAgICBwYXJhbXM6IHsgU1RBVElPTl9OVU1CRVI6IHN0LmlkLCBEQVRFOiBhc09mLCBmOiBcImpzb25cIiwgbGltaXQ6IFwiNVwiLCBza2lwR2VvbWV0cnk6IFwidHJ1ZVwiIH0sXHJcbiAgICAgICAgICAgIHRpbWVvdXRNczogMzAwMDAsXHJcbiAgICAgICAgICB9KTtcclxuICAgICAgICAgIGZvciAoY29uc3QgZiBvZiBqLmZlYXR1cmVzIHx8IFtdKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHYgPSBmLnByb3BlcnRpZXM/LkRJU0NIQVJHRTtcclxuICAgICAgICAgICAgaWYgKHYgIT09IG51bGwgJiYgdiAhPT0gdW5kZWZpbmVkICYmIHYgPj0gMCkgeyBxID0gTnVtYmVyKHYpOyBicmVhazsgfVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihgJHtFQ0NDX0FQSX0vaHlkcm9tZXRyaWMtcmVhbHRpbWUvaXRlbXNgLCB7XHJcbiAgICAgICAgICAgIHBhcmFtczoge1xyXG4gICAgICAgICAgICAgIFNUQVRJT05fTlVNQkVSOiBzdC5pZCwgZjogXCJqc29uXCIsIGxpbWl0OiBcIjQ4XCIsXHJcbiAgICAgICAgICAgICAgc29ydGJ5OiBcIi1EQVRFVElNRVwiLCBza2lwR2VvbWV0cnk6IFwidHJ1ZVwiLFxyXG4gICAgICAgICAgICAgIHByb3BlcnRpZXM6IFwiRElTQ0hBUkdFLERBVEVUSU1FLFNUQVRJT05fTlVNQkVSXCIsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHRpbWVvdXRNczogMzAwMDAsXHJcbiAgICAgICAgICB9KTtcclxuICAgICAgICAgIGZvciAoY29uc3QgZiBvZiBqLmZlYXR1cmVzIHx8IFtdKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHYgPSBmLnByb3BlcnRpZXM/LkRJU0NIQVJHRTtcclxuICAgICAgICAgICAgaWYgKHYgIT09IG51bGwgJiYgdiAhPT0gdW5kZWZpbmVkICYmIHYgPj0gMCkgeyBxID0gTnVtYmVyKHYpOyBicmVhazsgfVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAocSAhPT0gbnVsbCkgeyBxU3VtICs9IHE7IGRhU3VtICs9IHN0LmRhX2ttMiB8fCAwOyBsaXZlLnB1c2goc3QuaWQpOyB9XHJcbiAgICAgICAgZWxzZSBkb3duLnB1c2goc3QuaWQpO1xyXG4gICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgZG93bi5wdXNoKHN0LmlkKTtcclxuICAgICAgICBsb2coYCAgRUNDQyBnYXVnZSAke3N0LmlkfSBmYWlsZWQ6ICR7U3RyaW5nKGUpLnNsaWNlKDAsIDYwKX1gKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgLy8gc3RhdGlvbnMgd2l0aG91dCBwZXItc3RhdGlvbiBkYV9rbTI6IHVzYWJsZSBvbmx5IHdoZW4gQUxMIHJlcG9ydCBsaXZlXHJcbiAgICBpZiAobGl2ZS5sZW5ndGggPT09IChmbG93LnN0YXRpb25zIHx8IFtdKS5sZW5ndGggJiYgIShkYVN1bSA+IDApKSBkYVN1bSA9IGZsb3cucmVmX2RhX2ttMiB8fCAwO1xyXG4gICAgaWYgKGxpdmUubGVuZ3RoICYmIGRhU3VtID4gMCkge1xyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIHFNM3M6IHFTdW0sIGRhS20yOiBkYVN1bSwgc291cmNlOiBcImVjY2MtaXZcIixcclxuICAgICAgICBub3RlOiBgRUNDQyBsaXZlOiAke2xpdmUuam9pbihcIitcIil9YCArIChkb3duLmxlbmd0aCA/IGAgKGZlZWQgZG93bjogJHtkb3duLmpvaW4oXCIsXCIpfSlgIDogXCJcIiksXHJcbiAgICAgIH07XHJcbiAgICB9XHJcbiAgICBpZiAobWVkaWFuKSB7XHJcbiAgICAgIGxvZyhgICBFQ0NDIGZlZWQgZG93biBmb3IgJHtjb3JyLmlkfSDigJQgZmFsbGluZyBiYWNrIHRvIG1vbnRobHkgbWVkaWFuYCk7XHJcbiAgICAgIHJldHVybiB7IC4uLm1lZGlhbiwgbm90ZTogYEVDQ0MgZmVlZCBET1dOICgke2Rvd24uam9pbihcIixcIil9KSDigJQgJHttZWRpYW4ubm90ZSB8fCBcImhpc3RvcmljYWwgbW9udGhseSBtZWRpYW5cIn1gIH07XHJcbiAgICB9XHJcbiAgICByZXR1cm4gbnVsbDtcclxuICB9XHJcblxyXG4gIGlmIChmbG93LnByb3ZpZGVyID09PSBcIm1vbnRobHktbWVkaWFuXCIpIHJldHVybiBtZWRpYW47XHJcbiAgcmV0dXJuIG1lZGlhbjsgLy8gdW5rbm93biBwcm92aWRlciDigJQgYmVzdCBlZmZvcnRcclxufVxyXG5cclxuLy8gLS0tLSB0aWRhbCBjb3JyaWRvciBzdXBwb3J0ICh2MS44LCBUaWVyIDIpIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuLy9cclxuLy8gQSBjb3JyaWRvciBtYXkgY2FycnkgYSBgdGlkYWxgIGJsb2NrOlxyXG4vLyAgIHsgZnJvbV9rbSwgcHJvdmlkZXI6ICdpd2xzLXdscC1zbG9wZScsIHN0YXRpb25fY29kZSwgc3RhdGlvbl9uYW1lLFxyXG4vLyAgICAgdV9tYXhfbXMsIHBoYXNlX2xhZ19taW4sIHBoYXNlX3VuY2VydF9taW4sIG5vdGUgfVxyXG4vLyBUaGUgcHJlZGljdGVkIHdhdGVyLWxldmVsIGN1cnZlIGF0IHRoZSBzdGF0aW9uIGlzIGRpZmZlcmVudGlhdGVkIHRvIGFcclxuLy8gbm9ybWFsaXplZCBzaWduZWQgdGlkZSBzaWduYWwgVCh0KSBpbiBbLTEsMV07IGFsb25nLWNoYW5uZWwgdGlkYWwgdmVsb2NpdHlcclxuLy8gaXMgdSh0KSA9IC11X21heMK3VCh0KSAocmlzaW5nIGxldmVsID0gZmxvb2QgPSB1cHN0cmVhbSA9IG5lZ2F0aXZlKS4gVGhpcyBpc1xyXG4vLyB0aGUgc3RhbmRpbmctd2F2ZSBhc3N1bXB0aW9uIOKAlCBgcGhhc2VfbGFnX21pbmAgc2hpZnRzIGl0IGZvciBwcm9ncmVzc2l2ZVxyXG4vLyByZWFjaGVzLCBhbmQgYHBoYXNlX3VuY2VydF9taW5gIGZlZWRzIHRoZSBlYXJsaWVzdC1jcmVkaWJsZSBlbnZlbG9wZSBydW4uXHJcbi8vIEFtcGxpdHVkZSBpcyBBVVRIT1JFRCAod2FybmVkKTogdGlkZXMgYXJlIGRldGVybWluaXN0aWMsIHRoZSBhbXBsaXR1ZGUgaXNcclxuLy8gdGhlIGNhbGlicmF0aW9uIGtub2IuXHJcblxyXG5jb25zdCBJV0xTX0FQSSA9IFwiaHR0cHM6Ly9hcGktaXdscy5kZm8tbXBvLmdjLmNhL2FwaS92MVwiO1xyXG5cclxuYXN5bmMgZnVuY3Rpb24gZmV0Y2hJd2xzVGlkYWxTZXJpZXModGlkYWxDZmcsIGFzT2YsIG1heEhvdXJzLCBsb2cpIHtcclxuICBjb25zdCBzdHMgPSBhd2FpdCBnZXRKc29uKGAke0lXTFNfQVBJfS9zdGF0aW9uc2AsIHtcclxuICAgIHBhcmFtczogeyBjb2RlOiB0aWRhbENmZy5zdGF0aW9uX2NvZGUgfSwgdGltZW91dE1zOiAzMDAwMCxcclxuICB9KTtcclxuICBpZiAoIUFycmF5LmlzQXJyYXkoc3RzKSB8fCAhc3RzLmxlbmd0aCkgdGhyb3cgbmV3IEVycm9yKGBJV0xTIHN0YXRpb24gJHt0aWRhbENmZy5zdGF0aW9uX2NvZGV9IG5vdCBmb3VuZGApO1xyXG4gIGNvbnN0IHN0ID0gc3RzWzBdO1xyXG4gIGNvbnN0IHQwTXMgPSBhc09mID8gRGF0ZS5wYXJzZShhc09mICsgXCJUMDA6MDA6MDBaXCIpIDogRGF0ZS5ub3coKTtcclxuICBjb25zdCBpc28gPSAobXMpID0+IG5ldyBEYXRlKG1zKS50b0lTT1N0cmluZygpLnJlcGxhY2UoL1xcLlxcZCtaLywgXCJaXCIpO1xyXG4gIGNvbnN0IHJhdyA9IGF3YWl0IGdldEpzb24oYCR7SVdMU19BUEl9L3N0YXRpb25zLyR7c3QuaWR9L2RhdGFgLCB7XHJcbiAgICBwYXJhbXM6IHtcclxuICAgICAgXCJ0aW1lLXNlcmllcy1jb2RlXCI6IFwid2xwXCIsXHJcbiAgICAgIGZyb206IGlzbyh0ME1zIC0gMyAqIDM2MDBlMyksXHJcbiAgICAgIHRvOiBpc28odDBNcyArICgyICogbWF4SG91cnMgKyAxMikgKiAzNjAwZTMpLFxyXG4gICAgfSxcclxuICAgIHRpbWVvdXRNczogNDUwMDAsXHJcbiAgfSk7XHJcbiAgaWYgKCFBcnJheS5pc0FycmF5KHJhdykgfHwgcmF3Lmxlbmd0aCA8IDIwKSB0aHJvdyBuZXcgRXJyb3IoXCJJV0xTIHdscCBzZXJpZXMgZW1wdHlcIik7XHJcblxyXG4gIC8vIHJlc2FtcGxlIHRvIDE1LW1pbiBidWNrZXRzLCBjZW50cmFsLWRpZmZlcmVuY2Ugc2xvcGUsIG5vcm1hbGl6ZSB0byBbLTEsMV1cclxuICBjb25zdCBCVUNLRVQgPSA5MDBlMztcclxuICBjb25zdCBidWNrZXRzID0gbmV3IE1hcCgpO1xyXG4gIGZvciAoY29uc3QgciBvZiByYXcpIHtcclxuICAgIGNvbnN0IHQgPSBEYXRlLnBhcnNlKHIuZXZlbnREYXRlKTtcclxuICAgIGNvbnN0IGsgPSBNYXRoLnJvdW5kKHQgLyBCVUNLRVQpO1xyXG4gICAgaWYgKCFidWNrZXRzLmhhcyhrKSkgYnVja2V0cy5zZXQoaywgTnVtYmVyKHIudmFsdWUpKTtcclxuICB9XHJcbiAgY29uc3Qga3MgPSBbLi4uYnVja2V0cy5rZXlzKCldLnNvcnQoKGEsIGIpID0+IGEgLSBiKTtcclxuICBjb25zdCBzbG9wZXMgPSBbXTtcclxuICBmb3IgKGxldCBpID0gMTsgaSA8IGtzLmxlbmd0aCAtIDE7IGkrKykge1xyXG4gICAgaWYgKGtzW2kgKyAxXSAtIGtzW2kgLSAxXSAhPT0gMikgY29udGludWU7IC8vIGdhcCDigJQgc2tpcFxyXG4gICAgc2xvcGVzLnB1c2goeyB0OiBrc1tpXSAqIEJVQ0tFVCwgczogKGJ1Y2tldHMuZ2V0KGtzW2kgKyAxXSkgLSBidWNrZXRzLmdldChrc1tpIC0gMV0pKSAvICgyICogOTAwKSB9KTtcclxuICB9XHJcbiAgaWYgKHNsb3Blcy5sZW5ndGggPCAxMCkgdGhyb3cgbmV3IEVycm9yKFwiSVdMUyBzZXJpZXMgdG9vIGdhcHB5IGZvciBzbG9wZVwiKTtcclxuICBjb25zdCBtYXhBYnMgPSBNYXRoLm1heCguLi5zbG9wZXMubWFwKCh4KSA9PiBNYXRoLmFicyh4LnMpKSk7XHJcbiAgaWYgKCEobWF4QWJzID4gMCkpIHRocm93IG5ldyBFcnJvcihcIklXTFMgc2VyaWVzIGlzIGZsYXRcIik7XHJcbiAgY29uc3QgbGFnTXMgPSAodGlkYWxDZmcucGhhc2VfbGFnX21pbiB8fCAwKSAqIDYwZTM7XHJcbiAgY29uc3QgdU1heCA9IHRpZGFsQ2ZnLnVfbWF4X21zO1xyXG4gIC8vIHNlcmllcyB2YWx1ZSA9IGFsb25nLWNoYW5uZWwgdGlkYWwgdmVsb2NpdHkgKCtkb3duc3RyZWFtKTsgVCh0KT1zbG9wZSh0K2xhZylcclxuICBjb25zdCBzZXJpZXMgPSBzbG9wZXMubWFwKCh4KSA9PiAoeyB0OiB4LnQgLSBsYWdNcywgdTogLXVNYXggKiAoeC5zIC8gbWF4QWJzKSwgdjogMCB9KSk7XHJcbiAgbG9nKGAgIHRpZGFsOiBJV0xTICR7dGlkYWxDZmcuc3RhdGlvbl9jb2RlfSAke3N0Lm9mZmljaWFsTmFtZX0g4oCUICR7c2VyaWVzLmxlbmd0aH0gcHRzLCB1X21heCAke3VNYXh9IG0vcywgbGFnICR7dGlkYWxDZmcucGhhc2VfbGFnX21pbiB8fCAwfSBtaW5gKTtcclxuICByZXR1cm4ge1xyXG4gICAgc2VyaWVzLFxyXG4gICAgdDBNcyxcclxuICAgIHN0YXRpb25fY29kZTogdGlkYWxDZmcuc3RhdGlvbl9jb2RlLFxyXG4gICAgc3RhdGlvbl9uYW1lOiB0aWRhbENmZy5zdGF0aW9uX25hbWUgfHwgc3Qub2ZmaWNpYWxOYW1lLFxyXG4gICAgdV9tYXhfbXM6IHVNYXgsXHJcbiAgICBwaGFzZV9sYWdfbWluOiB0aWRhbENmZy5waGFzZV9sYWdfbWluIHx8IDAsXHJcbiAgICBwaGFzZV91bmNlcnRfbWluOiB0aWRhbENmZy5waGFzZV91bmNlcnRfbWluID8/IDYwLFxyXG4gICAgZnJvbV9rbTogdGlkYWxDZmcuZnJvbV9rbSA/PyAwLFxyXG4gICAgc291cmNlOiB0aWRhbENmZy5wcm92aWRlciB8fCBcIml3bHMtd2xwLXNsb3BlXCIsXHJcbiAgICBub3RlOiB0aWRhbENmZy5ub3RlIHx8IG51bGwsXHJcbiAgfTtcclxufVxyXG5cclxuLyoqXHJcbiAqIDEtRCBsZWFkaW5nLWVkZ2UgZnJvbnQgdGhyb3VnaCB0aWRhbCByb3dzOiBzJyA9IHZOZXQocykgKyB1VGlkZSh0KSwgZmxvb3JlZFxyXG4gKiBhdCB0aGUgaGVhZCBvZiB0aWRlIChmbG9vZCBjYW4gcHVzaCB0aGUgZnJvbnQgYmFjaywgbm90IGFib3ZlIHRoZSB0aWRhbFxyXG4gKiB6b25lKS4gUmV0dXJucyBGSVJTVC1QQVNTQUdFIGhvdXJzIHBlciBkZiBpbmRleCAoSW5maW5pdHkgPSBuZXZlciByZWFjaGVkXHJcbiAqIHdpdGhpbiBtYXhIb3Vycykg4oCUIGZpcnN0LXBhc3NhZ2UgaXMgbW9ub3RvbmljIGluIGRpc3RhbmNlLCBzbyBob3VybHlcclxuICogbWFya2VycyBhbmQgc2l0ZSBFVEFzIHN0YXkgd2VsbC1kZWZpbmVkLiBFeHBvcnRlZCBmb3IgdW5pdCB0ZXN0cy5cclxuICpcclxuICogICB2TmV0QXQocyk6IG5ldCBkb3duc3RyZWFtIHZlbG9jaXR5IChtL3MpIGF0IHRyYWNlIGRpc3RhbmNlIHMgKG1ldGVycylcclxuICogICB1VGlkZUF0KGhyKTogYWxvbmctY2hhbm5lbCB0aWRhbCB2ZWxvY2l0eSAoK2Rvd25zdHJlYW0pIGF0IHNpbS1ob3VyIGhyXHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gdGlkYWxGcm9udFRpbWVzKGRmLCBpMCwgZW50cnlIciwgdk5ldEF0LCB1VGlkZUF0LCBtYXhIb3VycywgZHRTID0gMzAwKSB7XHJcbiAgY29uc3QgbiA9IGRmLmxlbmd0aDtcclxuICBjb25zdCB0aW1lcyA9IG5ldyBBcnJheShuKS5maWxsKG51bGwpO1xyXG4gIGNvbnN0IHNTdGFydCA9IGkwID4gMCA/IGRmW2kwIC0gMV0uY3VtX2Rpc3QgOiAwO1xyXG4gIGxldCBzID0gc1N0YXJ0O1xyXG4gIGxldCBqID0gaTA7XHJcbiAgY29uc3QgdEVuZCA9IG1heEhvdXJzICogMzYwMDtcclxuICBmb3IgKGxldCB0ID0gZW50cnlIciAqIDM2MDA7IHQgPD0gdEVuZCAmJiBqIDwgbjsgdCArPSBkdFMpIHtcclxuICAgIGNvbnN0IHYgPSB2TmV0QXQocykgKyB1VGlkZUF0KHQgLyAzNjAwKTtcclxuICAgIHMgPSBNYXRoLm1heChzU3RhcnQsIHMgKyB2ICogZHRTKTtcclxuICAgIHdoaWxlIChqIDwgbiAmJiBzID49IGRmW2pdLmN1bV9kaXN0KSB7IHRpbWVzW2pdID0gKHQgKyBkdFMpIC8gMzYwMDsgaisrOyB9XHJcbiAgfVxyXG4gIGZvciAobGV0IGsgPSBpMDsgayA8IG47IGsrKykgaWYgKHRpbWVzW2tdID09PSBudWxsKSB0aW1lc1trXSA9IEluZmluaXR5O1xyXG4gIHJldHVybiB0aW1lcztcclxufVxyXG5cclxuLyoqXHJcbiAqIENvcnJpZG9yLW1vZGUgZmV0Y2hUcmFjZURhdGE6IHJvd3MgKyB2aXJ0dWFsIGdhdWdlcyBmcm9tIGNvcnJpZG9yIGRvY3MuXHJcbiAqIE1pcnJvcnMgdGhlIFVTIHBhdGgncyBvdXRwdXQgc2hhcGUgZXhhY3RseSwgc28gY29tcHV0ZVRyYWNlIGlzIHVuY2hhbmdlZC5cclxuICovXHJcbmFzeW5jIGZ1bmN0aW9uIGZldGNoQ29ycmlkb3JUcmFjZURhdGEobGF0LCBsb24sIGNvcnIsIGFsbENvcnJpZG9ycywgY2ZnLCBsb2cpIHtcclxuICBjb25zdCBieUlkID0gbmV3IE1hcChhbGxDb3JyaWRvcnMubWFwKChjKSA9PiBbYy5pZCwgY10pKTtcclxuXHJcbiAgLy8gMS4gZG93bnN0cmVhbSBjaGFpbiwgY3ljbGUtZ3VhcmRlZFxyXG4gIGNvbnN0IGNoYWluID0gW2NvcnJdO1xyXG4gIGNvbnN0IHNlZW4gPSBuZXcgU2V0KFtjb3JyLmlkXSk7XHJcbiAgbGV0IGN1ciA9IGNvcnI7XHJcbiAgd2hpbGUgKGN1ci5jb250aW51ZXNfdG8gJiYgYnlJZC5oYXMoY3VyLmNvbnRpbnVlc190bykgJiYgIXNlZW4uaGFzKGN1ci5jb250aW51ZXNfdG8pKSB7XHJcbiAgICBjdXIgPSBieUlkLmdldChjdXIuY29udGludWVzX3RvKTtcclxuICAgIGNoYWluLnB1c2goY3VyKTtcclxuICAgIHNlZW4uYWRkKGN1ci5pZCk7XHJcbiAgfVxyXG5cclxuICAvLyAyLiBhc3NlbWJsZSBhdHRyaWJ1dGVkIHBvaW50czogY2xpY2sgLT4gY29ycmlkb3IgZW5kLCB0aGVuIGNoYWluZWRcclxuICAvLyAgICBjb3JyaWRvcnMgZnJvbSB0aGVpciBqb2luIHZlcnRleCwgYnJpZGdpbmcgZ2FwcyB3aXRoIGNvbm5lY3RvcnNcclxuICBjb25zdCB7IGlkeDogc3RhcnRJZHgsIGRpc3RNOiBzbmFwRGlzdE0gfSA9IG5lYXJlc3RDb3JyaWRvclZlcnRleChsYXQsIGxvbiwgY29ycik7XHJcbiAgY29uc3QgcHRzID0gW107XHJcbiAgY29uc3QgY29ycmlkb3JNZXRhID0gW107XHJcbiAgZm9yIChsZXQgY2kgPSAwOyBjaSA8IGNoYWluLmxlbmd0aDsgY2krKykge1xyXG4gICAgY29uc3QgYyA9IGNoYWluW2NpXTtcclxuICAgIGxldCBmcm9tSWR4O1xyXG4gICAgaWYgKGNpID09PSAwKSBmcm9tSWR4ID0gc3RhcnRJZHg7XHJcbiAgICBlbHNlIHtcclxuICAgICAgY29uc3QgcHJldiA9IHB0c1twdHMubGVuZ3RoIC0gMV07XHJcbiAgICAgIGNvbnN0IHsgaWR4LCBkaXN0TSB9ID0gbmVhcmVzdENvcnJpZG9yVmVydGV4KHByZXYubGF0LCBwcmV2LmxvbiwgYyk7XHJcbiAgICAgIGlmIChkaXN0TSA+IGNmZy5jb3JyaWRvckdhcE1heE0pIHtcclxuICAgICAgICBsb2coYCAgY29ycmlkb3IgY2hhaW4gc3RvcHM6ICR7Y2hhaW5bY2kgLSAxXS5pZH0gLT4gJHtjLmlkfSBnYXAgJHsoZGlzdE0gLyAxMDAwKS50b0ZpeGVkKDIpfSBrbSA+IG1heGApO1xyXG4gICAgICAgIGJyZWFrO1xyXG4gICAgICB9XHJcbiAgICAgIC8vIHN0cmFpZ2h0IGNvbm5lY3RvciB0aHJvdWdoIHRoZSBjb25mbHVlbmNlIGdhcCwgYXR0cmlidXRlZCB3aXRoIHRoZVxyXG4gICAgICAvLyBET1dOU1RSRUFNIGNvcnJpZG9yJ3MgaHlkcmF1bGljcyBhdCB0aGUgam9pbiAoaXQgaXMgdGhhdCByaXZlcidzIHdhdGVyKVxyXG4gICAgICBpZiAoZGlzdE0gPiAzMCkge1xyXG4gICAgICAgIGNvbnN0IGpvaW5LbSA9IGMuc3RhdGlvbl9rbVtpZHhdO1xyXG4gICAgICAgIGNvbnN0IFtqTG9uLCBqTGF0XSA9IGMudmVydGljZXNbaWR4XTtcclxuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChkaXN0TSAvIGNmZy5yZXNvbHV0aW9uTSkpO1xyXG4gICAgICAgIGZvciAobGV0IHMgPSAxOyBzIDw9IHN0ZXBzOyBzKyspIHtcclxuICAgICAgICAgIGNvbnN0IHQgPSBzIC8gc3RlcHM7XHJcbiAgICAgICAgICBwdHMucHVzaChjb3JyaWRvclBvaW50KGMsIHByZXYubG9uICsgKGpMb24gLSBwcmV2LmxvbikgKiB0LFxyXG4gICAgICAgICAgICBwcmV2LmxhdCArIChqTGF0IC0gcHJldi5sYXQpICogdCwgam9pbkttLCB0cnVlKSk7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGxvZyhgICBjb25uZWN0b3I6ICR7Y2hhaW5bY2kgLSAxXS5pZH0gLT4gJHtjLmlkfSAoJHtNYXRoLnJvdW5kKGRpc3RNKX0gbSwgJHtjLm5hbWV9IGh5ZHJhdWxpY3MpYCk7XHJcbiAgICAgIH1cclxuICAgICAgZnJvbUlkeCA9IGlkeDtcclxuICAgIH1cclxuICAgIGNvbnN0IGZpcnN0UHQgPSBwdHMubGVuZ3RoO1xyXG4gICAgZm9yIChsZXQgaSA9IGZyb21JZHg7IGkgPCBjLnZlcnRpY2VzLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgIHB0cy5wdXNoKGNvcnJpZG9yUG9pbnQoYywgYy52ZXJ0aWNlc1tpXVswXSwgYy52ZXJ0aWNlc1tpXVsxXSwgYy5zdGF0aW9uX2ttW2ldKSk7XHJcbiAgICB9XHJcbiAgICBjb3JyaWRvck1ldGEucHVzaCh7IGlkOiBjLmlkLCBuYW1lOiBjLm5hbWUsIGZyb21fa206IGMuc3RhdGlvbl9rbVtmcm9tSWR4XSwgZmlyc3RfcHQ6IGZpcnN0UHQgfSk7XHJcbiAgfVxyXG4gIGlmIChwdHMubGVuZ3RoIDwgMikgdGhyb3cgbmV3IEVycm9yKFwiY29ycmlkb3IgdHJhY2UgdG9vIHNob3J0XCIpO1xyXG5cclxuICAvLyBkb3duc2FtcGxlIHRvIGNmZy5yZXNvbHV0aW9uTSAoY29ycmlkb3IgdmVydGljZXMgYXJlIH41MCBtKVxyXG4gIGxldCBzYW1wbGVkID0gW3B0c1swXV07XHJcbiAgbGV0IGFjYyA9IDA7XHJcbiAgZm9yIChsZXQgaSA9IDE7IGkgPCBwdHMubGVuZ3RoOyBpKyspIHtcclxuICAgIGFjYyArPSBoYXZlcnNpbmVNKHB0c1tpIC0gMV0ubGF0LCBwdHNbaSAtIDFdLmxvbiwgcHRzW2ldLmxhdCwgcHRzW2ldLmxvbik7XHJcbiAgICBpZiAoYWNjID49IGNmZy5yZXNvbHV0aW9uTSB8fCBpID09PSBwdHMubGVuZ3RoIC0gMSkgeyBzYW1wbGVkLnB1c2gocHRzW2ldKTsgYWNjID0gMDsgfVxyXG4gIH1cclxuXHJcbiAgLy8gMy4gcm93cyDigJQgc2FtZSBzaGFwZS9kZXJpdmVkIGZpZWxkcyBhcyB0aGUgVVMgcGF0aFxyXG4gIGNvbnN0IHJvd3MgPSBzYW1wbGVkLm1hcCgocCkgPT4gKHsgLi4ucCB9KSk7XHJcbiAgY29uc3QgbiA9IHJvd3MubGVuZ3RoO1xyXG4gIHJvd3NbMF0uZGlzdGFuY2UgPSAwLjA7XHJcbiAgZm9yIChsZXQgaSA9IDE7IGkgPCBuOyBpKyspIHtcclxuICAgIHJvd3NbaV0uZGlzdGFuY2UgPSBoYXZlcnNpbmVNKHJvd3NbaSAtIDFdLmxhdCwgcm93c1tpIC0gMV0ubG9uLCByb3dzW2ldLmxhdCwgcm93c1tpXS5sb24pO1xyXG4gIH1cclxuICBsZXQgY3VtID0gMC4wO1xyXG4gIGZvciAoY29uc3QgciBvZiByb3dzKSB7IGN1bSArPSByLmRpc3RhbmNlOyByLmN1bV9kaXN0ID0gY3VtOyB9XHJcbiAgZm9yIChjb25zdCByIG9mIHJvd3MpIHtcclxuICAgIHIuZHJhaW5hZ2VfYXJlYV9zcW1pID0gci5kcmFpbmFnZV9hcmVhX2ttMiAqIDAuMzg2MTAyO1xyXG4gICAgci5mb3JtdWxhX3dpZHRoID0gZXN0aW1hdGVHZW9tZXRyeVBheXRvbihyLmRyYWluYWdlX2FyZWFfc3FtaSlbMF07XHJcbiAgICByLmJyYWlkZWQgPSBmYWxzZTtcclxuICAgIC8vIGF1dGhvcmVkIGNvcnJpZG9yIHdpZHRoIGlzIHRydXN0ZWQ6IG5vIEdMT1cgY2FwLCBidXQga2VlcCB0aGUgc2FtZVxyXG4gICAgLy8gNTEtcHQgdHJhaWxpbmcgc21vb3RoaW5nIHNvIGJyZWFrcG9pbnQgc3RlcHMgZG9uJ3Qga2luayB0aGUgdmVsb2NpdHlcclxuICAgIHIud2lkdGhfbSA9IHIuY29ycmlkb3Jfd2lkdGhfbTtcclxuICAgIHIud2lkdGhfZmluYWxfcmF3ID0gci5jb3JyaWRvcl93aWR0aF9tID4gMCA/IHIuY29ycmlkb3Jfd2lkdGhfbSA6IHIuZm9ybXVsYV93aWR0aDtcclxuICB9XHJcbiAge1xyXG4gICAgY29uc3QgVyA9IDUxO1xyXG4gICAgbGV0IHN1bSA9IDA7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG47IGkrKykge1xyXG4gICAgICBzdW0gKz0gcm93c1tpXS53aWR0aF9maW5hbF9yYXc7XHJcbiAgICAgIGlmIChpID49IFcpIHN1bSAtPSByb3dzW2kgLSBXXS53aWR0aF9maW5hbF9yYXc7XHJcbiAgICAgIHJvd3NbaV0ud2lkdGhfZmluYWwgPSBzdW0gLyBNYXRoLm1pbihpICsgMSwgVyk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyA0LiB2aXJ0dWFsIGdhdWdlczogZW50cnkgKyBleGl0IG9mIGVhY2ggY2hhaW5lZCBjb3JyaWRvciwgREEtcmF0aW9cclxuICAvLyAgICB0cmFuc2ZlcnJlZCBmcm9tIHRoYXQgY29ycmlkb3IncyBmbG93IHJlZmVyZW5jZS4gRmVlZHMgdGhlIHN0YW5kYXJkXHJcbiAgLy8gICAgREEtd2VpZ2h0ZWQgaW50ZXJwb2xhdGlvbiDigJQgZmxvdyBqdW1wcyBsYW5kIEFUIHRoZSBjb25mbHVlbmNlLlxyXG4gIGNvbnN0IENGU19QRVJfTTNTID0gTWF0aC5wb3coMy4yODEsIDMpO1xyXG4gIGNvbnN0IGdkID0gW107XHJcbiAgY29uc3QgY29ycmlkb3JXYXJuaW5ncyA9IFtdO1xyXG4gIGNvbnN0IGZsb3dOb3RlcyA9IFtdO1xyXG4gIGZvciAoY29uc3QgbWV0YSBvZiBjb3JyaWRvck1ldGEpIHtcclxuICAgIGNvbnN0IGMgPSBieUlkLmdldChtZXRhLmlkKTtcclxuICAgIGNvbnN0IGYgPSBhd2FpdCBjb3JyaWRvckZsb3coYywgY2ZnLmFzT2YsIGxvZyk7XHJcbiAgICBpZiAoIWYpIHtcclxuICAgICAgY29ycmlkb3JXYXJuaW5ncy5wdXNoKGAke2MubmFtZX06IG5vIGZsb3cgZGF0YSBhdmFpbGFibGUgKGdhdWdlIGZlZWQgZG93biwgbm8gZmFsbGJhY2spIOKAlCBmbG93IGFzc3VtZWQgZnJvbSBkcmFpbmFnZSBhcmVhIG9ubHkuYCk7XHJcbiAgICAgIGNvbnRpbnVlO1xyXG4gICAgfVxyXG4gICAgY29uc3QgZGFSZWZTcW1pID0gZi5kYUttMiAqIDAuMzg2MTAyO1xyXG4gICAgY29uc3QgY3Jvd3MgPSByb3dzLmZpbHRlcigocikgPT4gci5jb3JyaWRvcl9pZCA9PT0gbWV0YS5pZCAmJiByLmZ0eXBlID09PSBcIkNvcnJpZG9yXCIpO1xyXG4gICAgaWYgKCFjcm93cy5sZW5ndGgpIGNvbnRpbnVlO1xyXG4gICAgZm9yIChjb25zdCBhdCBvZiBbY3Jvd3NbMF0sIGNyb3dzW2Nyb3dzLmxlbmd0aCAtIDFdXSkge1xyXG4gICAgICBjb25zdCBkYVNxbWkgPSBhdC5kcmFpbmFnZV9hcmVhX3NxbWk7XHJcbiAgICAgIGlmICghKGRhU3FtaSA+IDApIHx8ICEoZGFSZWZTcW1pID4gMCkpIGNvbnRpbnVlO1xyXG4gICAgICBjb25zdCBxID0gZi5xTTNzICogQ0ZTX1BFUl9NM1MgKiAoZGFTcW1pIC8gZGFSZWZTcW1pKTtcclxuICAgICAgaWYgKGdkLnNvbWUoKGcpID0+IE1hdGguYWJzKGcudHJhY2VfZGlzdCAtIGF0LmN1bV9kaXN0KSA8IDEpKSBjb250aW51ZTtcclxuICAgICAgY29uc3QgW3csIGRlcF0gPSBlc3RpbWF0ZUdlb21ldHJ5UGF5dG9uKGRhU3FtaSk7XHJcbiAgICAgIGdkLnB1c2goe1xyXG4gICAgICAgIHN0YXRpb25faWQ6IGAke21ldGEuaWR9OiR7Zi5zb3VyY2V9YCxcclxuICAgICAgICBuYW1lOiBgJHtjLm5hbWV9ICgke2Yubm90ZSB8fCBmLnNvdXJjZX0pYCxcclxuICAgICAgICBsYXQ6IGF0LmxhdCwgbG9uOiBhdC5sb24sXHJcbiAgICAgICAgZGlzY2hhcmdlOiBxLCBkcmFpbmFnZV9hcmVhOiBkYVNxbWksXHJcbiAgICAgICAgcV9zb3VyY2U6IGYuc291cmNlLFxyXG4gICAgICAgIGFyZWE6IHcgKiBkZXAsIHRyYWNlX2Rpc3Q6IGF0LmN1bV9kaXN0LFxyXG4gICAgICB9KTtcclxuICAgIH1cclxuICAgIGlmIChmLnNvdXJjZSAhPT0gXCJlY2NjLWl2XCIpIHtcclxuICAgICAgY29ycmlkb3JXYXJuaW5ncy5wdXNoKFxyXG4gICAgICAgIGAke2MubmFtZX06IGZsb3cgaXMgYSBISVNUT1JJQ0FMIE1PTlRITFkgTUVESUFOICgke2Yubm90ZSB8fCBcImFyY2hpdmVkIHJlY29yZFwifSkg4oCUIE5PVCBsaXZlIGNvbmRpdGlvbnMuYCk7XHJcbiAgICB9XHJcbiAgICBmbG93Tm90ZXMucHVzaChgJHtjLm5hbWV9OiAke2YucU0zcy50b0ZpeGVkKDIpfSBtMy9zIGF0IHJlZiBEQSAke01hdGgucm91bmQoZi5kYUttMil9IGttMiAoJHtmLnNvdXJjZX0pYCk7XHJcbiAgICBmb3IgKGNvbnN0IHd0ZXh0IG9mIGMud2FybmluZ3MgfHwgW10pIHtcclxuICAgICAgaWYgKCFjb3JyaWRvcldhcm5pbmdzLmluY2x1ZGVzKHd0ZXh0KSkgY29ycmlkb3JXYXJuaW5ncy5wdXNoKHd0ZXh0KTtcclxuICAgIH1cclxuICB9XHJcbiAgZ2Quc29ydCgoYSwgYikgPT4gYS50cmFjZV9kaXN0IC0gYi50cmFjZV9kaXN0KTtcclxuICBmb3IgKGNvbnN0IGcgb2YgZ2QpIHtcclxuICAgIGxvZyhgICBjb3JyaWRvciBnYXVnZSAke2cuc3RhdGlvbl9pZC5wYWRFbmQoMjgpfSAke1N0cmluZyhNYXRoLnJvdW5kKGcuZGlzY2hhcmdlKSkucGFkU3RhcnQoOSl9IGNmcyBAICR7KGcudHJhY2VfZGlzdCAvIDEwMDApLnRvRml4ZWQoMSkucGFkU3RhcnQoNil9IGttICgke2cucV9zb3VyY2V9KWApO1xyXG4gIH1cclxuXHJcbiAgLy8gNS4gc2l0ZS9yZWNlcHRvciBmZWF0dXJlcyDigJQgaWRlbnRpY2FsIHRvIHRoZSBVUyBwYXRoXHJcbiAgY29uc3QgZmV0Y2hTZXRzID0gYXN5bmMgKHByb3ZpZGVycykgPT4gUHJvbWlzZS5hbGwoXHJcbiAgICAocHJvdmlkZXJzIHx8IFtdKS5tYXAoYXN5bmMgKHApID0+ICh7XHJcbiAgICAgIGJ1ZmZlcl9tOiBwLmJ1ZmZlcl9tID8/IDQwMCxcclxuICAgICAgZmVhdHM6IGF3YWl0IHAuZmV0Y2goKSxcclxuICAgIH0pKSxcclxuICApO1xyXG4gIGNvbnN0IFtzaXRlU2V0cywgcmVjZXB0b3JTZXRzXSA9IGF3YWl0IFByb21pc2UuYWxsKFxyXG4gICAgW2ZldGNoU2V0cyhjZmcuc2l0ZVByb3ZpZGVycyksIGZldGNoU2V0cyhjZmcucmVjZXB0b3JQcm92aWRlcnMpXSxcclxuICApO1xyXG5cclxuICBjb25zdCByaXZlck5hbWUgPSBjb3JyaWRvck1ldGEubWFwKChtKSA9PiBieUlkLmdldChtLmlkKS5uYW1lKS5qb2luKFwiIOKGkiBcIik7XHJcbiAgbG9nKGAgIGNvcnJpZG9yIHRyYWNlOiAke3JpdmVyTmFtZX0sICR7bn0gcG9pbnRzLCAkeyhyb3dzW24gLSAxXS5jdW1fZGlzdCAvIDEwMDApLnRvRml4ZWQoMSl9IGttLCAke2dkLmxlbmd0aH0gdmlydHVhbCBnYXVnZXNgKTtcclxuXHJcbiAgLy8gNi4gdGlkYWwgc2VyaWVzICh2MS44KSDigJQgZmlyc3QgY29ycmlkb3IgaW4gdGhlIGNoYWluIHdpdGggYSB0aWRhbCBibG9jay5cclxuICAvLyBGYWlsdXJlIGRlZ3JhZGVzIHRvIHN0ZWFkeSBuZXQtZHJpZnQgdGltaW5nIHdpdGggdGhlIGxlZ2FjeSB3YXJuaW5nLlxyXG4gIGxldCB0aWRhbCA9IG51bGw7XHJcbiAgY29uc3QgdGlkYWxDb3JyID0gY29ycmlkb3JNZXRhLm1hcCgobSkgPT4gYnlJZC5nZXQobS5pZCkpLmZpbmQoKGMpID0+IGMudGlkYWwgJiYgYy50aWRhbC5zdGF0aW9uX2NvZGUpO1xyXG4gIGlmICh0aWRhbENvcnIpIHtcclxuICAgIHRyeSB7XHJcbiAgICAgIHRpZGFsID0gYXdhaXQgZmV0Y2hJd2xzVGlkYWxTZXJpZXModGlkYWxDb3JyLnRpZGFsLCBjZmcuYXNPZiB8fCBudWxsLCBjZmcubWF4SG91cnMsIGxvZyk7XHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIGNvcnJpZG9yV2FybmluZ3MucHVzaChcclxuICAgICAgICBgVGlkZSBmZWVkIHVuYXZhaWxhYmxlICgke1N0cmluZyhlKS5zbGljZSgwLCA3MCl9KSDigJQgdGlkYWwgcmVhY2ggRVRBcyBhcmUgTkVULURSSUZUIE9OTFk7IGAgK1xyXG4gICAgICAgIGBmbG9vZCB0aWRlcyBjYW4gc3RhbGwgb3IgcmV2ZXJzZSB0cmFuc3BvcnQsIHRyZWF0IGFzIGJhbmRzIG9mIMKxIHNldmVyYWwgaG91cnMuYCk7XHJcbiAgICAgIGxvZyhgICB0aWRhbCBmZXRjaCBGQUlMRUQ6ICR7ZX1gKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJldHVybiB7XHJcbiAgICBsYXQsIGxvbiwgY29taWQ6IG51bGwsIHNuYXBOYW1lOiBjb3JyLm5hbWUsIHNuYXBEaXN0TSwgcml2ZXJOYW1lLFxyXG4gICAgcm93cywgZ2QsIHNpdGVTZXRzLCByZWNlcHRvclNldHMsIHRpZGFsLFxyXG4gICAgYXNPZjogY2ZnLmFzT2YgfHwgXCJsaXZlXCIsXHJcbiAgICBmZXRjaGVkQXQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcclxuICAgIGNvcnJpZG9yV2FybmluZ3MsXHJcbiAgICBjb3JyaWRvck1ldGE6IHtcclxuICAgICAgY2hhaW46IGNvcnJpZG9yTWV0YS5tYXAoKG0pID0+ICh7IGlkOiBtLmlkLCBmcm9tX2ttOiBNYXRoLnJvdW5kKG0uZnJvbV9rbSAqIDEwMCkgLyAxMDAgfSkpLFxyXG4gICAgICBmbG93OiBmbG93Tm90ZXMsXHJcbiAgICB9LFxyXG4gIH07XHJcbn1cclxuXHJcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gbWFpbiBtb2RlbFxyXG4vL1xyXG4vLyBTcGxpdCBpbnRvIHR3byBzdGFnZXMgc28gdGhlIGV4cGVuc2l2ZSBwYXJ0IGlzIGNhY2hlYWJsZTpcclxuLy8gICBmZXRjaFRyYWNlRGF0YShsYXQsIGxvbiwgY29uZmlnKSAg4oCUIEFMTCBuZXR3b3JrIEkvTzogdHJhY2UgZ2VvbWV0cnksIFZBQXMsXHJcbi8vICAgICB3aWR0aCBzYW1wbGluZywgZ2F1Z2VzICsgZmxvd3MsIHNpdGUvcmVjZXB0b3IgZmVhdHVyZXMuIFNhZmV0eSBmYWN0b3IsXHJcbi8vICAgICBtYXggaG91cnMgZXRjLiBkbyBOT1QgYWZmZWN0IHRoaXMgc3RhZ2UuXHJcbi8vICAgY29tcHV0ZVRyYWNlKGRhdGEsIGNvbmZpZykgICAgICAgIOKAlCBwdXJlIG1hdGg6IFEgaW50ZXJwLCBNYW5uaW5nIGRlcHRoLFxyXG4vLyAgICAgdmVsb2NpdHkgeCBzYWZldHksIGltcG91bmRtZW50LCB0cmF2ZWwgdGltZSwgaG91cmx5IG1hcmtlcnMsIHNpdGUgRVRBcy5cclxuLy8gICAgIERldGVybWluaXN0aWMgYW5kIHJlLXJ1bm5hYmxlIG9uIHRoZSBzYW1lIGRhdGEgKGZpZWxkcyBhcmUgb3ZlcndyaXR0ZW4sXHJcbi8vICAgICByb3dzIGFyZSBuZXZlciBzdHJ1Y3R1cmFsbHkgbXV0YXRlZCkuXHJcbi8vIHJ1blRyYWNlKCkgY29tcG9zZXMgdGhlIHR3byDigJQgaWRlbnRpY2FsIGJlaGF2aW9yIHRvIHRoZSBvcmlnaW5hbC5cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBmZXRjaFRyYWNlRGF0YShsYXQsIGxvbiwgY29uZmlnID0ge30pIHtcclxuICBjb25zdCBjZmcgPSB7IC4uLkRFRkFVTFRfQ09ORklHLCAuLi5jb25maWcgfTtcclxuICBjb25zdCBsb2cgPSBjZmcudmVyYm9zZSA/ICguLi5hKSA9PiBjb25zb2xlLmxvZyguLi5hKSA6ICgpID0+IHt9O1xyXG4gIGNvbnN0IHByb2dyZXNzID0gcHJvZ3Jlc3NGbihjZmcpO1xyXG4gIGNvbnN0IG5oZEhpdHMwID0gbmhkU3RhdGUubWlycm9ySGl0cztcclxuXHJcbiAgbG9nKGBmZXRjaFRyYWNlRGF0YSgke2xhdC50b0ZpeGVkKDQpfSwgJHtsb24udG9GaXhlZCg0KX0pICBhc09mPSR7Y2ZnLmFzT2YgfHwgXCJsaXZlXCJ9YCk7XHJcblxyXG4gIC8vIDAuIGNvcnJpZG9yIG1vZGUgKHYxLjYpOiBpZiB0aGUgY2xpY2sgbGFuZHMgb24gYSBjb25maWd1cmVkIGNvcnJpZG9yXHJcbiAgLy8gKENhbmFkaWFuIHJpdmVycyDigJQgbm8gTkxESS9OSERQbHVzL05XSVMgY292ZXJhZ2UpLCBydW4gb24gY29ycmlkb3IgZGF0YS5cclxuICBpZiAoY2ZnLmNvcnJpZG9ycyAmJiBjZmcuY29ycmlkb3JzLmxlbmd0aCkge1xyXG4gICAgcHJvZ3Jlc3MoXCJMb2FkaW5nIGNvcnJpZG9yIGZpbGVz4oCmXCIpO1xyXG4gICAgY29uc3QgZG9jcyA9IGF3YWl0IGxvYWRDb3JyaWRvcnMoY2ZnLmNvcnJpZG9ycywgbG9nKTtcclxuICAgIGxldCBiZXN0ID0gbnVsbDtcclxuICAgIGZvciAoY29uc3QgYyBvZiBkb2NzKSB7XHJcbiAgICAgIGNvbnN0IHsgZGlzdE0gfSA9IG5lYXJlc3RDb3JyaWRvclZlcnRleChsYXQsIGxvbiwgYyk7XHJcbiAgICAgIGlmIChkaXN0TSA8PSAoYy5zbmFwX20gfHwgNTAwKSAmJiAoIWJlc3QgfHwgZGlzdE0gPCBiZXN0LmRpc3RNKSkgYmVzdCA9IHsgYywgZGlzdE0gfTtcclxuICAgIH1cclxuICAgIGlmIChiZXN0KSB7XHJcbiAgICAgIGxvZyhgICBjb3JyaWRvciBtYXRjaDogJHtiZXN0LmMuaWR9ICgke01hdGgucm91bmQoYmVzdC5kaXN0TSl9IG0gZnJvbSBjZW50ZXJsaW5lKWApO1xyXG4gICAgICByZXR1cm4gZmV0Y2hDb3JyaWRvclRyYWNlRGF0YShsYXQsIGxvbiwgYmVzdC5jLCBkb2NzLCBjZmcsIGxvZyk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyAxLiB0cmFjZSBnZW9tZXRyeSAob25lIE5MREkgY2FsbCkgKyBWQUEgYmF0Y2ggam9pblxyXG4gIGNvbnN0IHJyID0gYWN0aXZlUmVyb3V0ZXMoY2ZnKTtcclxuICBwcm9ncmVzcyhcIkxvY2F0aW5nIHRoZSBuZWFyZXN0IHJlYWNoIChVU0dTIE5MREkgLyBnZW9zZXJ2ZXIp4oCmXCIpO1xyXG4gIGNvbnN0IFtjb21pZCwgc25hcE5hbWUsIHNuYXBELCBzbmFwQWx0XSA9IGF3YWl0IHNuYXBDb21pZChsYXQsIGxvbiwgY2ZnLm1pblN0cmVhbU9yZGVyLCB7XHJcbiAgICBwcmVmZXJNOiBjZmcuc25hcFByZWZlck0sIG1ldHJpYzogY2ZnLnNuYXBNZXRyaWMsIGxvZyxcclxuICAgIGJ5cGFzc2VkOiBuZXcgU2V0KHJyLmZsYXRNYXAoKHIpID0+IHIuZHJvcCkpLCByZXN0b3JlZDogbmV3IFNldChyci5mbGF0TWFwKChyKSA9PiByLmFkZCkpLFxyXG4gIH0pO1xyXG4gIGxvZyhgICBDT01JRCAke2NvbWlkfWAgKyAoc25hcE5hbWUgPyBgICgke3NuYXBOYW1lfSwgc25hcHBlZCAkeyhzbmFwRCAvIDEwMDApLnRvRml4ZWQoMil9IGttKWAgOiBcIlwiKSk7XHJcbiAgcHJvZ3Jlc3MoYFdhbGtpbmcgdGhlIGRvd25zdHJlYW0gbmV0d29yayBmcm9tICR7c25hcE5hbWUgfHwgXCJjb21pZCBcIiArIGNvbWlkfSAoVVNHUyBOTERJKeKApmApO1xyXG4gIGNvbnN0IGdlb21zID0gYXdhaXQgbmxkaURtRmxvd2xpbmVzKGNvbWlkLCBjZmcubWF4RGlzdGFuY2VLbSk7XHJcbiAgbG9nKGAgIE5MREkgRE0gZmxvd2xpbmVzOiAke2dlb21zLnNpemV9YCk7XHJcblxyXG4gIC8vIDFiLiBjaGFubmVsIHJlcm91dGVzICh2MS4xMikgLS0gZHJvcCB0aGUgd3JvbmcgY2hhbm5lbCBCRUZPUkUgdGhlIFZBQSBiYXRjaCwgZmV0Y2ggdGhlXHJcbiAgLy8gcmlnaHQgb25lJ3MgZ2VvbWV0cnkgKyBWQUFzIGluIHRoYXQgc2FtZSBiYXRjaCwgc3BsaWNlLCB0aGVuIGxldCBhc3NlbWJsZVRyYWNlIG9yZGVyIGJ5XHJcbiAgLy8gaHlkcm9zZXEuIEZhaWwtc2FmZTogYW55IGRvdWJ0IGFib3V0IG9yZGVyIG9yIGdlb21ldHJ5IHJlc3RvcmVzIHRoZSBNUiBtYWluIHBhdGguXHJcbiAgY29uc3QgcGVuZGluZyA9IFtdO1xyXG4gIGZvciAoY29uc3QgciBvZiBycikge1xyXG4gICAgY29uc3QgaGl0ID0gci5kcm9wLmZpbHRlcigoYykgPT4gZ2VvbXMuaGFzKGMpKTtcclxuICAgIGlmICghaGl0Lmxlbmd0aCkgY29udGludWU7ICAgICAgICAgICAgICAgICAgICAgICAvLyB0aGUgdHJhY2UgbmV2ZXIgZW50ZXJzIHRoaXMgYnlwYXNzXHJcbiAgICBpZiAoci5kcm9wLmluY2x1ZGVzKGNvbWlkKSkge1xyXG4gICAgICBsb2coYCAgcmVyb3V0ZSBza2lwcGVkOiAke3IubmFtZX0gLS0gc3RhcnQgY29taWQgJHtjb21pZH0gaXMgb24gdGhlIGJ5cGFzc2VkIHJlYWNoYCk7XHJcbiAgICAgIGNvbnRpbnVlO1xyXG4gICAgfVxyXG4gICAgY29uc3QgcmVtb3ZlZCA9IG5ldyBNYXAoaGl0Lm1hcCgoYykgPT4gW2MsIGdlb21zLmdldChjKV0pKTtcclxuICAgIGZvciAoY29uc3QgYyBvZiBoaXQpIGdlb21zLmRlbGV0ZShjKTtcclxuICAgIHBlbmRpbmcucHVzaCh7IHIsIHJlbW92ZWQsIGhpdCB9KTtcclxuICB9XHJcbiAgcHJvZ3Jlc3MoYEpvaW5pbmcgcmVhY2ggYXR0cmlidXRlcyBmb3IgJHtnZW9tcy5zaXplfSByZWFjaGVzIChVU0dTIGdlb3NlcnZlcinigKZgKTtcclxuICBjb25zdCB2YWEgPSBhd2FpdCB2YWFCYXRjaChbLi4uZ2VvbXMua2V5cygpLCAuLi5wZW5kaW5nLmZsYXRNYXAoKHApID0+IHAuci5hZGQpXSk7XHJcbiAgY29uc3QgcmVyb3V0ZXMgPSBbXTtcclxuICBmb3IgKGNvbnN0IHsgciwgcmVtb3ZlZCwgaGl0IH0gb2YgcGVuZGluZykge1xyXG4gICAgY29uc3QgaHMgPSAoYykgPT4gKHZhYS5nZXQoYykgJiYgdmFhLmdldChjKS5oeWRyb3NlcSAhPSBudWxsID8gdmFhLmdldChjKS5oeWRyb3NlcSA6IG51bGwpO1xyXG4gICAgY29uc3Qgb2tHZW9tID0gci5hZGQuZXZlcnkoKGMpID0+IHZhYS5nZXQoYykgJiYgdmFhLmdldChjKS5nZW9tICYmIHZhYS5nZXQoYykuZ2VvbS5sZW5ndGgpO1xyXG4gICAgY29uc3Qgb2tPcmRlciA9IHIuYWRkLmV2ZXJ5KChjKSA9PiBocyhjKSAhPT0gbnVsbFxyXG4gICAgICAmJiAoaHMoci5zcGxpdCkgPT09IG51bGwgfHwgaHMoYykgPCBocyhyLnNwbGl0KSlcclxuICAgICAgJiYgKGhzKHIucmVqb2luKSA9PT0gbnVsbCB8fCBocyhjKSA+IGhzKHIucmVqb2luKSkpO1xyXG4gICAgaWYgKCFva0dlb20gfHwgIW9rT3JkZXIpIHtcclxuICAgICAgZm9yIChjb25zdCBbYywgZ10gb2YgcmVtb3ZlZCkgZ2VvbXMuc2V0KGMsIGcpO1xyXG4gICAgICBsb2coYCAgcmVyb3V0ZSBOT1QgYXBwbGllZDogJHtyLm5hbWV9IC0tICR7b2tHZW9tID8gXCJoeWRyb3NlcSBvcmRlciBjaGVjayBmYWlsZWRcIiA6IFwiYWRkZWQgY29taWQgZ2VvbWV0cnkgbWlzc2luZ1wifTsgTVIgbWFpbiBwYXRoIGtlcHRgKTtcclxuICAgICAgY29udGludWU7XHJcbiAgICB9XHJcbiAgICBmb3IgKGNvbnN0IGMgb2Ygci5hZGQpIGdlb21zLnNldChjLCB2YWEuZ2V0KGMpLmdlb20pO1xyXG4gICAgcmVyb3V0ZXMucHVzaCh7IGlkOiByLmlkLCBuYW1lOiByLm5hbWUsIGRyb3BwZWQ6IGhpdC5sZW5ndGgsIGFkZGVkOiByLmFkZC5sZW5ndGggfSk7XHJcbiAgICBsb2coYCAgcmVyb3V0ZSBhcHBsaWVkOiAke3IubmFtZX0sIC0ke2hpdC5sZW5ndGh9IGNvbWlkcyArJHtyLmFkZC5sZW5ndGh9YCk7XHJcbiAgfVxyXG4gIGNvbnN0IFtwdHMsIHJpdmVyTmFtZV0gPSBhc3NlbWJsZVRyYWNlKGxhdCwgbG9uLCBnZW9tcywgdmFhLCBjZmcucmVzb2x1dGlvbk0sIGxvZyk7XHJcbiAgaWYgKHB0cy5sZW5ndGggPCAyKSB0aHJvdyBuZXcgRXJyb3IoXCJ0cmFjZSB0b28gc2hvcnRcIik7XHJcblxyXG4gIC8vIHBlci1wb2ludCBhcnJheXMgKG1pcnJvcnMgdGhlIERhdGFGcmFtZSlcclxuICBjb25zdCBuID0gcHRzLmxlbmd0aDtcclxuICBjb25zdCByb3dzID0gcHRzLm1hcCgocCkgPT4gKHsgLi4ucCB9KSk7XHJcbiAgcm93c1swXS5kaXN0YW5jZSA9IDAuMDtcclxuICBmb3IgKGxldCBpID0gMTsgaSA8IG47IGkrKykge1xyXG4gICAgcm93c1tpXS5kaXN0YW5jZSA9IGhhdmVyc2luZU0ocm93c1tpIC0gMV0ubGF0LCByb3dzW2kgLSAxXS5sb24sIHJvd3NbaV0ubGF0LCByb3dzW2ldLmxvbik7XHJcbiAgfVxyXG4gIGxldCBjdW0gPSAwLjA7XHJcbiAgZm9yIChjb25zdCByIG9mIHJvd3MpIHsgY3VtICs9IHIuZGlzdGFuY2U7IHIuY3VtX2Rpc3QgPSBjdW07IH1cclxuICBmb3IgKGNvbnN0IHIgb2Ygcm93cykgci5kcmFpbmFnZV9hcmVhX3NxbWkgPSByLmRyYWluYWdlX2FyZWFfa20yICogMC4zODYxMDI7XHJcblxyXG4gIC8vIDIuIHdpZHRoczogZm9ybXVsYSBiYXNlbGluZSwgb3B0aW9uYWwgb3ZlcnJpZGUgcHJvdmlkZXIsIDJ4IGNhcCwgYmFja3dhcmQgc21vb3RoaW5nXHJcbiAgZm9yIChjb25zdCByIG9mIHJvd3MpIHtcclxuICAgIHIuZm9ybXVsYV93aWR0aCA9IGVzdGltYXRlR2VvbWV0cnlQYXl0b24oci5kcmFpbmFnZV9hcmVhX3NxbWkpWzBdO1xyXG4gICAgci53aWR0aF9tID0gMC4wO1xyXG4gIH1cclxuICAvLyBicmFpZGVkLXJlYWNoIGZsYWc6IGFueSBOSERQbHVzIGRpdmVyZ2VuY2Ugd2l0aGluIH4xIGttICgxMCByb3dzKSDigJQgR0xPVyB3aWR0aHNcclxuICAvLyB0aGVyZSBtZWFzdXJlIHRvdGFsIHdldHRlZCB3aWR0aCBhY3Jvc3MgYmFycywgaW5mbGF0aW5nIEEgYW5kIGtpbGxpbmcgdmVsb2NpdHlcclxuICB7XHJcbiAgICBjb25zdCBXID0gMTA7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IG47IGkrKykge1xyXG4gICAgICBsZXQgYnJhaWRlZCA9IGZhbHNlO1xyXG4gICAgICBmb3IgKGxldCBrID0gTWF0aC5tYXgoMCwgaSAtIFcpOyBrIDw9IE1hdGgubWluKG4gLSAxLCBpICsgVyk7IGsrKykge1xyXG4gICAgICAgIGlmIChyb3dzW2tdLmRpdmVyZ2VuY2UgPiAwKSB7IGJyYWlkZWQgPSB0cnVlOyBicmVhazsgfVxyXG4gICAgICB9XHJcbiAgICAgIHJvd3NbaV0uYnJhaWRlZCA9IGJyYWlkZWQ7XHJcbiAgICB9XHJcbiAgICBjb25zdCBuYiA9IHJvd3MuZmlsdGVyKChyKSA9PiByLmJyYWlkZWQpLmxlbmd0aDtcclxuICAgIGlmIChuYikgbG9nKGAgIGJyYWlkZWQgZmxhZzogJHtuYn0vJHtufSB0cmFjZSBwb2ludHMgbmVhciBjaGFubmVsIGRpdmVyZ2VuY2VzIChHTE9XIG92ZXJyaWRlIGRpc2FibGVkIHRoZXJlKWApO1xyXG4gIH1cclxuXHJcbiAgaWYgKGNmZy53aWR0aFByb3ZpZGVyKSB7XHJcbiAgICBwcm9ncmVzcyhcIlNhbXBsaW5nIGNoYW5uZWwgd2lkdGhzICh3aWR0aCBvdmVycmlkZSBsYXllcinigKZcIik7XHJcbiAgICAvLyBIUiBOSERQbHVzSUQgIT0gTVIgY29taWQg4oCUIHNhbXBsZSBzcGF0aWFsbHksIGluIHdpbmRvd3M7IG5ldmVyIGxldCB0aGVcclxuICAgIC8vIG92ZXJyaWRlIGtpbGwgdGhlIHJ1biAoZGVncmFkZSB0byBmb3JtdWxhIHdpZHRocykuXHJcbiAgICBsZXQgbWlkcyA9IFtdO1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgU1RFUCA9IGNmZy53aWR0aFdpbmRvd1BvaW50cztcclxuICAgICAgY29uc3QgcGFkID0gMC4wMztcclxuICAgICAgZm9yIChsZXQgaTAgPSAwOyBpMCA8IG47IGkwICs9IFNURVApIHtcclxuICAgICAgICBjb25zdCB3aW4gPSByb3dzLnNsaWNlKGkwLCBpMCArIFNURVApO1xyXG4gICAgICAgIGNvbnN0IGVudiA9IHtcclxuICAgICAgICAgIHhtaW46IE1hdGgubWluKC4uLndpbi5tYXAoKHIpID0+IHIubG9uKSkgLSBwYWQsXHJcbiAgICAgICAgICB5bWluOiBNYXRoLm1pbiguLi53aW4ubWFwKChyKSA9PiByLmxhdCkpIC0gcGFkLFxyXG4gICAgICAgICAgeG1heDogTWF0aC5tYXgoLi4ud2luLm1hcCgocikgPT4gci5sb24pKSArIHBhZCxcclxuICAgICAgICAgIHltYXg6IE1hdGgubWF4KC4uLndpbi5tYXAoKHIpID0+IHIubGF0KSkgKyBwYWQsXHJcbiAgICAgICAgfTtcclxuICAgICAgICBjb25zdCBmZWF0cyA9IGF3YWl0IGNmZy53aWR0aFByb3ZpZGVyKGVudik7IC8vIFt7bGF0LCBsb24sIHdpZHRofV1cclxuICAgICAgICBtaWRzLnB1c2goLi4uZmVhdHMpO1xyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIGxvZyhgICBXSURUSCBPVkVSUklERSBGQUlMRUQgKCR7U3RyaW5nKGUpLnNsaWNlKDAsIDgwKX0pIC0gZmFsbGluZyBiYWNrIHRvIGZvcm11bGEgd2lkdGhzYCk7XHJcbiAgICAgIG1pZHMgPSBbXTtcclxuICAgIH1cclxuICAgIGlmIChtaWRzLmxlbmd0aCkge1xyXG4gICAgICBmb3IgKGNvbnN0IHIgb2Ygcm93cykge1xyXG4gICAgICAgIGlmIChyLmJyYWlkZWQpIHsgci53aWR0aF9tID0gMC4wOyBjb250aW51ZTsgfSAvLyBmb3JtdWxhIHdpZHRoIG9uIGJyYWlkZWQgcmVhY2hlc1xyXG4gICAgICAgIGxldCBiZXN0RCA9IEluZmluaXR5LCBiZXN0VyA9IDA7XHJcbiAgICAgICAgZm9yIChjb25zdCBtIG9mIG1pZHMpIHtcclxuICAgICAgICAgIGNvbnN0IGQgPSBoYXZlcnNpbmVNKHIubGF0LCByLmxvbiwgbS5sYXQsIG0ubG9uKTtcclxuICAgICAgICAgIGlmIChkIDwgYmVzdEQpIHsgYmVzdEQgPSBkOyBiZXN0VyA9IG0ud2lkdGggfHwgMDsgfVxyXG4gICAgICAgIH1cclxuICAgICAgICByLndpZHRoX20gPSBiZXN0RCA8PSBjZmcud2lkdGhTYW1wbGVSYWRpdXNNID8gYmVzdFcgOiAwLjA7XHJcbiAgICAgIH1cclxuICAgICAgY29uc3QgbWF0Y2hlZCA9IHJvd3MuZmlsdGVyKChyKSA9PiByLndpZHRoX20gPiAwKS5sZW5ndGg7XHJcbiAgICAgIGxvZyhgICBHTE9XIHNwYXRpYWwgc2FtcGxlOiAke21pZHMubGVuZ3RofSBIUiBzZWdtZW50cywgd2lkdGhzIG1hdGNoZWQgYXQgJHttYXRjaGVkfS8ke259IHRyYWNlIHBvaW50c2ApO1xyXG4gICAgfVxyXG4gIH1cclxuICBmb3IgKGNvbnN0IHIgb2Ygcm93cykge1xyXG4gICAgci53aWR0aF9maW5hbF9yYXcgPVxyXG4gICAgICByLndpZHRoX20gPiAwICYmIHIud2lkdGhfbSA8PSByLmZvcm11bGFfd2lkdGggKiAyLjAgPyByLndpZHRoX20gOiByLmZvcm11bGFfd2lkdGg7XHJcbiAgfVxyXG4gIC8vIHBhbmRhcyByb2xsaW5nKHdpbmRvdz01MSwgbWluX3BlcmlvZHM9MSkubWVhbigpIOKAlCB0cmFpbGluZyB3aW5kb3dcclxuICB7XHJcbiAgICBjb25zdCBXID0gNTE7XHJcbiAgICBsZXQgc3VtID0gMDtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbjsgaSsrKSB7XHJcbiAgICAgIHN1bSArPSByb3dzW2ldLndpZHRoX2ZpbmFsX3JhdztcclxuICAgICAgaWYgKGkgPj0gVykgc3VtIC09IHJvd3NbaSAtIFddLndpZHRoX2ZpbmFsX3JhdztcclxuICAgICAgcm93c1tpXS53aWR0aF9maW5hbCA9IHN1bSAvIE1hdGgubWluKGkgKyAxLCBXKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8vIDMuIGRpc2NoYXJnZSBpbnB1dHM6IE5MREkgZG93bnN0cmVhbSBnYXVnZXMgLT4gTldJUyBRICgrREEpLCBsb2NhdGVkIG9uIHRyYWNlXHJcbiAgcHJvZ3Jlc3MoXCJGaW5kaW5nIGRvd25zdHJlYW0gZ2F1Z2VzIChVU0dTIE5MREkp4oCmXCIpO1xyXG4gIC8vIHYxLjEyLjM6IHRoZSBnYXVnZSBsb29rdXAgaXMgbm90IGEgZGVwZW5kZW5jeS4gV2hlbiBOTERJJ3Mgbndpc3NpdGUgZW5kcG9pbnRcclxuICAvLyBpcyBkb3duL3Nsb3cgdGhlIHRyYWNlIGNvbnRpbnVlcyB3aXRoIG5vIGxpdmUgZ2F1Z2VzIC0+IHRoZSBFUk9NIG1vbnRobHlcclxuICAvLyBtb2RlbGVkLWZsb3cgcGF0aCBiZWxvdywgd2l0aCBhIHdhcm5pbmcsIGluc3RlYWQgb2YgZmFpbGluZyB0aGUgd2hvbGUgdHJhY2UuXHJcbiAgbGV0IGdhdWdlcyA9IFtdLCBnYXVnZU5vdGUgPSBudWxsO1xyXG4gIGNvbnN0IGdhdWdlQnVkZ2V0ID0geyB0aW1lb3V0TXM6IGNmZy5nYXVnZUxvb2t1cFRpbWVvdXRNcyB8fCAyNTAwMCwgdHJpZXM6IDIgfTtcclxuICB0cnkge1xyXG4gICAgZ2F1Z2VzID0gYXdhaXQgbmxkaUdhdWdlcyhjb21pZCwgY2ZnLm1heERpc3RhbmNlS20sIFwiRE1cIiwgZ2F1Z2VCdWRnZXQpO1xyXG4gIH0gY2F0Y2ggKGUpIHtcclxuICAgIGdhdWdlTm90ZSA9IFwiTGl2ZSBVU0dTIGdhdWdlIGxvb2t1cCB1bmF2YWlsYWJsZSAoTkxESSBub3QgcmVzcG9uZGluZykg4oCUIGZsb3cgaXMgTU9ERUxFRCBcIiArXHJcbiAgICAgIFwiKEVST00gbW9udGhseSAvIGRyYWluYWdlIGFyZWEpLCBub3QgZnJvbSBsaXZlIGdhdWdlcy4gUmUtcnVuIHdoZW4gVVNHUyByZWNvdmVycyBmb3IgYSBnYXVnZS1iYXNlZCB0cmFjZS5cIjtcclxuICAgIGxvZyhgICBETSBnYXVnZSBsb29rdXAgZmFpbGVkICgke1N0cmluZyhlKS5zbGljZSgwLCAxMDApfSkg4oCUIGNvbnRpbnVpbmcgV0lUSE9VVCBsaXZlIGdhdWdlc2ApO1xyXG4gIH1cclxuICAvLyB1cHN0cmVhbS1hbmNob3IgY2FuZGlkYXRlczogbmVhcmVzdCBVTSBnYXVnZXMgKGZpeGVzIHRoZSBkaXNjb250aW51aXR5IHdoZW5cclxuICAvLyB0aGUgY2xpY2sgaXMganVzdCBiZWxvdyBhIGdhdWdlIGFuZCBETSBuYXZpZ2F0aW9uIG5vIGxvbmdlciBzZWVzIGl0KVxyXG4gIGxldCB1cENhbmRzID0gW107XHJcbiAgaWYgKGNmZy51cHN0cmVhbUdhdWdlS20gPiAwICYmICFnYXVnZU5vdGUpIHsgICAvLyBzYW1lIHNlcnZpY2U6IHNraXAgaXQgd2hlbiBETSBqdXN0IGZhaWxlZFxyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgZG1JZHMgPSBuZXcgU2V0KGdhdWdlcy5tYXAoKGcpID0+IGcuc3RhdGlvbl9pZCkpO1xyXG4gICAgICB1cENhbmRzID0gKGF3YWl0IG5sZGlHYXVnZXMoY29taWQsIGNmZy51cHN0cmVhbUdhdWdlS20sIFwiVU1cIiwgZ2F1Z2VCdWRnZXQpKVxyXG4gICAgICAgIC5maWx0ZXIoKHUpID0+ICFkbUlkcy5oYXModS5zdGF0aW9uX2lkKSlcclxuICAgICAgICAubWFwKCh1KSA9PiAoeyAuLi51LCB1cHN0cmVhbV9tOiBoYXZlcnNpbmVNKGxhdCwgbG9uLCB1LmxhdCwgdS5sb24pIH0pKVxyXG4gICAgICAgIC5maWx0ZXIoKHUpID0+IHUudXBzdHJlYW1fbSA8PSBjZmcudXBzdHJlYW1HYXVnZUttICogMTAwMClcclxuICAgICAgICAuc29ydCgoYSwgYikgPT4gYS51cHN0cmVhbV9tIC0gYi51cHN0cmVhbV9tKTtcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgbG9nKGAgIFVNIGdhdWdlIGxvb2t1cCBmYWlsZWQgKCR7U3RyaW5nKGUpLnNsaWNlKDAsIDgwKX0pIOKAlCBubyB1cHN0cmVhbSBhbmNob3JgKTtcclxuICAgIH1cclxuICB9XHJcbiAgY29uc3QgYWxsSWRzID0gWy4uLm5ldyBTZXQoWy4uLmdhdWdlcywgLi4udXBDYW5kc10ubWFwKChnKSA9PiBnLnN0YXRpb25faWQpKV07XHJcbiAgcHJvZ3Jlc3MoYFJlYWRpbmcgbGl2ZSBmbG93cyBhdCAke2FsbElkcy5sZW5ndGh9IGdhdWdlKHMpIChVU0dTIE5XSVMp4oCmYCk7XHJcbiAgY29uc3QgZ2luZm8gPSBhd2FpdCBnYXVnZUluZm8oYWxsSWRzLCBjZmcuYXNPZiwgY2ZnLmdhdWdlU3RhdEZhbGxiYWNrKTtcclxuICBjb25zdCBnZCA9IFtdO1xyXG4gIGZvciAoY29uc3QgZyBvZiBnYXVnZXMpIHtcclxuICAgIGNvbnN0IGkgPSBnaW5mby5nZXQoZy5zdGF0aW9uX2lkKSB8fCB7fTtcclxuICAgIGlmIChpLmRpc2NoYXJnZSA9PT0gdW5kZWZpbmVkIHx8ICFpLmRyYWluYWdlX2FyZWEpIGNvbnRpbnVlO1xyXG4gICAgbGV0IGJlc3REID0gSW5maW5pdHksIGlkeCA9IDA7XHJcbiAgICBmb3IgKGxldCBrID0gMDsgayA8IG47IGsrKykge1xyXG4gICAgICBjb25zdCBkID0gaGF2ZXJzaW5lTShyb3dzW2tdLmxhdCwgcm93c1trXS5sb24sIGcubGF0LCBnLmxvbik7XHJcbiAgICAgIGlmIChkIDwgYmVzdEQpIHsgYmVzdEQgPSBkOyBpZHggPSBrOyB9XHJcbiAgICB9XHJcbiAgICBpZiAoYmVzdEQgPiA1MDAwKSBjb250aW51ZTsgLy8gZ2F1Z2Ugbm90IG9uIG91ciB0cmFjZSBjb3JyaWRvclxyXG4gICAgY29uc3QgW3csIGRlcF0gPSBlc3RpbWF0ZUdlb21ldHJ5UGF5dG9uKGkuZHJhaW5hZ2VfYXJlYSk7XHJcbiAgICBnZC5wdXNoKHtcclxuICAgICAgLi4uZywgZGlzY2hhcmdlOiBpLmRpc2NoYXJnZSwgZHJhaW5hZ2VfYXJlYTogaS5kcmFpbmFnZV9hcmVhLFxyXG4gICAgICBxX3NvdXJjZTogaS5xX3NvdXJjZSB8fCBcIml2XCIsXHJcbiAgICAgIGFyZWE6IHcgKiBkZXAsIHRyYWNlX2Rpc3Q6IHJvd3NbaWR4XS5jdW1fZGlzdCxcclxuICAgIH0pO1xyXG4gIH1cclxuICBnZC5zb3J0KChhLCBiKSA9PiBhLnRyYWNlX2Rpc3QgLSBiLnRyYWNlX2Rpc3QpO1xyXG4gIC8vIG1lZGlhbi1mbG93IGdhdWdlcyBhcmUgYSByZXNjdWUsIG5vdCBhIHN1cHBsZW1lbnQ6IHdpdGggQU5ZIGxpdmUgZ2F1Z2Ugb25cclxuICAvLyB0aGUgdHJhY2UsIGxpdmUtb25seSBpbnRlcnBvbGF0aW9uIGJlYXRzIHNwbGljaW5nIGEgaGlzdG9yaWNhbCBtZWRpYW4gaW50b1xyXG4gIC8vIHRoZSBwcm9maWxlIChtZWRpYW4gIT0gdG9kYXkncyBmbG93IGluIHJ1bm9mZiBvciBkcm91Z2h0KS4gVGhleSBlbmdhZ2VcclxuICAvLyBvbmx5IG9uIGEgZnVsbCBmZWVkIG91dGFnZSBvciBhIHByZS1JVi1lcmEgYXNPZiBkYXRlLlxyXG4gIGlmIChnZC5zb21lKChnKSA9PiBnLnFfc291cmNlID09PSBcIml2XCIpICYmIGdkLnNvbWUoKGcpID0+IGcucV9zb3VyY2UgPT09IFwic3RhdC1wNTBcIikpIHtcclxuICAgIGNvbnN0IGRyb3BwZWQgPSBnZC5maWx0ZXIoKGcpID0+IGcucV9zb3VyY2UgPT09IFwic3RhdC1wNTBcIikubWFwKChnKSA9PiBnLnN0YXRpb25faWQpO1xyXG4gICAgbG9nKGAgIG1lZGlhbi1mYWxsYmFjayBnYXVnZXMgc3VwcHJlc3NlZCAobGl2ZSBnYXVnZXMgYXZhaWxhYmxlKTogJHtkcm9wcGVkLmpvaW4oXCIsIFwiKX1gKTtcclxuICAgIGZvciAobGV0IGkgPSBnZC5sZW5ndGggLSAxOyBpID49IDA7IGktLSkgaWYgKGdkW2ldLnFfc291cmNlID09PSBcInN0YXQtcDUwXCIpIGdkLnNwbGljZShpLCAxKTtcclxuICB9XHJcbiAgY29uc3Qgc3BpbGxEYVNxbWkgPSByb3dzWzBdLmRyYWluYWdlX2FyZWFfc3FtaTtcclxuICBmb3IgKGNvbnN0IHUgb2YgdXBDYW5kcykge1xyXG4gICAgY29uc3QgaSA9IGdpbmZvLmdldCh1LnN0YXRpb25faWQpIHx8IHt9O1xyXG4gICAgaWYgKGkuZGlzY2hhcmdlID09PSB1bmRlZmluZWQgfHwgIWkuZHJhaW5hZ2VfYXJlYSkgY29udGludWU7XHJcbiAgICAvLyBzYW1lIHJlc2N1ZS1vbmx5IHJ1bGUgZm9yIHRoZSB1cHN0cmVhbSBhbmNob3I6IG5vIG1lZGlhbiBhbmNob3JzIHdoZW5cclxuICAgIC8vIGxpdmUgZ2F1Z2VzIGFyZSBvbiB0aGUgdHJhY2VcclxuICAgIGlmICgoaS5xX3NvdXJjZSB8fCBcIml2XCIpID09PSBcInN0YXQtcDUwXCIgJiYgZ2Quc29tZSgoZykgPT4gZy5xX3NvdXJjZSA9PT0gXCJpdlwiKSkgY29udGludWU7XHJcbiAgICBpZiAobWVyZ2VVcHN0cmVhbUFuY2hvcihnZCwgeyAuLi51LCBkaXNjaGFyZ2U6IGkuZGlzY2hhcmdlLCBkcmFpbmFnZV9hcmVhOiBpLmRyYWluYWdlX2FyZWEsIHFfc291cmNlOiBpLnFfc291cmNlIHx8IFwiaXZcIiB9LCBzcGlsbERhU3FtaSkpIHtcclxuICAgICAgbG9nKFxyXG4gICAgICAgIGAgIHVwc3RyZWFtIGFuY2hvciAke3Uuc3RhdGlvbl9pZH0gJHt1Lm5hbWUuc2xpY2UoMCwgMzApfTogJHtNYXRoLnJvdW5kKGkuZGlzY2hhcmdlKX0gY2ZzIGAgK1xyXG4gICAgICAgIGBAICR7KHUudXBzdHJlYW1fbSAvIDEwMDApLnRvRml4ZWQoMSl9IGttIHVwc3RyZWFtIC0+ICR7TWF0aC5yb3VuZChpLmRpc2NoYXJnZSAqIChzcGlsbERhU3FtaSAvIGkuZHJhaW5hZ2VfYXJlYSkpfSBjZnMgYCArXHJcbiAgICAgICAgYGF0IHNwaWxsIHBvaW50IChEQSB4JHsoc3BpbGxEYVNxbWkgLyBpLmRyYWluYWdlX2FyZWEpLnRvRml4ZWQoMil9KWAsXHJcbiAgICAgICk7XHJcbiAgICAgIGJyZWFrO1xyXG4gICAgfVxyXG4gICAgLy8gYW4gb24tdHJhY2UgZ2F1Z2UgbmVhciB0aGUgc3RhcnQgYWxyZWFkeSBhbmNob3JzIHRoZSBib3VuZGFyeSDigJQgc3RvcCBsb29raW5nXHJcbiAgICBpZiAoZ2Quc29tZSgoZykgPT4gIWcudXBzdHJlYW1fYW5jaG9yICYmIGcudHJhY2VfZGlzdCA8PSA1MDApKSBicmVhaztcclxuICB9XHJcbiAgZm9yIChjb25zdCBnIG9mIGdkKSB7XHJcbiAgICBsb2coYCAgZ2F1Z2UgJHtnLnN0YXRpb25faWR9ICR7Zy5uYW1lLnNsaWNlKDAsIDM4KS5wYWRFbmQoMzgpfSAke1N0cmluZyhNYXRoLnJvdW5kKGcuZGlzY2hhcmdlKSkucGFkU3RhcnQoOCl9IGNmcyBAICR7KGcudHJhY2VfZGlzdCAvIDEwMDApLnRvRml4ZWQoMSkucGFkU3RhcnQoNil9IGttJHtnLnVwc3RyZWFtX2FuY2hvciA/IFwiICh1cHN0cmVhbSBhbmNob3IpXCIgOiBcIlwifSR7Zy5xX3NvdXJjZSA9PT0gXCJzdGF0LXA1MFwiID8gXCIgKE1FRElBTiBmYWxsYmFjaylcIiA6IFwiXCJ9YCk7XHJcbiAgfVxyXG5cclxuICAvLyA0LiBzaXRlL3JlY2VwdG9yIGZlYXR1cmVzIChmZXRjaGVkIGluIHBhcmFsbGVsOyBqb2luZWQgaW4gY29tcHV0ZVRyYWNlKVxyXG4gIHByb2dyZXNzKFwiTG9hZGluZyBzdHJhdGVneSBzaXRlcyBhbmQgcmVjZXB0b3Jz4oCmXCIpO1xyXG4gIGNvbnN0IGZldGNoU2V0cyA9IGFzeW5jIChwcm92aWRlcnMpID0+IFByb21pc2UuYWxsKFxyXG4gICAgKHByb3ZpZGVycyB8fCBbXSkubWFwKGFzeW5jIChwKSA9PiAoe1xyXG4gICAgICBidWZmZXJfbTogcC5idWZmZXJfbSA/PyA0MDAsXHJcbiAgICAgIGZlYXRzOiBhd2FpdCBwLmZldGNoKCksIC8vIFt7bmFtZSwgbGF0LCBsb24sIC4uLmV4dHJhfV1cclxuICAgIH0pKSxcclxuICApO1xyXG4gIGNvbnN0IFtzaXRlU2V0cywgcmVjZXB0b3JTZXRzXSA9IGF3YWl0IFByb21pc2UuYWxsKFxyXG4gICAgW2ZldGNoU2V0cyhjZmcuc2l0ZVByb3ZpZGVycyksIGZldGNoU2V0cyhjZmcucmVjZXB0b3JQcm92aWRlcnMpXSxcclxuICApO1xyXG5cclxuICAvLyB2MS45IGNvYXN0YWwgaGFuZG9mZjogd2hlbiB0aGUgZmxvd2xpbmUgbmV0d29yayBlbmRzIHNob3J0IG9mIHRoZVxyXG4gIC8vIHJlcXVlc3RlZCBkaXN0YW5jZSAoYSByaXZlciByZWFjaGluZyB0aWRld2F0ZXIpLCBwcm9iZSB0aGUgdGVybWluYWwgcG9pbnRcclxuICAvLyBhZ2FpbnN0IHRoZSBOSEQgd2F0ZXJib2R5IHNlcnZpY2Ugc28gY29tcHV0ZVRyYWNlIGNhbiBzZWVkIGEgY29hc3RhbFxyXG4gIC8vIG9wZW4td2F0ZXIgY29udGludWF0aW9uIChtaXJyb3JzIHRoZSByZXNlcnZvaXIgaW1wb3VuZG1lbnQgc3RvcCkuXHJcbiAgLy8gdjEuMTA6IGFsc28gYXJtcyBmb3IgdGVybWluYWwgTEFLRVMgKEdyZWF0IExha2VzIGFyZSBMYWtlUG9uZCAzOTAsIEdyZWF0XHJcbiAgLy8gU2FsdCBMYWtlIGNsYXNzIHRvbykgYW5kIGxhcmdlIHJpdmVyLUFyZWEgZXN0dWFyaWVzIChTdC4gTG91aXMgQmF5IDQ2MCkuXHJcbiAgbGV0IHRlcm1pbmFsV2F0ZXIgPSBudWxsO1xyXG4gIHRyeSB7XHJcbiAgICBjb25zdCBsYXN0ID0gcm93c1tyb3dzLmxlbmd0aCAtIDFdO1xyXG4gICAgY29uc3QgdG90YWxLbSA9IGxhc3QgPyBsYXN0LmN1bV9kaXN0IC8gMTAwMCA6IDA7XHJcbiAgICBpZiAobGFzdCAmJiB0b3RhbEttIDwgY2ZnLm1heERpc3RhbmNlS20gKiAwLjk1KSB7XHJcbiAgICAgIHByb2dyZXNzKFwiQ2hlY2tpbmcgZm9yIG9wZW4gd2F0ZXIgYXQgdGhlIGVuZCBvZiB0aGUgdHJhY2UgKFVTR1MgTkhEKeKAplwiKTtcclxuICAgICAgY29uc3Qgb3cgPSB7IC4uLkRFRkFVTFRfT1BFTldBVEVSLCAuLi4oY29uZmlnLm9wZW5XYXRlciB8fCB7fSkgfTtcclxuICAgICAgY29uc3QgYWNjZXB0cyA9ICh3YikgPT4gYWNjZXB0c09wZW5XYXRlcih3Yiwgb3cpO1xyXG4gICAgICBsZXQgd2IgPSBhd2FpdCBxdWVyeVdhdGVyYm9keShsYXN0LmxhdCwgbGFzdC5sb24sIGNvbmZpZyk7XHJcbiAgICAgIGlmICghYWNjZXB0cyh3YikpIHtcclxuICAgICAgICAvLyByaXZlciBtb3V0aHMgb2Z0ZW4gc3RvcCBhIGhhaXIgc2hvcnQgb2YgdGhlIGVzdHVhcnkgcG9seWdvbiAtIHByb2JlXHJcbiAgICAgICAgLy8gfjQwMCBtIGZ1cnRoZXIgYWxvbmcgdGhlIGZpbmFsIHNlZ21lbnQgYmVhcmluZ1xyXG4gICAgICAgIGNvbnN0IHByZXYgPSByb3dzW01hdGgubWF4KDAsIHJvd3MubGVuZ3RoIC0gMildO1xyXG4gICAgICAgIGNvbnN0IGRMYXQgPSBsYXN0LmxhdCAtIHByZXYubGF0LCBkTG9uID0gbGFzdC5sb24gLSBwcmV2LmxvbjtcclxuICAgICAgICBjb25zdCBub3JtID0gTWF0aC5oeXBvdChkTGF0LCBkTG9uKSB8fCAxO1xyXG4gICAgICAgIHdiID0gYXdhaXQgcXVlcnlXYXRlcmJvZHkobGFzdC5sYXQgKyAoZExhdCAvIG5vcm0pICogMC4wMDQsIGxhc3QubG9uICsgKGRMb24gLyBub3JtKSAqIDAuMDA0LCBjb25maWcpO1xyXG4gICAgICB9XHJcbiAgICAgIGlmICghYWNjZXB0cyh3YikpIHtcclxuICAgICAgICAvLyBkZWx0YS9tdWRmbGF0IGdhcCAoZS5nLiBOb29rc2FjayAtPiBCZWxsaW5naGFtIEJheSk6IHRoZSBuZXR3b3JrIGNhblxyXG4gICAgICAgIC8vIGVuZCBhIGZldyBrbSBzaG9ydCBvZiB0aGUgbWFyaW5lIHBvbHlnb24g4oCUIHNlYXJjaCB0aGUgYXJlYSBpbnN0ZWFkLlxyXG4gICAgICAgIC8vIE1hcmluZSBnYXBzIHNwYW4ga20gb2YgZmxhdHM7IGEgTk9OLW1hcmluZSBoaXQgdGhpcyBmYXIgZnJvbSBhIHRydWVcclxuICAgICAgICAvLyBkZWFkLWVuZCBpcyBtb3JlIGxpa2VseSBhIGRhdGEgZ2FwIHRoYW4gYSBtb3V0aCwgc28gY2FwIGl0IGF0IDEga20uXHJcbiAgICAgICAgd2IgPSBhd2FpdCBxdWVyeU9wZW5XYXRlck5lYXIobGFzdC5sYXQsIGxhc3QubG9uLCBjb25maWcpO1xyXG4gICAgICAgIGlmICh3YiAmJiAhaXNDb2FzdGFsQm9keSh3YikgJiYgKHdiLmdhcF9tIHx8IDApID4gMTAwMCkgd2IgPSBudWxsO1xyXG4gICAgICB9XHJcbiAgICAgIGlmIChhY2NlcHRzKHdiKSkge1xyXG4gICAgICAgIHRlcm1pbmFsV2F0ZXIgPSB3YjtcclxuICAgICAgICBsb2coYCAgdGVybWluYWwgb3BlbiB3YXRlcjogJHt3Yi5uYW1lIHx8IFwiZXN0dWFyeS9zZWFcIn0gYXQgJHt0b3RhbEttLnRvRml4ZWQoMSl9IGttYCArXHJcbiAgICAgICAgICBgJHt3Yi5nYXBfbSA/IGAgKH4ke3diLmdhcF9tfSBtIGFjcm9zcyB1bm5ldHdvcmtlZCBmbGF0cylgIDogXCJcIn0gKG9wZW4td2F0ZXIgY29udGludWF0aW9uIGFybWVkKWApO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfSBjYXRjaCAoZSkgeyBsb2coYCAgdGVybWluYWwgb3Blbi13YXRlciBwcm9iZSBmYWlsZWQgKCR7U3RyaW5nKGUpLnNsaWNlKDAsIDYwKX0pIC0gdHJhY2UgdW5hZmZlY3RlZGApOyB9XHJcblxyXG4gIHJldHVybiB7XHJcbiAgICBsYXQsIGxvbiwgY29taWQsIHNuYXBOYW1lLCBzbmFwRGlzdE06IHNuYXBELCBzbmFwQWx0OiBzbmFwQWx0IHx8IG51bGwsIHJpdmVyTmFtZSxcclxuICAgIHJvd3MsIGdkLCBzaXRlU2V0cywgcmVjZXB0b3JTZXRzLCB0ZXJtaW5hbFdhdGVyLCByZXJvdXRlcyxcclxuICAgIG5oZF9taXJyb3Jfbm90ZTogbmhkTWlycm9yTm90ZShuaGRIaXRzMCksXHJcbiAgICBnYXVnZV9ub3RlOiBnYXVnZU5vdGUsXHJcbiAgICBhc09mOiBjZmcuYXNPZiB8fCBcImxpdmVcIixcclxuICAgIGZldGNoZWRBdDogbmV3IERhdGUoKS50b0lTT1N0cmluZygpLFxyXG4gIH07XHJcbn1cclxuXHJcbi8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gSm9ic29uIChVU0dTIFdSSVIgOTYtNDAxMylcclxuLy9cclxuLy8gRHllLXRyYWNlciByZWdyZXNzaW9ucyBmcm9tIH45ODAgc3VicmVhY2hlcyAvIH45MCBVUyByaXZlcnMuIFVuaXRzOiBEYSBtXjIsXHJcbi8vIFEgJiBRYSBtXjMvcywgUyBkaW1lbnNpb25sZXNzLCB2ZWxvY2l0aWVzIG0vcy4gRXEgMTIvMTMgKHdpdGggc2xvcGUpIG9yXHJcbi8vIDE0LzE1ICh3aXRob3V0KS4gTGVhZGluZyBlZGdlIFRsID0gMC44OTAgeCBUcCAoZXEgMTgpLiBQYXNzYWdlOiB1bml0LXBlYWtcclxuLy8gY29uY2VudHJhdGlvbiBDdXAgPSA4NTcgeCBUcF4tMC43NjAgeCBRJ2FeLTAuMDc5IChUcCBob3VycywgZXEgNyksIGFuZFxyXG4vLyBUZDEwID0gMmU2IC8gQ3VwIHNlY29uZHMgKGVxIDE5KSA9IGxlYWRpbmcgZWRnZSAtPiAxMCUtb2YtcGVhayB0cmFpbGluZy5cclxuZXhwb3J0IGZ1bmN0aW9uIGpvYnNvblZlbG9jaXRpZXMoZGFNMiwgUW0zcywgUWFNM3MsIHNsb3BlKSB7XHJcbiAgaWYgKCEoZGFNMiA+IDApIHx8ICEoUW0zcyA+IDApIHx8ICEoUWFNM3MgPiAwKSkgcmV0dXJuIG51bGw7XHJcbiAgY29uc3QgZyA9IDkuODtcclxuICBjb25zdCBEcCA9IChNYXRoLnBvdyhkYU0yLCAxLjI1KSAqIE1hdGguc3FydChnKSkgLyBRYU0zczsgLy8gRCdhLCBlcSAxMFxyXG4gIGNvbnN0IFFwID0gUW0zcyAvIFFhTTNzOyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gUSdhLCBlcSAxMVxyXG4gIGNvbnN0IHFPdmVyRGEgPSBRbTNzIC8gZGFNMjtcclxuICBsZXQgdnAsIHZtcDtcclxuICBpZiAoc2xvcGUgPiAwLjAwMDAxKSB7XHJcbiAgICBjb25zdCBYID0gTWF0aC5wb3coRHAsIDAuOTE5KSAqIE1hdGgucG93KFFwLCAtMC40NjkpICogTWF0aC5wb3coc2xvcGUsIDAuMTU5KSAqIHFPdmVyRGE7XHJcbiAgICB2cCA9IDAuMDk0ICsgMC4wMTQzICogWDsgICAvLyBlcSAxMlxyXG4gICAgdm1wID0gMC4yNSArIDAuMDIgKiBYOyAgICAgLy8gZXEgMTMgKDk5JSBlbnZlbG9wZSDigJQgZmFzdGVzdCBwcm9iYWJsZSlcclxuICB9IGVsc2Uge1xyXG4gICAgY29uc3QgWCA9IE1hdGgucG93KERwLCAwLjgyMSkgKiBNYXRoLnBvdyhRcCwgLTAuNDY1KSAqIHFPdmVyRGE7XHJcbiAgICB2cCA9IDAuMDIwICsgMC4wNTEgKiBYOyAgICAvLyBlcSAxNFxyXG4gICAgdm1wID0gMC4yICsgMC4wOTMgKiBYOyAgICAgLy8gZXEgMTVcclxuICB9XHJcbiAgcmV0dXJuIHsgdnAsIHZtcCwgcVByaW1lOiBRcCB9O1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gam9ic29uUGFzc2FnZUhvdXJzKHRwSG91cnMsIHFQcmltZSkge1xyXG4gIC8vIGVxIDcgKyBlcSAxOTogZHVyYXRpb24gZnJvbSBsZWFkaW5nIGVkZ2UgdG8gMTAlLW9mLXBlYWsgdHJhaWxpbmcgZWRnZVxyXG4gIGlmICghKHRwSG91cnMgPiAwKSB8fCAhKHFQcmltZSA+IDApKSByZXR1cm4gbnVsbDtcclxuICBjb25zdCBjdXAgPSA4NTcgKiBNYXRoLnBvdyh0cEhvdXJzLCAtMC43NjApICogTWF0aC5wb3cocVByaW1lLCAtMC4wNzkpOyAvLyBzXi0xXHJcbiAgcmV0dXJuIDJlNiAvIGN1cCAvIDM2MDA7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBFUk9NIFFhIHNhbml0aXphdGlvbiAodjEuMTIpLiBFUk9NIGZsb3cgKHFlX21hLCBxZV8wMS4uMTIpIGlzIGRpdmVyZ2VuY2Utcm91dGVkIHdoaWxlXHJcbiAqIHRvdGRhc3FrbSBpcyBub3Q6IGEgbWlub3ItcGF0aCBzaWRlIGNoYW5uZWwgY2FycmllcyB0aGUgZnVsbCBtYWluLXN0ZW0gZHJhaW5hZ2UgYXJlYSB3aXRoXHJcbiAqIH4xJSBvZiB0aGUgZmxvdy4gSm9ic29uJ3MgdmVsb2NpdHkgdXNlcyBEYV4xLjI1L1FhLCBzbyB0aGF0IHJvdyBydW5zIH44eCB0b28gZmFzdDsgdGhlXHJcbiAqIG5vLWdhdWdlIEVST00gUSBwYXRoIGhhcyB0aGUgc2FtZSBkZWZlY3QgaW52ZXJ0ZWQgKFEgMTAweCBsb3cgLT4gZmFyIHRvbyBzbG93KS4gU3BlY2lmaWNcclxuICogZmxvdyAoY2ZzIHBlciBrbTIpIGFsb25nIG9uZSBkb3duc3RyZWFtIHBhdGggY2Fubm90IGxlZ2l0aW1hdGVseSBkcm9wIDV4IGJldHdlZW4gcm93cywgc29cclxuICogcm93cyBiZWxvdyBgbWluUmF0aW9gIHggdGhlIHRyYWNlIG1lZGlhbiAobWVkaWFuIG92ZXIgbWFpbi1wYXRoIHJvd3MpIGdldCBRYSA6PSBtZWRpYW4geCBEQVxyXG4gKiBhbmQgdGhlaXIgbW9udGhseSBFUk9NIHNjYWxlZCBieSB0aGUgc2FtZSBmYWN0b3IuIFJhdyBxZV9tYSAvIHFlX21vbnRobHkgYXJlIG5ldmVyXHJcbiAqIG92ZXJ3cml0dGVuIChjb21wdXRlVHJhY2UgbXVzdCBzdGF5IGlkZW1wb3RlbnQgb24gY2FjaGVkIGRhdGEpOyByZXN1bHRzIGxhbmQgaW4gcWFfY2ZzLFxyXG4gKiBxZV9tb250aF9jZnMsIHFhX3Nhbml0aXplZC4gUm93cyB3aXRoIERBIGJ1dCBubyBFUk9NIGF0IGFsbCBhcmUgZmlsbGVkIHRoZSBzYW1lIHdheS5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBzYW5pdGl6ZUVyb21RYShyb3dzLCBtb250aCwgbWluUmF0aW8gPSAwLjIsIGxvZyA9ICgpID0+IHt9KSB7XHJcbiAgY29uc3Qgc3BlYyA9IChyKSA9PiAoci5xZV9tYSA+IDAgJiYgci5kcmFpbmFnZV9hcmVhX2ttMiA+IDAgPyByLnFlX21hIC8gci5kcmFpbmFnZV9hcmVhX2ttMiA6IG51bGwpO1xyXG4gIGNvbnN0IHJhdyA9IChyKSA9PiB7XHJcbiAgICByLnFhX2NmcyA9IHIucWVfbWEgPiAwID8gci5xZV9tYSA6IG51bGw7XHJcbiAgICBjb25zdCBxbSA9IHIucWVfbW9udGhseSA/IHIucWVfbW9udGhseVttb250aF0gOiBudWxsO1xyXG4gICAgci5xZV9tb250aF9jZnMgPSBxbSA+IDAgPyBxbSA6IG51bGw7XHJcbiAgICByLnFhX3Nhbml0aXplZCA9IGZhbHNlO1xyXG4gIH07XHJcbiAgY29uc3QgcmVmID0gcm93cy5maWx0ZXIoKHIpID0+IE51bWJlcihyLmRpdmVyZ2VuY2UpICE9PSAyICYmIHNwZWMocikgIT09IG51bGwpLm1hcChzcGVjKS5zb3J0KChhLCBiKSA9PiBhIC0gYik7XHJcbiAgaWYgKHJlZi5sZW5ndGggPCBNYXRoLm1heCgxMCwgcm93cy5sZW5ndGggKiAwLjIpKSB7IHJvd3MuZm9yRWFjaChyYXcpOyByZXR1cm4geyBuOiAwLCBtZWRpYW5TcGVjOiBudWxsLCBuRGl2OiAwIH07IH1cclxuICBjb25zdCBtZWQgPSByZWZbcmVmLmxlbmd0aCA+PiAxXTtcclxuICBsZXQgbiA9IDAsIG5EaXYgPSAwLCBuTm9uZSA9IDA7XHJcbiAgZm9yIChjb25zdCByIG9mIHJvd3MpIHtcclxuICAgIGNvbnN0IHNwID0gc3BlYyhyKTtcclxuICAgIGlmICghKHIuZHJhaW5hZ2VfYXJlYV9rbTIgPiAwKSB8fCAoc3AgIT09IG51bGwgJiYgc3AgPj0gbWluUmF0aW8gKiBtZWQpKSB7IHJhdyhyKTsgY29udGludWU7IH1cclxuICAgIGNvbnN0IHFhID0gbWVkICogci5kcmFpbmFnZV9hcmVhX2ttMjtcclxuICAgIGNvbnN0IGsgPSByLnFlX21hID4gMCA/IHFhIC8gci5xZV9tYSA6IG51bGw7XHJcbiAgICBjb25zdCBxbSA9IHIucWVfbW9udGhseSA/IHIucWVfbW9udGhseVttb250aF0gOiBudWxsO1xyXG4gICAgci5xYV9jZnMgPSBxYTtcclxuICAgIHIucWVfbW9udGhfY2ZzID0gKGsgIT09IG51bGwgJiYgcW0gPiAwKSA/IHFtICogayA6IHFhO1xyXG4gICAgci5xYV9zYW5pdGl6ZWQgPSB0cnVlO1xyXG4gICAgbisrOyBpZiAoTnVtYmVyKHIuZGl2ZXJnZW5jZSkgPT09IDIpIG5EaXYrKzsgaWYgKHNwID09PSBudWxsKSBuTm9uZSsrO1xyXG4gIH1cclxuICBpZiAobikge1xyXG4gICAgbG9nKGAgIEVST00gUWEgc2FuaXRpemVkOiAke259LyR7cm93cy5sZW5ndGh9IHJvd3MgKCR7bkRpdn0gZGl2ZXJnZW5jZT0yLCAke25Ob25lfSBubyBFUk9NKSAtLSBgXHJcbiAgICAgICsgYHNwZWNpZmljIGZsb3cgPCAke21pblJhdGlvfSB4IHRyYWNlIG1lZGlhbiAke21lZC50b0ZpeGVkKDQpfSBjZnMva20yOyBRYSA6PSBtZWRpYW4geCBEQWApO1xyXG4gIH1cclxuICByZXR1cm4geyBuLCBtZWRpYW5TcGVjOiBtZWQsIG5EaXYgfTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVUcmFjZShkYXRhLCBjb25maWcgPSB7fSkge1xyXG4gIGNvbnN0IGNmZyA9IHsgLi4uREVGQVVMVF9DT05GSUcsIC4uLmNvbmZpZyB9O1xyXG4gIGNvbnN0IGxvZyA9IGNmZy52ZXJib3NlID8gKC4uLmEpID0+IGNvbnNvbGUubG9nKC4uLmEpIDogKCkgPT4ge307XHJcbiAgY29uc3QgeyBjb21pZCwgcml2ZXJOYW1lLCByb3dzLCBnZCwgc2l0ZVNldHMsIHJlY2VwdG9yU2V0cyB9ID0gZGF0YTtcclxuICBjb25zdCBuID0gcm93cy5sZW5ndGg7XHJcblxyXG4gIC8vIDUuIGRpc2NoYXJnZTogaW50ZXJwb2xhdGUgYWxvbmcgdHJhY2VcclxuICAvLyBtb250aCBmb3IgRVJPTSBsb29rdXBzOiBhc19vZiBtb250aCBpZiBwaW5uZWQsIGVsc2UgY3VycmVudFxyXG4gIGNvbnN0IGVyb21Nb250aCA9IGRhdGEuYXNPZiAmJiBkYXRhLmFzT2YgIT09IFwibGl2ZVwiXHJcbiAgICA/IHBhcnNlSW50KGRhdGEuYXNPZi5zbGljZSg1LCA3KSwgMTApXHJcbiAgICA6IG5ldyBEYXRlKCkuZ2V0TW9udGgoKSArIDE7XHJcbiAgLy8gNWEuIHNpZGUtY2hhbm5lbCBndWFyZCBvbiBFUk9NIGJlZm9yZSBhbnl0aGluZyByZWFkcyBpdCAodjEuMTIpXHJcbiAgY29uc3QgcWFTYW4gPSBzYW5pdGl6ZUVyb21RYShyb3dzLCBlcm9tTW9udGgsIGNmZy5qb2Jzb25RYU1pblNwZWNpZmljUmF0aW8sIGxvZyk7XHJcblxyXG4gIGxldCBxTWV0aG9kLCBxQ29uZmlkZW5jZTtcclxuICBjb25zdCBhbmNob3JlZCA9IGdkLnNvbWUoKGcpID0+IGcudXBzdHJlYW1fYW5jaG9yKTtcclxuICBsZXQgcUludGVycFVzZWQgPSBudWxsO1xyXG4gIGlmIChnZC5sZW5ndGggPj0gMikge1xyXG4gICAgY29uc3QgZGFRID0gY2ZnLnFJbnRlcnAgPT09IFwiZHJhaW5hZ2UtYXJlYVwiID8gZGFXZWlnaHRlZFEoZ2QpIDogbnVsbDtcclxuICAgIGlmIChkYVEpIHtcclxuICAgICAgLy8gaW50ZXJwb2xhdGUgb24gdGhlIHJ1bm5pbmctbWF4IERBOiBBcnRpZmljaWFsUGF0aC9kaXZlcmdlbmNlIHJlYWNoZXMgY2FuXHJcbiAgICAgIC8vIGNhcnJ5IDAvZGlwcGluZyB0b3RkYXNxa20sIHdoaWNoIG11c3Qgbm90IGNyYXRlciBRIG1pZC10cmFjZVxyXG4gICAgICBpZiAoZGFRLmtlcHQubGVuZ3RoIDwgZ2QubGVuZ3RoKVxyXG4gICAgICAgIGxvZyhgICBEQSBpbnRlcnA6IGRyb3BwZWQgJHtnZC5sZW5ndGggLSBkYVEua2VwdC5sZW5ndGh9IGdhdWdlKHMpIHdpdGggbm9uLW1vbm90b25pYyBOV0lTIERBYCk7XHJcbiAgICAgIGxldCBydW5NYXggPSAwO1xyXG4gICAgICBmb3IgKGNvbnN0IHIgb2Ygcm93cykge1xyXG4gICAgICAgIHJ1bk1heCA9IE1hdGgubWF4KHJ1bk1heCwgci5kcmFpbmFnZV9hcmVhX3NxbWkpO1xyXG4gICAgICAgIHIuUV9jZnMgPSBNYXRoLm1heChkYVEucShydW5NYXgpLCAxLjApO1xyXG4gICAgICB9XHJcbiAgICAgIHFNZXRob2QgPSBhbmNob3JlZCA/IFwiZ2F1Z2UtREEtaW50ZXJwb2xhdGlvbit1cHN0cmVhbS1hbmNob3JcIiA6IFwiZ2F1Z2UtREEtaW50ZXJwb2xhdGlvblwiO1xyXG4gICAgICBxSW50ZXJwVXNlZCA9IFwiZHJhaW5hZ2UtYXJlYVwiO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgaWYgKGNmZy5xSW50ZXJwID09PSBcImRyYWluYWdlLWFyZWFcIilcclxuICAgICAgICBsb2coXCIgIERBIGludGVycCB1bmF2YWlsYWJsZSAoPDIgbW9ub3RvbmljIGdhdWdlIERBcykg4oCUIGZhbGxpbmcgYmFjayB0byBkaXN0YW5jZSBpbnRlcnBvbGF0aW9uXCIpO1xyXG4gICAgICBjb25zdCBmUSA9IGludGVycENsYW1wZWQoZ2QubWFwKChnKSA9PiBnLnRyYWNlX2Rpc3QpLCBnZC5tYXAoKGcpID0+IGcuZGlzY2hhcmdlKSk7XHJcbiAgICAgIGZvciAoY29uc3QgciBvZiByb3dzKSByLlFfY2ZzID0gTWF0aC5tYXgoZlEoci5jdW1fZGlzdCksIDEuMCk7XHJcbiAgICAgIHFNZXRob2QgPSBhbmNob3JlZCA/IFwiZ2F1Z2UtaW50ZXJwb2xhdGlvbit1cHN0cmVhbS1hbmNob3JcIiA6IFwiZ2F1Z2UtaW50ZXJwb2xhdGlvblwiO1xyXG4gICAgICBxSW50ZXJwVXNlZCA9IFwiZGlzdGFuY2VcIjtcclxuICAgIH1cclxuICAgIHFDb25maWRlbmNlID0gXCJISUdIXCI7XHJcbiAgfSBlbHNlIGlmIChnZC5sZW5ndGggPT09IDEpIHtcclxuICAgIGNvbnN0IGcgPSBnZFswXTtcclxuICAgIGZvciAoY29uc3QgciBvZiByb3dzKSB7XHJcbiAgICAgIHIuUV9jZnMgPSBNYXRoLm1heChnLmRpc2NoYXJnZSAqIChyLmRyYWluYWdlX2FyZWFfc3FtaSAvIGcuZHJhaW5hZ2VfYXJlYSksIDEuMCk7XHJcbiAgICB9XHJcbiAgICBxTWV0aG9kID0gYW5jaG9yZWQgPyBcInVwc3RyZWFtLWFuY2hvci1EQS1yYXRpb1wiIDogXCJzaW5nbGUtZ2F1Z2UtREEtcmF0aW9cIjtcclxuICAgIHFDb25maWRlbmNlID0gXCJNRURJVU1cIjtcclxuICAgIGxvZyhcIiAgMSBnYXVnZTogc2NhbGluZyBieSBkcmFpbmFnZS1hcmVhIHJhdGlvXCIpO1xyXG4gIH0gZWxzZSB7XHJcbiAgICAvLyBFUk9NIHBlci1yZWFjaCBtb250aGx5IG1vZGVsZWQgZmxvdyAoZ2F1Z2UtYWRqdXN0ZWQ7IGNhcHR1cmVzIHNlYXNvbmFsXHJcbiAgICAvLyB5aWVsZCDigJQgTW9udGFuYSBKdW5lIHZzIFNlcHRlbWJlciBkaWZmZXJzIH41eCkgYmVmb3JlIHRoZSBmbGF0IGNvbnN0YW50XHJcbiAgICBjb25zdCBlcm9tT2sgPSByb3dzLmZpbHRlcigocikgPT4gci5xZV9tb250aF9jZnMgPiAwKS5sZW5ndGg7XHJcbiAgICBpZiAoZXJvbU9rID49IHJvd3MubGVuZ3RoICogMC44KSB7XHJcbiAgICAgIGZvciAoY29uc3QgciBvZiByb3dzKSB7XHJcbiAgICAgICAgY29uc3QgcWUgPSByLnFlX21vbnRoX2NmczsgIC8vIHNhbml0aXplZCAodjEuMTIpOiBzaWRlIGNoYW5uZWxzIGNhcnJ5IHRoZSBtYWluLXN0ZW0geWllbGRcclxuICAgICAgICByLlFfY2ZzID0gTWF0aC5tYXgocWUgPiAwID8gcWUgOiByLmRyYWluYWdlX2FyZWFfc3FtaSAqIDIuMCwgMS4wKTtcclxuICAgICAgfVxyXG4gICAgICBxTWV0aG9kID0gYGVyb20tbW9udGhseSAobW9udGggJHtlcm9tTW9udGh9KWA7IHFDb25maWRlbmNlID0gXCJNT0RFUkFURSDigJQgbW9kZWxlZCBmbG93LCBubyBsaXZlIGdhdWdlXCI7XHJcbiAgICAgIGxvZyhgICBOTyBnYXVnZXM6IEVST00gbW9udGhseSBtb2RlbGVkIGZsb3cgKG1vbnRoICR7ZXJvbU1vbnRofSwgJHtlcm9tT2t9LyR7cm93cy5sZW5ndGh9IHJlYWNoZXMpYCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICBmb3IgKGNvbnN0IHIgb2Ygcm93cykgci5RX2NmcyA9IE1hdGgubWF4KHIuZHJhaW5hZ2VfYXJlYV9zcW1pICogMi4wLCAxLjApO1xyXG4gICAgICBxTWV0aG9kID0gXCJkcmFpbmFnZS1hcmVhLWNvbnN0YW50XCI7IHFDb25maWRlbmNlID0gXCJMT1cgQ09ORklERU5DRSDigJQgTk8gR0FVR0VcIjtcclxuICAgICAgbG9nKFwiICBOTyBnYXVnZXMsIG5vIEVST006IFEgfiAyIGNmcyBwZXIgc3EgbWkgZHJhaW5hZ2Ug4oCUIExPVyBDT05GSURFTkNFXCIpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLy8gNC4gTWFubmluZydzIGRlcHRoIHBlciBwb2ludCAoZm9ybXVsYSBmYWxsYmFjayksIFYgPSBRL0EsIHNhZmV0eSBmYWN0b3IuXHJcbiAgLy8gQ29ycmlkb3Igcm93cyBtYXkgY2FycnkgYW4gYXV0aG9yZWQgZGVwdGhfb3ZlcnJpZGUgKHN1cnZleWVkL2NoYXJ0ZWRcclxuICAvLyBkZXB0aCDigJQgZS5nLiB0aWRhbCByZWFjaGVzIHdoZXJlIGFuIGVuZXJneSBzbG9wZSBpcyBtZWFuaW5nbGVzcykuXHJcbiAgY29uc3QgQ0ZTX1RPX00zUyA9IE1hdGgucG93KDMuMjgxLCAzKTtcclxuICBsZXQgb2sgPSAwO1xyXG4gIGZvciAoY29uc3QgciBvZiByb3dzKSB7XHJcbiAgICByLlFfbTNzID0gci5RX2NmcyAvIENGU19UT19NM1M7XHJcbiAgICBjb25zdCBkZXB0aEZvcm11bGEgPSBlc3RpbWF0ZUdlb21ldHJ5UGF5dG9uKHIuZHJhaW5hZ2VfYXJlYV9zcW1pKVsxXTtcclxuICAgIGlmIChyLmRlcHRoX292ZXJyaWRlID4gMCkgeyByLmRlcHRoID0gci5kZXB0aF9vdmVycmlkZTsgb2srKzsgci5hcmVhID0gci53aWR0aF9maW5hbCAqIHIuZGVwdGg7IHIudmVsb2NpdHkgPSAoci5RX20zcyAvIHIuYXJlYSkgKiBjZmcuc2FmZXR5RmFjdG9yOyBjb250aW51ZTsgfVxyXG4gICAgY29uc3QgZG0gPSBjYWxjdWxhdGVEZXB0aE1hbm5pbmcoci5RX20zcywgci53aWR0aF9maW5hbCwgci5zbG9wZSwgY2ZnLm1hbm5pbmdOKTtcclxuICAgIGlmIChkbSAhPT0gbnVsbCAmJiBkbSA+IDAuMSAmJiBkbSA8IDIwKSB7IHIuZGVwdGggPSBkbTsgb2srKzsgfVxyXG4gICAgZWxzZSByLmRlcHRoID0gZGVwdGhGb3JtdWxhO1xyXG4gICAgci5hcmVhID0gci53aWR0aF9maW5hbCAqIHIuZGVwdGg7XHJcbiAgICByLnZlbG9jaXR5ID0gKHIuUV9tM3MgLyByLmFyZWEpICogY2ZnLnNhZmV0eUZhY3RvcjtcclxuICB9XHJcbiAgbG9nKGAgIE1hbm5pbmcncyBkZXB0aDogJHtva30vJHtufSBwb2ludHMgKCR7TWF0aC5yb3VuZCgoMTAwICogb2spIC8gbil9JSlgKTtcclxuXHJcbiAgLy8gNS4gaW1wb3VuZG1lbnQgcnVsZTogZmxvd2xpbmUgcGFzc2VzIHRocm91Z2ggYSBMYWtlUG9uZC9SZXNlcnZvaXIgd2F0ZXJib2R5XHJcbiAgLy8gKG1pbnVzIGtub3duIFJFTU9WRUQgZGFtcyB3aG9zZSB3YXRlcmJvZHkgZmxhZ3MgbGluZ2VyIGluIE5IRFBsdXMpXHJcbiAgY29uc3QgZXhjbHVkZWQgPSBleGNsdWRlZEltcG91bmRtZW50cyhjZmcpO1xyXG4gIGxldCBzdG9wSWR4ID0gbnVsbCwgcnVuTSA9IDAuMDtcclxuICBmb3IgKGxldCBpID0gMDsgaSA8IHJvd3MubGVuZ3RoOyBpKyspIHtcclxuICAgIGNvbnN0IGltcCA9IChyb3dzW2ldLndiYXJlYXR5cGUgPT09IFwiTGFrZVBvbmRcIiB8fCByb3dzW2ldLndiYXJlYXR5cGUgPT09IFwiUmVzZXJ2b2lyXCIpICYmXHJcbiAgICAgICFleGNsdWRlZC5oYXMocm93c1tpXS5jb21pZCk7XHJcbiAgICByb3dzW2ldLmltcG91bmRlZCA9IGltcDtcclxuICAgIGlmIChpbXApIHtcclxuICAgICAgcnVuTSArPSByb3dzW2ldLmRpc3RhbmNlO1xyXG4gICAgICBpZiAocnVuTSA+PSBjZmcuaW1wb3VuZFN0b3BLbSAqIDEwMDApIHsgc3RvcElkeCA9IGk7IGJyZWFrOyB9XHJcbiAgICB9IGVsc2UgcnVuTSA9IDAuMDtcclxuICB9XHJcbiAgbGV0IGltcG91bmROb3RlID0gbnVsbDtcclxuICBsZXQgZGYgPSByb3dzO1xyXG4gIGlmIChzdG9wSWR4ICE9PSBudWxsKSB7XHJcbiAgICBjb25zdCBuYW1lID0gcm93c1tzdG9wSWR4XS5nbmlzX25hbWUgfHwgXCJpbXBvdW5kbWVudFwiO1xyXG4gICAgaW1wb3VuZE5vdGUgPVxyXG4gICAgICBgVHJhY2UgcmVhY2hlcyBhbiBpbXBvdW5kZWQgcmVhY2ggKCR7bmFtZX0pIGF0IGAgK1xyXG4gICAgICBgJHsocm93c1tzdG9wSWR4XS5jdW1fZGlzdCAvIDEwMDApLnRvRml4ZWQoMSl9IGttIOKAlCB0cmF2ZWwgdGltZSBiZXlvbmQgYCArXHJcbiAgICAgIGB0aGlzIHBvaW50IGlzIE5PVCBtb2RlbGVkIChyZXNlcnZvaXIgdHJhbnNpdCkuYDtcclxuICAgIGRmID0gcm93cy5zbGljZSgwLCBzdG9wSWR4ICsgMSk7XHJcbiAgICBsb2coYCAgSU1QT1VORE1FTlQgU1RPUDogJHtpbXBvdW5kTm90ZX1gKTtcclxuICB9XHJcblxyXG4gIC8vIDYuIHRyYXZlbCB0aW1lLCBjdXRvZmYsIGhvdXJseSBtYXJrZXJzXHJcbiAgY29uc3Qgam9ic29uID0gY2ZnLnRpbWluZ01vZGVsID09PSBcImpvYnNvblwiO1xyXG4gIGNvbnN0IENGUyA9IE1hdGgucG93KDMuMjgxLCAzKTtcclxuICBsZXQgY3VtVCA9IDAuMCwgdFBlYWsgPSAwLjAsIHRGYXN0ID0gMC4wLCBqb2Jzb25EZWdyYWRlZCA9IDA7XHJcbiAgZm9yIChjb25zdCByIG9mIGRmKSB7XHJcbiAgICByLnNlZ190aW1lID0gci5kaXN0YW5jZSAvIHIudmVsb2NpdHk7XHJcbiAgICBjdW1UICs9IHIuc2VnX3RpbWU7XHJcbiAgICByLmN1bV90aW1lID0gY3VtVCAvIDM2MDA7IC8vIGh5ZHJhdWxpYyAoeCBzYWZldHkpIOKAlCBhbHdheXMgY29tcHV0ZWQ7IGZlZWRzIGxlZ2FjeSBtb2RlXHJcbiAgICBpZiAoam9ic29uKSB7XHJcbiAgICAgIGNvbnN0IGRhTTIgPSAoci5kcmFpbmFnZV9hcmVhX2ttMiB8fCAwKSAqIDFlNjtcclxuICAgICAgY29uc3QgUWFNM3MgPSByLnFhX2NmcyA+IDAgPyByLnFhX2NmcyAvIENGUyA6IG51bGw7ICAvLyBzYW5pdGl6ZWQgRVJPTSBRYSAodjEuMTIpXHJcbiAgICAgIGNvbnN0IGp2ID0gUWFNM3MgPyBqb2Jzb25WZWxvY2l0aWVzKGRhTTIsIHIuUV9tM3MsIFFhTTNzLCByLnNsb3BlKSA6IG51bGw7XHJcbiAgICAgIGxldCB2cCwgdm1wLCBxUHJpbWU7XHJcbiAgICAgIGlmIChqdikgeyAoeyB2cCwgdm1wLCBxUHJpbWUgfSA9IGp2KTsgfVxyXG4gICAgICBlbHNlIHsgdnAgPSByLnZlbG9jaXR5IC8gY2ZnLnNhZmV0eUZhY3Rvcjsgdm1wID0gdnAgKiAyOyBxUHJpbWUgPSAxOyBqb2Jzb25EZWdyYWRlZCsrOyB9XHJcbiAgICAgIHRQZWFrICs9IHIuZGlzdGFuY2UgLyB2cDtcclxuICAgICAgdEZhc3QgKz0gci5kaXN0YW5jZSAvIHZtcDtcclxuICAgICAgci50X3BlYWsgPSB0UGVhayAvIDM2MDA7XHJcbiAgICAgIHIudF9sZWFkID0gMC44OTAgKiByLnRfcGVhazsgICAgICAgICAgICAgIC8vIGVxIDE4IOKAlCBtb3N0IHByb2JhYmxlIGZpcnN0IGFycml2YWxcclxuICAgICAgci50X2xlYWRfbWluID0gMC44OTAgKiAodEZhc3QgLyAzNjAwKTsgICAgLy8gOTklIGVudmVsb3BlIOKAlCBlYXJsaWVzdCBjcmVkaWJsZSBhcnJpdmFsXHJcbiAgICAgIGNvbnN0IHRkMTAgPSBqb2Jzb25QYXNzYWdlSG91cnMoci50X3BlYWssIHFQcmltZSk7XHJcbiAgICAgIHIudF9jbGVhciA9IHRkMTAgIT09IG51bGwgPyByLnRfbGVhZCArIHRkMTAgOiBudWxsOyAvLyAxMCUtb2YtcGVhayB0cmFpbGluZyBlZGdlXHJcbiAgICB9XHJcbiAgfVxyXG4gIGlmIChqb2Jzb24gJiYgam9ic29uRGVncmFkZWQpIGxvZyhgICBKb2Jzb246ICR7am9ic29uRGVncmFkZWR9IHBvaW50cyBsYWNrZWQgRVJPTSBRYSAoaHlkcmF1bGljIGZhbGxiYWNrKWApO1xyXG4gIGNvbnN0IHRpbWVPZiA9IChyKSA9PiAoam9ic29uID8gci50X2xlYWQgOiByLmN1bV90aW1lKTtcclxuXHJcbiAgLy8gNmIuIHRpZGFsIGNvcnJpZG9yIG92ZXJyaWRlICh2MS44KTogcm93cyBmbGFnZ2VkIHRpZGFsIGdldCBGSVJTVC1QQVNTQUdFXHJcbiAgLy8gdGltZXMgZnJvbSBhIDEtRCBvc2NpbGxhdGluZyBmcm9udCAobmV0IGRyaWZ0ICsgcHJlZGljdGVkIHRpZGUpIGluc3RlYWQgb2ZcclxuICAvLyBzdGVhZHkgaW50ZWdyYXRpb24uIE5ldCB2ZWxvY2l0eSBjb21lcyBmcm9tIHRoZSBzdGVhZHkgdGltZSBHUkFESUVOVCwgc29cclxuICAvLyBpdCBpbmhlcml0cyBzYWZldHktZmFjdG9yL0pvYnNvbiBzZW1hbnRpY3MgZm9yIGVpdGhlciB0aW1pbmcgbW9kZWwuXHJcbiAgbGV0IHRpZGFsQXBwbGllZCA9IG51bGw7XHJcbiAgaWYgKGRhdGEudGlkYWwgJiYgZGF0YS50aWRhbC5zZXJpZXMubGVuZ3RoKSB7XHJcbiAgICBjb25zdCBpMCA9IGRmLmZpbmRJbmRleCgocikgPT4gci50aWRhbCk7XHJcbiAgICBpZiAoaTAgIT09IC0xICYmIGRmLmxlbmd0aCA+IDEpIHtcclxuICAgICAgY29uc3QgdGQgPSBkYXRhLnRpZGFsO1xyXG4gICAgICBjb25zdCBncmFkVmVsID0gKHRGaWVsZCkgPT4ge1xyXG4gICAgICAgIGNvbnN0IGRpc3QgPSBkZi5tYXAoKHIpID0+IHIuY3VtX2Rpc3QpO1xyXG4gICAgICAgIGNvbnN0IHNlZ1YgPSBuZXcgQXJyYXkoZGYubGVuZ3RoKS5maWxsKDAuMSk7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCBkZi5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgY29uc3QgZHQgPSAoZGZbaV1bdEZpZWxkXSAtIGRmW2kgLSAxXVt0RmllbGRdKSAqIDM2MDA7XHJcbiAgICAgICAgICBzZWdWW2ldID0gZHQgPiAwID8gZGZbaV0uZGlzdGFuY2UgLyBkdCA6IHNlZ1ZbaSAtIDFdO1xyXG4gICAgICAgIH1cclxuICAgICAgICBzZWdWWzBdID0gc2VnVlsxXSA/PyAwLjE7XHJcbiAgICAgICAgcmV0dXJuIChzKSA9PiB7XHJcbiAgICAgICAgICBpZiAocyA8PSBkaXN0WzBdKSByZXR1cm4gc2VnVlswXTtcclxuICAgICAgICAgIGlmIChzID49IGRpc3RbZGlzdC5sZW5ndGggLSAxXSkgcmV0dXJuIHNlZ1Zbc2VnVi5sZW5ndGggLSAxXTtcclxuICAgICAgICAgIGxldCBsbyA9IDAsIGhpID0gZGlzdC5sZW5ndGggLSAxO1xyXG4gICAgICAgICAgd2hpbGUgKGhpIC0gbG8gPiAxKSB7IGNvbnN0IG0gPSAobG8gKyBoaSkgPj4gMTsgaWYgKGRpc3RbbV0gPD0gcykgbG8gPSBtOyBlbHNlIGhpID0gbTsgfVxyXG4gICAgICAgICAgcmV0dXJuIHNlZ1ZbbG8gKyAxXTtcclxuICAgICAgICB9O1xyXG4gICAgICB9O1xyXG4gICAgICBjb25zdCB1QXQgPSAoc2hpZnRNaW4sIHNjYWxlKSA9PiAoaHIpID0+IHtcclxuICAgICAgICBjb25zdCBbdV0gPSBvd1dpbmRBdCh0ZC5zZXJpZXMsIHRkLnQwTXMgKyAoaHIgKiA2MCArIHNoaWZ0TWluKSAqIDYwZTMpO1xyXG4gICAgICAgIHJldHVybiB1ICogc2NhbGU7XHJcbiAgICAgIH07XHJcbiAgICAgIGNvbnN0IHRNYWluID0gam9ic29uID8gXCJ0X2xlYWRcIiA6IFwiY3VtX3RpbWVcIjtcclxuICAgICAgY29uc3QgZW50cnlIciA9IGkwID4gMCA/IGRmW2kwIC0gMV1bdE1haW5dIDogMDtcclxuICAgICAgY29uc3QgdGltZXMgPSB0aWRhbEZyb250VGltZXMoZGYsIGkwLCBlbnRyeUhyLCBncmFkVmVsKHRNYWluKSwgdUF0KDAsIDEpLCBjZmcubWF4SG91cnMpO1xyXG4gICAgICAvLyBlYXJsaWVzdC1jcmVkaWJsZSBlbnZlbG9wZTogdGlkZSBwaGFzZSBhZHZhbmNlZCBieSB0aGUgYXV0aG9yZWRcclxuICAgICAgLy8gdW5jZXJ0YWludHkgKyAxMCUgYW1wbGl0dWRlLCBlbnRlcmVkIGF0IHRoZSBmYXN0IHJpdmVyIHRpbWVcclxuICAgICAgY29uc3QgZW50cnlGYXN0SHIgPSBpMCA+IDAgPyAoam9ic29uID8gZGZbaTAgLSAxXS50X2xlYWRfbWluIDogZGZbaTAgLSAxXS5jdW1fdGltZSkgOiAwO1xyXG4gICAgICBjb25zdCB2RmFzdCA9IGpvYnNvbiA/IGdyYWRWZWwoXCJ0X2xlYWRfbWluXCIpIDogZ3JhZFZlbChcImN1bV90aW1lXCIpO1xyXG4gICAgICBjb25zdCB0aW1lc0Zhc3QgPSB0aWRhbEZyb250VGltZXMoZGYsIGkwLCBlbnRyeUZhc3RIciwgdkZhc3QsIHVBdCh0ZC5waGFzZV91bmNlcnRfbWluLCAxLjEpLCBjZmcubWF4SG91cnMpO1xyXG4gICAgICBmb3IgKGxldCBrID0gaTA7IGsgPCBkZi5sZW5ndGg7IGsrKykge1xyXG4gICAgICAgIGRmW2tdLmN1bV90aW1lID0gdGltZXNba107XHJcbiAgICAgICAgaWYgKGpvYnNvbikge1xyXG4gICAgICAgICAgZGZba10udF9wZWFrID0gdGltZXNba107XHJcbiAgICAgICAgICBkZltrXS50X2xlYWQgPSB0aW1lc1trXTtcclxuICAgICAgICAgIGRmW2tdLnRfbGVhZF9taW4gPSBNYXRoLm1pbih0aW1lc0Zhc3Rba10sIHRpbWVzW2tdKTtcclxuICAgICAgICAgIGRmW2tdLnRfY2xlYXIgPSBudWxsOyAvLyBKb2Jzb24gcGFzc2FnZSByZWdyZXNzaW9ucyBkb24ndCBhcHBseSB0byB0aWRhbCByZWFjaGVzXHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICAgIHRpZGFsQXBwbGllZCA9IHtcclxuICAgICAgICBzdGF0aW9uX2NvZGU6IHRkLnN0YXRpb25fY29kZSwgc3RhdGlvbl9uYW1lOiB0ZC5zdGF0aW9uX25hbWUsXHJcbiAgICAgICAgdV9tYXhfbXM6IHRkLnVfbWF4X21zLCBwaGFzZV9sYWdfbWluOiB0ZC5waGFzZV9sYWdfbWluLFxyXG4gICAgICAgIHBoYXNlX3VuY2VydF9taW46IHRkLnBoYXNlX3VuY2VydF9taW4sIHNvdXJjZTogdGQuc291cmNlLFxyXG4gICAgICAgIHRpZGVfcG9pbnRzOiB0ZC5zZXJpZXMubGVuZ3RoLCBlbnRyeV9ocjogTWF0aC5yb3VuZChlbnRyeUhyICogMTAwKSAvIDEwMCxcclxuICAgICAgICByb3dzX3RpZGFsOiBkZi5sZW5ndGggLSBpMCxcclxuICAgICAgfTtcclxuICAgICAgbG9nKGAgIFRJREFMOiBmcm9udCBpbnRlZ3JhdGlvbiBmcm9tIHJvdyAke2kwfSAoZW50cnkgJHtlbnRyeUhyLnRvRml4ZWQoMil9IGgpLCBgICtcclxuICAgICAgICBgJHt0ZC5zdGF0aW9uX25hbWV9IHVfbWF4ICR7dGQudV9tYXhfbXN9IG0vc2ApO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLy8gd2hlcmUgKyB3aGVuIHRoZSBwbHVtZSBlbnRlcnMgdGhlIGltcG91bmRtZW50IOKAlCBzZWVkcyB0aGUgb3Blbi13YXRlclxyXG4gIC8vIGNvbnRpbnVhdGlvbiAodjEuNykuIFRpbWluZyBmaWVsZHMgZXhpc3Qgb24gcm93c1tzdG9wSWR4XSBiZWNhdXNlIGRmIHdhc1xyXG4gIC8vIHNsaWNlZCBmcm9tIHJvd3MgKHNoYXJlZCByZWZlcmVuY2VzKSBiZWZvcmUgdGhlIHRpbWUgY3V0b2ZmIGJlbG93LlxyXG4gIGxldCBpbXBvdW5kU3RvcFBvaW50ID0gbnVsbDtcclxuICBpZiAoc3RvcElkeCAhPT0gbnVsbCkge1xyXG4gICAgY29uc3Qgc3IgPSByb3dzW3N0b3BJZHhdO1xyXG4gICAgY29uc3QgZXRhU3RvcCA9IHRpbWVPZihzcik7XHJcbiAgICBpZiAoZXRhU3RvcCAhPT0gdW5kZWZpbmVkICYmIGV0YVN0b3AgPCBjZmcubWF4SG91cnMpIHtcclxuICAgICAgaW1wb3VuZFN0b3BQb2ludCA9IHtcclxuICAgICAgICBsYXQ6IHNyLmxhdCwgbG9uOiBzci5sb24sXHJcbiAgICAgICAgZXRhX2hyOiBNYXRoLnJvdW5kKGV0YVN0b3AgKiAxMDApIC8gMTAwLFxyXG4gICAgICAgIG5hbWU6IHNyLmduaXNfbmFtZSB8fCBcImltcG91bmRtZW50XCIsXHJcbiAgICAgIH07XHJcbiAgICB9XHJcbiAgfVxyXG4gIC8vIHYxLjk6IHJpdmVyIGVuZHMgYXQgdGlkZXdhdGVyICh0ZXJtaW5hbCBlc3R1YXJ5L3NlYSBwb2x5Z29uKSBhbmQgdGhlXHJcbiAgLy8gcGx1bWUgZ2V0cyB0aGVyZSBpbnNpZGUgdGhlIHdpbmRvdyAtPiBzZWVkIHRoZSBvcGVuLXdhdGVyIGNvbnRpbnVhdGlvblxyXG4gIC8vIGV4YWN0bHkgbGlrZSBhIHJlc2Vydm9pciBzdG9wLiBJbXBvdW5kbWVudCBzdG9wIHdpbnMgaWYgYm90aCBhcHBseS5cclxuICBsZXQgY29hc3RhbFN0b3BQb2ludCA9IG51bGw7XHJcbiAgbGV0IGNvYXN0YWxOb3RlID0gbnVsbDtcclxuICBpZiAoIWltcG91bmRTdG9wUG9pbnQgJiYgZGF0YS50ZXJtaW5hbFdhdGVyICYmIGRmLmxlbmd0aCkge1xyXG4gICAgY29uc3QgdHIgPSBkZltkZi5sZW5ndGggLSAxXTtcclxuICAgIGNvbnN0IGV0YUVuZCA9IHRpbWVPZih0cik7XHJcbiAgICBpZiAoZXRhRW5kICE9PSB1bmRlZmluZWQgJiYgZXRhRW5kIDwgY2ZnLm1heEhvdXJzKSB7XHJcbiAgICAgIGNvbnN0IG1hcmluZSA9IGlzQ29hc3RhbEJvZHkoZGF0YS50ZXJtaW5hbFdhdGVyKTtcclxuICAgICAgY29uc3Qgd2JOYW1lID0gZGF0YS50ZXJtaW5hbFdhdGVyLm5hbWUgfHwgKG1hcmluZSA/IFwidGlkZXdhdGVyXCIgOiBcIm9wZW4gd2F0ZXJcIik7XHJcbiAgICAgIGNvYXN0YWxTdG9wUG9pbnQgPSB7XHJcbiAgICAgICAgbGF0OiB0ci5sYXQsIGxvbjogdHIubG9uLFxyXG4gICAgICAgIGV0YV9ocjogTWF0aC5yb3VuZChldGFFbmQgKiAxMDApIC8gMTAwLFxyXG4gICAgICAgIG5hbWU6IHdiTmFtZSxcclxuICAgICAgICBjb2FzdGFsOiBtYXJpbmUsXHJcbiAgICAgIH07XHJcbiAgICAgIGNvbnN0IGtpbmQgPSBtYXJpbmUgPyBcInRpZGV3YXRlclwiIDogXCJvcGVuIHdhdGVyXCI7XHJcbiAgICAgIGNvYXN0YWxOb3RlID1cclxuICAgICAgICBgVHJhY2UgcmVhY2hlcyAke2tpbmR9JHt3Yk5hbWUgIT09IGtpbmQgPyBgICgke3diTmFtZX0pYCA6IFwiXCJ9IGF0IGAgK1xyXG4gICAgICAgIGAkeyh0ci5jdW1fZGlzdCAvIDEwMDApLnRvRml4ZWQoMSl9IGttIOKAlCBjb250aW51aW5nIGFzIGAgK1xyXG4gICAgICAgIChtYXJpbmVcclxuICAgICAgICAgID8gYGNvYXN0YWwgb3Blbi13YXRlciBkcmlmdCAod2luZCArIHRpZGFsIGN1cnJlbnRzIHdoZXJlIGF2YWlsYWJsZSkuYFxyXG4gICAgICAgICAgOiBgb3Blbi13YXRlciB3aW5kIGRyaWZ0LmApICtcclxuICAgICAgICAoZGF0YS50ZXJtaW5hbFdhdGVyLmdhcF9tID4gMjUwXHJcbiAgICAgICAgICA/IGAgRW50cnkgY3Jvc3NlcyB+JHsoZGF0YS50ZXJtaW5hbFdhdGVyLmdhcF9tIC8gMTAwMCkudG9GaXhlZCgxKX0ga20gb2YgdW5uZXR3b3JrZWQgZGVsdGEvZmxhdHMgKHRyYW5zaXQgbm90IG1vZGVsZWQpLmBcclxuICAgICAgICAgIDogXCJcIik7XHJcbiAgICAgIGxvZyhgICBDT0FTVEFMIFNUT1A6ICR7Y29hc3RhbE5vdGV9YCk7XHJcbiAgICB9XHJcbiAgfVxyXG4gIGRmID0gZGYuZmlsdGVyKChyKSA9PiB0aW1lT2YocikgPCBjZmcubWF4SG91cnMpO1xyXG4gIGNvbnN0IG1heEN1bVRpbWUgPSBkZi5sZW5ndGggPyB0aW1lT2YoZGZbZGYubGVuZ3RoIC0gMV0pIDogMDtcclxuICBjb25zdCBuZWFyZXN0Um93ID0gKGZpZWxkLCB0YXJnZXQpID0+IHtcclxuICAgIGxldCBiZXN0RCA9IEluZmluaXR5LCBpID0gMDtcclxuICAgIGZvciAobGV0IGsgPSAwOyBrIDwgZGYubGVuZ3RoOyBrKyspIHtcclxuICAgICAgY29uc3QgZCA9IE1hdGguYWJzKGRmW2tdW2ZpZWxkXSAtIHRhcmdldCk7XHJcbiAgICAgIGlmIChkIDwgYmVzdEQpIHsgYmVzdEQgPSBkOyBpID0gazsgfSAvLyBmaXJzdCBvY2N1cnJlbmNlIG9mIG1pbiAocGFuZGFzIGlkeG1pbilcclxuICAgIH1cclxuICAgIHJldHVybiBpO1xyXG4gIH07XHJcbiAgY29uc3QgaG91cmx5ID0gW107XHJcbiAgZm9yIChsZXQgaG91ciA9IDE7IGhvdXIgPD0gY2ZnLm1heEhvdXJzOyBob3VyKyspIHtcclxuICAgIGlmIChtYXhDdW1UaW1lIDwgaG91ciAmJiBNYXRoLmFicyhtYXhDdW1UaW1lIC0gaG91cikgPiAwLjUpIGJyZWFrO1xyXG4gICAgY29uc3QgaSA9IG5lYXJlc3RSb3coam9ic29uID8gXCJ0X2xlYWRcIiA6IFwiY3VtX3RpbWVcIiwgaG91cik7XHJcbiAgICBjb25zdCBoID0ge1xyXG4gICAgICBob3VyLFxyXG4gICAgICBsYXQ6IGRmW2ldLmxhdCwgbG9uOiBkZltpXS5sb24sXHJcbiAgICAgIGN1bV9kaXN0X2ttOiBkZltpXS5jdW1fZGlzdCAvIDEwMDAsXHJcbiAgICAgIHZlbG9jaXR5X21waDogZGZbaV0udmVsb2NpdHkgKiAyLjIzNjk0LFxyXG4gICAgfTtcclxuICAgIGlmIChqb2Jzb24pIHtcclxuICAgICAgLy8gYmFuZCBhdCB0aGlzIGhvdXI6IGJ1bGsgKHBlYWspIHBvc2l0aW9uIC4uIGZhcnRoZXN0IGNyZWRpYmxlICg5OSUgbGVhZGluZylcclxuICAgICAgY29uc3QgaVBlYWsgPSBuZWFyZXN0Um93KFwidF9wZWFrXCIsIGhvdXIpO1xyXG4gICAgICBjb25zdCBpRmFyID0gbmVhcmVzdFJvdyhcInRfbGVhZF9taW5cIiwgaG91cik7XHJcbiAgICAgIGguYmFuZCA9IHtcclxuICAgICAgICBwZWFrOiB7IGk6IGlQZWFrLCBsYXQ6IGRmW2lQZWFrXS5sYXQsIGxvbjogZGZbaVBlYWtdLmxvbiwgY3VtX2Rpc3Rfa206IGRmW2lQZWFrXS5jdW1fZGlzdCAvIDEwMDAgfSxcclxuICAgICAgICBmYXN0ZXN0OiB7IGk6IGlGYXIsIGxhdDogZGZbaUZhcl0ubGF0LCBsb246IGRmW2lGYXJdLmxvbiwgY3VtX2Rpc3Rfa206IGRmW2lGYXJdLmN1bV9kaXN0IC8gMTAwMCB9LFxyXG4gICAgICB9O1xyXG4gICAgfVxyXG4gICAgaG91cmx5LnB1c2goaCk7XHJcbiAgfVxyXG5cclxuICAvLyA3LiBzaXRlIEVUQXMgKyByZWNlcHRvciB3YXJuaW5ncyAobmVhcmVzdCB0cmFjZSBwb2ludCB3aXRoaW4gYnVmZmVyKTtcclxuICAvLyBmZWF0dXJlcyB3ZXJlIHByZS1mZXRjaGVkIGludG8gZGF0YS5zaXRlU2V0cy9yZWNlcHRvclNldHNcclxuICBmdW5jdGlvbiBwcm94aW1pdHkoc2V0KSB7XHJcbiAgICBjb25zdCBmZWF0cyA9IHNldC5mZWF0czsgLy8gW3tuYW1lLCBsYXQsIGxvbiwgLi4uZXh0cmF9XVxyXG4gICAgY29uc3QgYnVmID0gc2V0LmJ1ZmZlcl9tID8/IDQwMDtcclxuICAgIGNvbnN0IG91dCA9IFtdO1xyXG4gICAgZm9yIChjb25zdCBmIG9mIGZlYXRzKSB7XHJcbiAgICAgIGlmIChmLmxhdCA9PT0gdW5kZWZpbmVkIHx8IGYubG9uID09PSB1bmRlZmluZWQpIGNvbnRpbnVlO1xyXG4gICAgICBsZXQgYmVzdEQgPSBJbmZpbml0eSwgaSA9IDA7XHJcbiAgICAgIGZvciAobGV0IGsgPSAwOyBrIDwgZGYubGVuZ3RoOyBrKyspIHtcclxuICAgICAgICBjb25zdCBkID0gaGF2ZXJzaW5lTShkZltrXS5sYXQsIGRmW2tdLmxvbiwgZi5sYXQsIGYubG9uKTtcclxuICAgICAgICBpZiAoZCA8IGJlc3REKSB7IGJlc3REID0gZDsgaSA9IGs7IH1cclxuICAgICAgfVxyXG4gICAgICBpZiAoYmVzdEQgPD0gYnVmKSB7XHJcbiAgICAgICAgY29uc3QgeyBsYXQ6IF9hLCBsb246IF9iLCAuLi5yZXN0IH0gPSBmO1xyXG4gICAgICAgIGNvbnN0IHJvdyA9IHtcclxuICAgICAgICAgIC4uLnJlc3QsXHJcbiAgICAgICAgICBldGFfaHI6IE1hdGgucm91bmQodGltZU9mKGRmW2ldKSAqIDEwMCkgLyAxMDAsXHJcbiAgICAgICAgICBkaXN0X2ttOiBNYXRoLnJvdW5kKChkZltpXS5jdW1fZGlzdCAvIDEwMDApICogMTApIC8gMTAsXHJcbiAgICAgICAgICBvZmZzZXRfbTogTWF0aC5yb3VuZChiZXN0RCksXHJcbiAgICAgICAgICAvLyBtb2RlbGVkIGh5ZHJhdWxpY3MgYXQgdGhlIHNpdGUncyB0cmFjZSBwb2ludCDigJQgZmVlZHMgYm9vbSBzaXppbmdcclxuICAgICAgICAgIHJpdmVyX3dpZHRoX206IE1hdGgucm91bmQoZGZbaV0ud2lkdGhfZmluYWwgKiAxMCkgLyAxMCxcclxuICAgICAgICAgIHZlbG9jaXR5X21zOiBNYXRoLnJvdW5kKGRmW2ldLnZlbG9jaXR5ICogMTAwMCkgLyAxMDAwLFxyXG4gICAgICAgICAgZGVwdGhfbTogTWF0aC5yb3VuZChkZltpXS5kZXB0aCAqIDEwMCkgLyAxMDAsXHJcbiAgICAgICAgfTtcclxuICAgICAgICBpZiAoam9ic29uKSB7XHJcbiAgICAgICAgICByb3cuZXRhX2Vhcmx5X2hyID0gTWF0aC5yb3VuZChkZltpXS50X2xlYWRfbWluICogMTAwKSAvIDEwMDtcclxuICAgICAgICAgIHJvdy5ldGFfcGVha19ociA9IE1hdGgucm91bmQoZGZbaV0udF9wZWFrICogMTAwKSAvIDEwMDtcclxuICAgICAgICAgIHJvdy5jbGVhcl9ociA9IGRmW2ldLnRfY2xlYXIgIT09IG51bGwgPyBNYXRoLnJvdW5kKGRmW2ldLnRfY2xlYXIgKiAxMDApIC8gMTAwIDogbnVsbDtcclxuICAgICAgICB9XHJcbiAgICAgICAgb3V0LnB1c2gocm93KTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgb3V0LnNvcnQoKGEsIGIpID0+IGEuZXRhX2hyIC0gYi5ldGFfaHIpO1xyXG4gICAgcmV0dXJuIG91dDtcclxuICB9XHJcblxyXG4gIGNvbnN0IHNpdGVzID0gW107XHJcbiAgZm9yIChjb25zdCBzIG9mIHNpdGVTZXRzIHx8IFtdKSBzaXRlcy5wdXNoKC4uLnByb3hpbWl0eShzKSk7XHJcbiAgc2l0ZXMuc29ydCgoYSwgYikgPT4gYS5ldGFfaHIgLSBiLmV0YV9ocik7XHJcbiAgY29uc3Qgd2FybmluZ3MgPSBbaW1wb3VuZE5vdGUsIGNvYXN0YWxOb3RlXS5maWx0ZXIoQm9vbGVhbik7XHJcbiAgaWYgKHRpZGFsQXBwbGllZCkge1xyXG4gICAgd2FybmluZ3MudW5zaGlmdChcclxuICAgICAgYFRpZGFsIHJlYWNoIE1PREVMRUQgd2l0aCBwcmVkaWN0ZWQgdGlkZSBhdCAke3RpZGFsQXBwbGllZC5zdGF0aW9uX25hbWV9IGAgK1xyXG4gICAgICBgKGF1dGhvcmVkIGFtcGxpdHVkZSAke3RpZGFsQXBwbGllZC51X21heF9tc30gbS9zKTogRVRBcyBhcmUgRklSU1QgQVJSSVZBTCBvZiBhbiBvc2NpbGxhdGluZyBgICtcclxuICAgICAgYGZyb250IOKAlCBwcm9kdWN0IHJlLWNyb3NzZXMgc2l0ZXMgb24gbGF0ZXIgY3ljbGVzOyBwaGFzZSB1bmNlcnRhaW50eSDCsSR7dGlkYWxBcHBsaWVkLnBoYXNlX3VuY2VydF9taW59IG1pbi5gKTtcclxuICB9XHJcbiAgLy8gY29ycmlkb3IgbW9kZTogYXV0aG9yZWQgd2FybmluZ3MgKHRpZGFsIHJlYWNoLCBuby1saXZlLWdhdWdlLCBhcm0gc3BsaXRzKVxyXG4gIC8vICsgZG93bmdyYWRlIGNvbmZpZGVuY2Ugd2hlbiBhbnkgZmxvdyBpbnB1dCBpcyBhIGhpc3RvcmljYWwgbWVkaWFuXHJcbiAgaWYgKGdkLnNvbWUoKGcpID0+IGcucV9zb3VyY2UgPT09IFwibW9udGhseS1tZWRpYW5cIikgJiYgcUNvbmZpZGVuY2UgPT09IFwiSElHSFwiKSB7XHJcbiAgICBxQ29uZmlkZW5jZSA9IFwiTU9ERVJBVEUg4oCUIGluY2x1ZGVzIGhpc3RvcmljYWwtbWVkaWFuIGZsb3cgKG5vIGxpdmUgZ2F1Z2UpXCI7XHJcbiAgfVxyXG4gIGZvciAoY29uc3QgdyBvZiBkYXRhLmNvcnJpZG9yV2FybmluZ3MgfHwgW10pIHdhcm5pbmdzLnB1c2godyk7XHJcbiAgaWYgKGRhdGEubmhkX21pcnJvcl9ub3RlKSB3YXJuaW5ncy5wdXNoKGRhdGEubmhkX21pcnJvcl9ub3RlKTtcclxuICBpZiAocUNvbmZpZGVuY2UgIT09IFwiSElHSFwiKSB3YXJuaW5ncy51bnNoaWZ0KGBGbG93IGVzdGltYXRlOiAke3FDb25maWRlbmNlfSAoJHtxTWV0aG9kfSlgKTtcclxuICBpZiAoZGF0YS5nYXVnZV9ub3RlKSB3YXJuaW5ncy51bnNoaWZ0KGRhdGEuZ2F1Z2Vfbm90ZSk7XHJcbiAge1xyXG4gICAgY29uc3Qgc3RhdEcgPSBnZC5maWx0ZXIoKGcpID0+IGcucV9zb3VyY2UgPT09IFwic3RhdC1wNTBcIik7XHJcbiAgICBpZiAoc3RhdEcubGVuZ3RoKSB7XHJcbiAgICAgIHdhcm5pbmdzLnVuc2hpZnQoXHJcbiAgICAgICAgYEdhdWdlIGZlZWQgZG93bjogJHtzdGF0Ry5tYXAoKGcpID0+IGcuc3RhdGlvbl9pZCkuam9pbihcIiwgXCIpfSB1c2luZyBgICtcclxuICAgICAgICBgcGVyaW9kLW9mLXJlY29yZCBNRURJQU4gZmxvdyBmb3IgdGhpcyBkYXRlIOKAlCBOT1QgbGl2ZSBjb25kaXRpb25zYCxcclxuICAgICAgKTtcclxuICAgIH1cclxuICB9XHJcbiAgZm9yIChjb25zdCBzIG9mIHJlY2VwdG9yU2V0cyB8fCBbXSkge1xyXG4gICAgZm9yIChjb25zdCByIG9mIHByb3hpbWl0eShzKSkge1xyXG4gICAgICB3YXJuaW5ncy5wdXNoKFxyXG4gICAgICAgIGBSZWNlcHRvciAnJHtyLm5hbWV9JyB+JHtyLm9mZnNldF9tfSBtIG9mZiB0cmFjZSBhdCBociAke3IuZXRhX2hyfSAoJHtyLmRpc3Rfa219IGttIGRvd25zdHJlYW0pYCxcclxuICAgICAgKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGNvbnN0IGRpc3RhbmNlS20gPSBkZi5sZW5ndGggPyBkZltkZi5sZW5ndGggLSAxXS5jdW1fZGlzdCAvIDEwMDAgOiAwO1xyXG4gIGNvbnN0IGF2Z1ZlbCA9IGRmLmxlbmd0aCA/IGRmLnJlZHVjZSgocywgcikgPT4gcyArIHIudmVsb2NpdHksIDApIC8gZGYubGVuZ3RoIDogMDtcclxuICBjb25zdCBnbG93TWF0Y2hlZCA9IHJvd3MuZmlsdGVyKChyKSA9PiByLndpZHRoX20gPiAwKS5sZW5ndGg7XHJcbiAgY29uc3QgYnJhaWRlZE4gPSByb3dzLmZpbHRlcigocikgPT4gci5icmFpZGVkKS5sZW5ndGg7XHJcblxyXG4gIC8vIHByb3ZlbmFuY2Ug4oCUIGVub3VnaCB0byByZWNvbnN0cnVjdCBhbnkgb3V0cHV0IGluIGFuIGFmdGVyLWFjdGlvbiByZXZpZXdcclxuICBjb25zdCBydW5SZWNvcmQgPSB7XHJcbiAgICBlbmdpbmVfdmVyc2lvbjogRU5HSU5FX1ZFUlNJT04sXHJcbiAgICBnZW5lcmF0ZWRfYXQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcclxuICAgIGRhdGFfZmV0Y2hlZF9hdDogZGF0YS5mZXRjaGVkQXQgfHwgbnVsbCxcclxuICAgIHNwaWxsX3BvaW50OiB7IGxhdDogZGF0YS5sYXQsIGxvbjogZGF0YS5sb24gfSxcclxuICAgIHNuYXA6IHsgY29taWQsIHJpdmVyOiByaXZlck5hbWUsIHNuYXBwZWRfZnJvbV9tOiBkYXRhLnNuYXBEaXN0TSAhPT0gdW5kZWZpbmVkID8gTWF0aC5yb3VuZChkYXRhLnNuYXBEaXN0TSB8fCAwKSA6IG51bGwsXHJcbiAgICAgICAgICAgIGFsdGVybmF0aXZlOiBkYXRhLnNuYXBBbHQgfHwgbnVsbCB9LFxyXG4gICAgY2hhbm5lbF9yZXJvdXRlczogZGF0YS5yZXJvdXRlcyB8fCBbXSxcclxuICAgIHRpbWluZ19tb2RlbDogY2ZnLnRpbWluZ01vZGVsLFxyXG4gICAgc2FmZXR5X2ZhY3RvcjogY2ZnLnNhZmV0eUZhY3RvcixcclxuICAgIG1heF9ob3VyczogY2ZnLm1heEhvdXJzLFxyXG4gICAgYXNfb2Y6IGRhdGEuYXNPZiB8fCBcImxpdmVcIixcclxuICAgIHFfbWV0aG9kOiBxTWV0aG9kLFxyXG4gICAgcV9jb25maWRlbmNlOiBxQ29uZmlkZW5jZSxcclxuICAgIHFfaW50ZXJwOiBxSW50ZXJwVXNlZCxcclxuICAgIGdhdWdlczogZ2QubWFwKChnKSA9PiAoe1xyXG4gICAgICBzdGF0aW9uX2lkOiBnLnN0YXRpb25faWQsIG5hbWU6IGcubmFtZSwgZGlzY2hhcmdlX2NmczogZy5kaXNjaGFyZ2UsIHRyYWNlX2ttOiBNYXRoLnJvdW5kKGcudHJhY2VfZGlzdCAvIDEwMCkgLyAxMCxcclxuICAgICAgcV9zb3VyY2U6IGcucV9zb3VyY2UgfHwgXCJpdlwiLFxyXG4gICAgICAuLi4oZy51cHN0cmVhbV9hbmNob3IgPyB7XHJcbiAgICAgICAgdXBzdHJlYW1fYW5jaG9yOiB0cnVlLFxyXG4gICAgICAgIGFuY2hvcl9nYXVnZV9xX2NmczogZy5hbmNob3JfZ2F1Z2VfcV9jZnMsXHJcbiAgICAgICAgYW5jaG9yX2dhdWdlX2RhX3NxbWk6IGcuYW5jaG9yX2dhdWdlX2RhX3NxbWksXHJcbiAgICAgICAgYW5jaG9yX3Vwc3RyZWFtX2ttOiBnLmFuY2hvcl91cHN0cmVhbV9tICE9PSBudWxsID8gTWF0aC5yb3VuZChnLmFuY2hvcl91cHN0cmVhbV9tIC8gMTAwKSAvIDEwIDogbnVsbCxcclxuICAgICAgfSA6IHt9KSxcclxuICAgIH0pKSxcclxuICAgIGVyb21fbW9udGg6IHFNZXRob2Quc3RhcnRzV2l0aChcImVyb21cIikgPyBlcm9tTW9udGggOiBudWxsLFxyXG4gICAgd2lkdGhfc291cmNlOiB7IGdsb3dfbWF0Y2hlZF9wb2ludHM6IGdsb3dNYXRjaGVkLCB0b3RhbF9wb2ludHM6IHJvd3MubGVuZ3RoLCBicmFpZGVkX3BvaW50c19mb3JtdWxhX3dpZHRoOiBicmFpZGVkTiB9LFxyXG4gICAgam9ic29uX2RlZ3JhZGVkX3BvaW50czogam9ic29uID8gam9ic29uRGVncmFkZWQgOiBudWxsLFxyXG4gICAgZXJvbV9xYV9zYW5pdGl6ZWRfcG9pbnRzOiBxYVNhbi5uLFxyXG4gICAgZXJvbV9tZWRpYW5fc3BlY2lmaWNfZmxvd19jZnNfa20yOiBxYVNhbi5tZWRpYW5TcGVjLFxyXG4gICAgaW1wb3VuZF9leGNsdXNpb25zX2FwcGxpZWQ6IFsuLi5leGNsdWRlZF0uZmlsdGVyKChjKSA9PiByb3dzLnNvbWUoKHIpID0+IHIuY29taWQgPT09IGMpKSxcclxuICAgIGltcG91bmRfc3RvcF9rbTogc3RvcElkeCAhPT0gbnVsbCA/IE1hdGgucm91bmQocm93c1tzdG9wSWR4XS5jdW1fZGlzdCAvIDEwMCkgLyAxMCA6IG51bGwsXHJcbiAgICBjb2FzdGFsX3N0b3A6IGNvYXN0YWxTdG9wUG9pbnQgPyB7IC4uLmNvYXN0YWxTdG9wUG9pbnQgfSA6IG51bGwsXHJcbiAgICBjb3JyaWRvcjogZGF0YS5jb3JyaWRvck1ldGEgfHwgbnVsbCxcclxuICAgIHRpZGFsOiB0aWRhbEFwcGxpZWQsXHJcbiAgfTtcclxuXHJcbiAgY29uc3QgcmVzdWx0ID0ge1xyXG4gICAgbW9kZTogXCJyaXZlclwiLFxyXG4gICAgcml2ZXJfbmFtZTogcml2ZXJOYW1lLFxyXG4gICAgY29taWQsXHJcbiAgICBhc19vZjogZGF0YS5hc09mIHx8IFwibGl2ZVwiLFxyXG4gICAgc2FmZXR5X2ZhY3RvcjogY2ZnLnNhZmV0eUZhY3RvcixcclxuICAgIHRpbWluZ19tb2RlbDogY2ZnLnRpbWluZ01vZGVsLFxyXG4gICAgcV9tZXRob2Q6IHFNZXRob2QsXHJcbiAgICBxX2NvbmZpZGVuY2U6IHFDb25maWRlbmNlLFxyXG4gICAgZ2F1Z2VzX3VzZWQ6IGdkLm1hcCgoZykgPT4gKHtcclxuICAgICAgc3RhdGlvbl9pZDogZy5zdGF0aW9uX2lkLCBuYW1lOiBnLm5hbWUsXHJcbiAgICAgIGRpc2NoYXJnZTogZy5kaXNjaGFyZ2UsIHRyYWNlX2Rpc3Q6IGcudHJhY2VfZGlzdCxcclxuICAgIH0pKSxcclxuICAgIGRpc3RhbmNlX2ttXzI0aDogZGlzdGFuY2VLbSxcclxuICAgIGF2Z192ZWxvY2l0eV9tcGg6IGF2Z1ZlbCAqIDIuMjM2OTQsXHJcbiAgICBpbXBvdW5kX3N0b3A6IGltcG91bmROb3RlLFxyXG4gICAgaW1wb3VuZF9zdG9wX3BvaW50OiBpbXBvdW5kU3RvcFBvaW50LFxyXG4gICAgY29hc3RhbF9zdG9wX3BvaW50OiBjb2FzdGFsU3RvcFBvaW50LFxyXG4gICAgLy8gcG9seWdvbiBmb3IgdGhlIGNvbnRpbnVhdGlvbiAoZGVsdGEtZ2FwIHRlcm1pbmFscyBzaXQgT1VUU0lERSBpdCDigJQgdGhlXHJcbiAgICAvLyBvcGVuLXdhdGVyIGZldGNoIHNuYXBzIHRoZSBlbnRyeSBwb2ludCBpbik7IG5vdCBwYXJ0IG9mIHJ1blJlY29yZFxyXG4gICAgdGVybWluYWxfd2F0ZXJib2R5OiBjb2FzdGFsU3RvcFBvaW50ID8gZGF0YS50ZXJtaW5hbFdhdGVyIDogbnVsbCxcclxuICAgIGhvdXJseSxcclxuICAgIHNpdGVzLFxyXG4gICAgd2FybmluZ3MsXHJcbiAgICBydW5SZWNvcmQsXHJcbiAgICB0cmFjZTogZGYsIC8vIGZ1bGwgcm93IGFycmF5IGZvciBpbnNwZWN0aW9uL2dlb2pzb24gZXhwb3J0XHJcbiAgfTtcclxuICBsb2coXHJcbiAgICBgICBSRVNVTFQ6ICR7ZGlzdGFuY2VLbS50b0ZpeGVkKDEpfSBrbSBpbiA8PSAke2NmZy5tYXhIb3Vyc30gaCwgYCArXHJcbiAgICBgYXZnICR7cmVzdWx0LmF2Z192ZWxvY2l0eV9tcGgudG9GaXhlZCgyKX0gbXBoLCAke3NpdGVzLmxlbmd0aH0gc2l0ZXMsICR7d2FybmluZ3MubGVuZ3RofSB3YXJuaW5nc2AsXHJcbiAgKTtcclxuICByZXR1cm4gcmVzdWx0O1xyXG59XHJcblxyXG4vKipcclxuICogV2hpY2ggbW9kZWwgZG9lcyBhIGNsaWNrIGdldD8gJ29wZW4td2F0ZXInIHdoZW4gdGhlIHBvaW50IHNpdHMgaW5zaWRlIGFcclxuICogbGFrZS9yZXNlcnZvaXIgcG9seWdvbiAoPj0gbWluTGFrZVNxS20pIOKAlCBVTkxFU1MgYSBub24taW1wb3VuZGVkIHJlYWNoIGlzXHJcbiAqIG5lYXJieSAoZGFtIHRhaWxyYWNlcyBzaXQgaW5zaWRlIHJlc2Vydm9pciBwb2x5Z29uczsgdGhhdCBjbGljayBtZWFucyB0aGVcclxuICogcml2ZXIgYmVsb3cgdGhlIGRhbSkuIFJldHVybnMgeyBtb2RlLCB3YXRlcmJvZHk/IH0g4oCUIHRoZSB3YXRlcmJvZHkgaXNcclxuICogcGFzc2VkIG9uIHNvIHRoZSBvcGVuLXdhdGVyIGZldGNoIHNraXBzIGEgZHVwbGljYXRlIFBJUCBxdWVyeS5cclxuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZXNvbHZlVHJhY2VNb2RlKGxhdCwgbG9uLCBjb25maWcgPSB7fSkge1xyXG4gIGNvbnN0IG93ID0geyAuLi5ERUZBVUxUX09QRU5XQVRFUiwgLi4uKGNvbmZpZy5vcGVuV2F0ZXIgfHwge30pIH07XHJcbiAgaWYgKCFvdy5lbmFibGVkKSByZXR1cm4geyBtb2RlOiBcInJpdmVyXCIgfTtcclxuICAvLyB2MS4xMi4xOiB0aGUgTmF0aW9uYWwgTWFwIE5IRCB3YXRlcmJvZHkgcHJvYmUgaXMgYSBESVNQQVRDSCBoaW50LCBub3QgYSBkZXBlbmRlbmN5LlxyXG4gIC8vIGh5ZHJvLm5hdGlvbmFsbWFwLmdvdiBhbnN3ZXJlZCA1MDQgZm9yIGhvdXJzIG9uIDIwMjYtMDktMjMgYW5kIGV2ZXJ5IHRyYWNlIGNsaWNrIGRpZWRcclxuICAvLyBoZXJlIGJlZm9yZSBOTERJIHdhcyBldmVuIGFza2VkLiBJZiB0aGUgcHJvYmUgZmFpbHMsIHJ1biB0aGUgcml2ZXIgbW9kZWwgKGEgbGFrZSBjbGlja1xyXG4gIC8vIGRlZ3JhZGVzIHRvIGEgcml2ZXIgdHJhY2UgYW5kIHNheXMgc28pIGluc3RlYWQgb2YgZmFpbGluZyB0aGUgd2hvbGUgdHJhY2UuXHJcbiAgY29uc3QgcHJvZ3Jlc3MgPSBwcm9ncmVzc0ZuKGNvbmZpZyk7XHJcbiAgY29uc3QgbmhkSGl0czAgPSBuaGRTdGF0ZS5taXJyb3JIaXRzO1xyXG4gIHByb2dyZXNzKFwiQ2hlY2tpbmcgd2hldGhlciB0aGUgc3BpbGwgcG9pbnQgaXMgaW4gYSBsYWtlIG9yIGVzdHVhcnkgKFVTR1MgTkhEKeKAplwiKTtcclxuICBsZXQgd2I7XHJcbiAgdHJ5IHtcclxuICAgIHdiID0gYXdhaXQgcXVlcnlXYXRlcmJvZHkobGF0LCBsb24sIGNvbmZpZyk7XHJcbiAgfSBjYXRjaCAoZSkge1xyXG4gICAgcmV0dXJuIHsgbW9kZTogXCJyaXZlclwiLCB3YXRlcmJvZHk6IG51bGwsXHJcbiAgICAgICAgICAgICBwcm9iZV9mYWlsZWQ6IGBOSEQgd2F0ZXJib2R5IHByb2JlIHVuYXZhaWxhYmxlICgke1N0cmluZyhlICYmIGUubWVzc2FnZSB8fCBlKS5zbGljZSgwLCA5MCl9KTsgcml2ZXIgbW9kZSBhc3N1bWVkYCB9O1xyXG4gIH1cclxuICBjb25zdCBzb3VyY2Vfbm90ZSA9IG5oZE1pcnJvck5vdGUobmhkSGl0czApO1xyXG4gIGNvbnN0IGxha2VIaXQgPSB3YiAmJiBpc09wZW5XYXRlckJvZHkod2IpICYmIHdiLmFyZWFfc3FrbSA+PSBvdy5taW5MYWtlU3FLbTtcclxuICAvLyB2MS4xMDogbGFyZ2UgRlRZUEUgNDYwIHJpdmVyLUFyZWEgcG9seWdvbnMgYXJlIGVzdHVhcmllcyBpbiBwcmFjdGljZSBvblxyXG4gIC8vIHRoZSBHcmVhdCBMYWtlcyAoU3QuIExvdWlzIEJheSwgRHVsdXRoKSDigJQgc2FtZSB0aWVicmVhayBiZWxvdyBndWFyZHNcclxuICAvLyBvcmRpbmFyeSBiaWctcml2ZXIgY2xpY2tzIChhIGxpdmUgcmVhY2ggd2l0aGluIHJpdmVyT3ZlcnJpZGVNIHdpbnMpXHJcbiAgY29uc3QgZXN0dWFyeUhpdCA9ICFsYWtlSGl0ICYmIHdiICYmIGlzUml2ZXJBcmVhRXN0dWFyeSh3Yiwgb3cpO1xyXG4gIGlmICghbGFrZUhpdCAmJiAhZXN0dWFyeUhpdCkgcmV0dXJuIHsgbW9kZTogXCJyaXZlclwiLCBzb3VyY2Vfbm90ZSB9O1xyXG4gIGNvbnN0IGNmZyA9IHsgLi4uREVGQVVMVF9DT05GSUcsIC4uLmNvbmZpZyB9O1xyXG4gIHRyeSB7XHJcbiAgICBpZiAoYXdhaXQgbmVhclJpdmVyUmVhY2gobGF0LCBsb24sIGNmZy5taW5TdHJlYW1PcmRlciwgb3cucml2ZXJPdmVycmlkZU0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZXhjbHVkZWRJbXBvdW5kbWVudHMoY2ZnKSkpIHtcclxuICAgICAgcmV0dXJuIHsgbW9kZTogXCJyaXZlclwiLCB3YXRlcmJvZHk6IHdiLCBzb3VyY2Vfbm90ZSB9O1xyXG4gICAgfVxyXG4gIH0gY2F0Y2ggeyAvKiB0aWVicmVhayB1bmF2YWlsYWJsZSDihpIgb3BlbiB3YXRlciAodGhlIFBJUCBoaXQgc3RhbmRzKSAqLyB9XHJcbiAgcmV0dXJuIHsgbW9kZTogXCJvcGVuLXdhdGVyXCIsIHdhdGVyYm9keTogd2IsIHNvdXJjZV9ub3RlIH07XHJcbn1cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBydW5UcmFjZShsYXQsIGxvbiwgY29uZmlnID0ge30pIHtcclxuICBjb25zdCBvdyA9IHsgLi4uREVGQVVMVF9PUEVOV0FURVIsIC4uLihjb25maWcub3BlbldhdGVyIHx8IHt9KSB9O1xyXG4gIGNvbnN0IGRpc3AgPSBhd2FpdCByZXNvbHZlVHJhY2VNb2RlKGxhdCwgbG9uLCBjb25maWcpO1xyXG4gIGlmIChkaXNwLm1vZGUgPT09IFwib3Blbi13YXRlclwiKSByZXR1cm4gcnVuT3BlbldhdGVyKGxhdCwgbG9uLCBjb25maWcsIGRpc3Aud2F0ZXJib2R5KTtcclxuICBjb25zdCBkYXRhID0gYXdhaXQgZmV0Y2hUcmFjZURhdGEobGF0LCBsb24sIGNvbmZpZyk7XHJcbiAgY29uc3QgcmVzdWx0ID0gY29tcHV0ZVRyYWNlKGRhdGEsIGNvbmZpZyk7XHJcbiAgaWYgKGRpc3AucHJvYmVfZmFpbGVkKSByZXN1bHQud2FybmluZ3MucHVzaChkaXNwLnByb2JlX2ZhaWxlZCk7XHJcbiAgaWYgKGRpc3Auc291cmNlX25vdGUgJiYgIXJlc3VsdC53YXJuaW5ncy5pbmNsdWRlcyhkaXNwLnNvdXJjZV9ub3RlKSkgcmVzdWx0Lndhcm5pbmdzLnB1c2goZGlzcC5zb3VyY2Vfbm90ZSk7XHJcbiAgaWYgKG93LmVuYWJsZWQgJiYgb3cuY29udGludWVBdEltcG91bmRtZW50ICYmIChyZXN1bHQuaW1wb3VuZF9zdG9wX3BvaW50IHx8IHJlc3VsdC5jb2FzdGFsX3N0b3BfcG9pbnQpKSB7XHJcbiAgICB0cnkge1xyXG4gICAgICByZXN1bHQub3Blbl93YXRlciA9IGF3YWl0IHJ1bk9wZW5XYXRlckNvbnRpbnVhdGlvbihyZXN1bHQsIGNvbmZpZyk7XHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIHJlc3VsdC53YXJuaW5ncy5wdXNoKGBPcGVuLXdhdGVyIGNvbnRpbnVhdGlvbiB1bmF2YWlsYWJsZTogJHtlLm1lc3NhZ2UgfHwgZX1gKTtcclxuICAgIH1cclxuICB9XHJcbiAgcmV0dXJuIHJlc3VsdDtcclxufVxyXG5cclxuLyoqXHJcbiAqIEJvb20gc2l6aW5nIGZyb20gbW9kZWxlZCBoeWRyYXVsaWNzIChwbGFubmluZy1sZXZlbCwgZm9yIEdSUHMgdGhhdCBjYXJyeSBub1xyXG4gKiBlcXVpcG1lbnQgcXVhbnRpdGllcykuIFN0YW5kYXJkIGNvbnRhaW5tZW50IHJ1bGU6IG9pbCBlbnRyYWlucyB1bmRlciBhIGJvb21cclxuICogd2hlbiB0aGUgZmxvdyBjb21wb25lbnQgbm9ybWFsIHRvIGl0IGV4Y2VlZHMgfjAuMzUgbS9zICgwLjcga3QpLCBzbyBpblxyXG4gKiBmYXN0ZXIgd2F0ZXIgdGhlIGJvb20gaXMgYW5nbGVkIHdpdGggc2luKHRoZXRhKSA9IGVudHJhaW5tZW50L3ZlbG9jaXR5IGFuZFxyXG4gKiB0aGUgcmVxdWlyZWQgbGVuZ3RoIGdyb3dzIHRvIHdpZHRoL3Npbih0aGV0YSkuIEFuY2hvciBzZXRzIGZyb20gbGVuZ3RoLlxyXG4gKiBBbmdsZXMgYmVsb3cgfjE1IGRlZyAodiA+IH4xLjM1IG0vcykgYXJlIGZsYWdnZWQ6IHVzZSBjYXNjYWRlZCBzaG9ydGVyIGJvb21zLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGVzdGltYXRlQm9vbU5lZWRzKHdpZHRoTSwgdmVsb2NpdHlNcywgb3B0cyA9IHt9KSB7XHJcbiAgY29uc3QgZW50cmFpbiA9IG9wdHMuZW50cmFpbm1lbnRNcyA/PyAwLjM1O1xyXG4gIGNvbnN0IHJlc2VydmVQY3QgPSBvcHRzLnJlc2VydmVQY3QgPz8gMjA7XHJcbiAgY29uc3QgYW5jaG9yU3BhY2luZ0Z0ID0gb3B0cy5hbmNob3JTcGFjaW5nRnQgPz8gMTAwO1xyXG4gIGlmICghKHdpZHRoTSA+IDApIHx8ICEodmVsb2NpdHlNcyA+PSAwKSkgcmV0dXJuIG51bGw7XHJcbiAgY29uc3Qgc2luVGhldGEgPSB2ZWxvY2l0eU1zID4gZW50cmFpbiA/IGVudHJhaW4gLyB2ZWxvY2l0eU1zIDogMTtcclxuICBjb25zdCBhbmdsZURlZyA9IChNYXRoLmFzaW4oc2luVGhldGEpICogMTgwKSAvIE1hdGguUEk7XHJcbiAgY29uc3QgbGVuZ3RoRnQgPSAod2lkdGhNIC8gc2luVGhldGEpICogMy4yODA4NCAqICgxICsgcmVzZXJ2ZVBjdCAvIDEwMCk7XHJcbiAgY29uc3QgYm9vbUZ0ID0gTWF0aC5jZWlsKGxlbmd0aEZ0IC8gNTApICogNTA7IC8vIHJvdW5kIHVwIHRvIDUwLWZ0IHN0aWNrc1xyXG4gIGNvbnN0IGFuY2hvcnMgPSBNYXRoLm1heCgyLCBNYXRoLmNlaWwoYm9vbUZ0IC8gYW5jaG9yU3BhY2luZ0Z0KSArIDEpO1xyXG4gIHJldHVybiB7XHJcbiAgICBib29tX2Z0OiBib29tRnQsXHJcbiAgICBib29tX2FuZ2xlX2RlZzogTWF0aC5yb3VuZChhbmdsZURlZyksXHJcbiAgICBhbmNob3JzLFxyXG4gICAgZGVmbGVjdGlvbjogdmVsb2NpdHlNcyA+IGVudHJhaW4sXHJcbiAgICBjYXNjYWRlX2FkdmlzZWQ6IGFuZ2xlRGVnIDwgMTUsIC8vIHRvbyBmYXN0IGZvciBhIHNpbmdsZSBzd2VlcCDigJQgY2FzY2FkZSBib29tc1xyXG4gIH07XHJcbn1cclxuXHJcbi8qKiBUcmFjZSBsaW5lICsgaG91cmx5IG1hcmtlcnMgYXMgYSBHZW9KU09OIEZlYXR1cmVDb2xsZWN0aW9uICh3aWRnZXQgcHJldmlldykuICovXHJcbmV4cG9ydCBmdW5jdGlvbiB0b0dlb0pzb24ocmVzdWx0KSB7XHJcbiAgY29uc3QgZGYgPSByZXN1bHQudHJhY2U7XHJcbiAgY29uc3QgZmMgPSB7XHJcbiAgICB0eXBlOiBcIkZlYXR1cmVDb2xsZWN0aW9uXCIsXHJcbiAgICBmZWF0dXJlczogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdHlwZTogXCJGZWF0dXJlXCIsXHJcbiAgICAgICAgcHJvcGVydGllczoge1xyXG4gICAgICAgICAga2luZDogXCJ0cmFjZVwiLCByaXZlcjogcmVzdWx0LnJpdmVyX25hbWUsXHJcbiAgICAgICAgICBkaXN0YW5jZV9rbV8yNGg6IHJlc3VsdC5kaXN0YW5jZV9rbV8yNGgsXHJcbiAgICAgICAgfSxcclxuICAgICAgICBnZW9tZXRyeToge1xyXG4gICAgICAgICAgdHlwZTogXCJMaW5lU3RyaW5nXCIsXHJcbiAgICAgICAgICBjb29yZGluYXRlczogZGYubWFwKChyKSA9PiBbXHJcbiAgICAgICAgICAgIE1hdGgucm91bmQoci5sb24gKiAxZTYpIC8gMWU2LCBNYXRoLnJvdW5kKHIubGF0ICogMWU2KSAvIDFlNixcclxuICAgICAgICAgIF0pLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gIH07XHJcbiAgZm9yIChjb25zdCBoIG9mIHJlc3VsdC5ob3VybHkpIHtcclxuICAgIGZjLmZlYXR1cmVzLnB1c2goe1xyXG4gICAgICB0eXBlOiBcIkZlYXR1cmVcIixcclxuICAgICAgcHJvcGVydGllczogeyBraW5kOiBcImhvdXJcIiwgaG91cjogaC5ob3VyLCBjdW1fZGlzdF9rbTogaC5jdW1fZGlzdF9rbSwgdmVsb2NpdHlfbXBoOiBoLnZlbG9jaXR5X21waCB9LFxyXG4gICAgICBnZW9tZXRyeToge1xyXG4gICAgICAgIHR5cGU6IFwiUG9pbnRcIixcclxuICAgICAgICBjb29yZGluYXRlczogW01hdGgucm91bmQoaC5sb24gKiAxZTYpIC8gMWU2LCBNYXRoLnJvdW5kKGgubGF0ICogMWU2KSAvIDFlNl0sXHJcbiAgICAgIH0sXHJcbiAgICB9KTtcclxuICB9XHJcbiAgaWYgKHJlc3VsdC5vcGVuX3dhdGVyKSB7XHJcbiAgICBmYy5mZWF0dXJlcy5wdXNoKC4uLnRvT3BlbldhdGVyR2VvSnNvbihyZXN1bHQub3Blbl93YXRlcikuZmVhdHVyZXMpO1xyXG4gIH1cclxuICByZXR1cm4gZmM7XHJcbn1cclxuXHJcbi8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cclxuLy8gT1BFTi1XQVRFUiBNT0RFICh2MS43KSDigJQgbGFrZXMgJiByZXNlcnZvaXJzXHJcbi8vXHJcbi8vIEdOT01FLXN0eWxlIExhZ3JhbmdpYW4gcGFydGljbGUgdHJhbnNwb3J0IChOT0FBIFRlY2ggRG9jIE5PUyBPUiZSIDQwLFxyXG4vLyBwdWJsaWMgZG9tYWluOyBhbGdvcml0aG1zIHZhbGlkYXRlZCBhZ2FpbnN0IGl0cyBjbG9zZWQgZm9ybXMgaW5cclxuLy8gb3BlbndhdGVyLXNwaWtlL3Rlc3RfY29yZS5tanMg4oCUIDE4LzE4KS4gV2luZC1kcmlmdCBvbmx5OiBmb3IgcmVzZXJ2b2lyc1xyXG4vLyB3aXRoIG5vIG9wZXJhdGlvbmFsIGN1cnJlbnQgbW9kZWwgdGhpcyBJUyBhY2NlcHRlZCByZXNwb25kZXIgcHJhY3RpY2VcclxuLy8gKHRoZSBcIjMlIG9mIHdpbmQgdG93YXJkIHRoZSBkb3dud2luZCBzaG9yZVwiIHJ1bGUsIGRvbmUgcHJvcGVybHkgd2l0aCBhblxyXG4vLyBob3VybHkgZm9yZWNhc3QgKyBtaW5pbXVtLXJlZ3JldCB1bmNlcnRhaW50eSBzZXQpLlxyXG4vL1xyXG4vLyBHb3RjaGFzIGhvbm9yZWQgKHNwaWtlIGZpbmRpbmdzKTpcclxuLy8gICAxLiBleHBsaWNpdCB3aW5kYWdlIHBlcnNpc3RlbmNlIGFuZCBHTk9NRSdzIEFwcC4gQyBzcXJ0KHBlcnNpc3QvZHQpXHJcbi8vICAgICAgcmFuZ2UgcmVzY2FsZSBET1VCTEUtQ09VTlQg4oCUIHJlc2NhbGUgb25seSB3aGVuIGR0ID4gcGVyc2lzdGVuY2VcclxuLy8gICAyLiBOSEQgTWFwU2VydmVyIGZpZWxkIG5hbWVzIGFyZSBVUFBFUkNBU0UgKEdOSVNfTkFNRSwgQVJFQVNRS00sIEZUWVBFKVxyXG4vLyAgIDMuIHdhdGVyYm9keSBxdWVyeSBuZWVkcyBtYXhBbGxvd2FibGVPZmZzZXQgKH4zMCBtKSBvciBGbGF0aGVhZC1zaXplXHJcbi8vICAgICAgcG9seWdvbnMgcmV0dXJuIHRob3VzYW5kcyBvZiB2ZXJ0aWNlczsgTXVsdGlQb2x5Z29uIHJpbmdzIGZsYXR0ZW5lZFxyXG4vLyAgICAgIChpc2xhbmRzIGJlYWNoIHBhcnRpY2xlcyB0b28pXHJcbi8vICAgNC4gcmVmbG9hdEhhbGZMaWZlSHIgPD0gMCB3b3VsZCBtZWFuIElOU1RBTlQgcmVmbG9hdCDigJQgdHJlYXRlZCBhcyBcIm9mZlwiXHJcbi8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cclxuXHJcbmNvbnN0IE5IRF9XQVRFUkJPRFlfVVJMID1cclxuICBcImh0dHBzOi8vaHlkcm8ubmF0aW9uYWxtYXAuZ292L2FyY2dpcy9yZXN0L3NlcnZpY2VzL25oZC9NYXBTZXJ2ZXIvMTIvcXVlcnlcIjtcclxuLy8gbWFyaW5lIHdhdGVyIChTZWFPY2VhbiA0NDUsIHNvbWUgZXN0dWFyaWVzKSBsaXZlcyBpbiB0aGUgTkhEICpBcmVhKiBsYXllcixcclxuLy8gbm90IFdhdGVyYm9keSDigJQgZS5nLiBCZWxsaW5naGFtIEJheSBpcyBvbmx5IGluIGxheWVyIDkgKFwiUHVnZXQgU291bmRcIilcclxuY29uc3QgTkhEX0FSRUFfVVJMID1cclxuICBcImh0dHBzOi8vaHlkcm8ubmF0aW9uYWxtYXAuZ292L2FyY2dpcy9yZXN0L3NlcnZpY2VzL25oZC9NYXBTZXJ2ZXIvOS9xdWVyeVwiO1xyXG5cclxuLy8gLS0tLSB2MS4xMi4yOiBOYXRpb25hbCBNYXAgTkhEIGFjY2VzcyDigJQgYnVkZ2V0LCBicmVha2VyLCBOSERQbHVzIE1SIG1pcnJvciAtLS0tXHJcbi8vXHJcbi8vIGh5ZHJvLm5hdGlvbmFsbWFwLmdvdiBpcyB0aGUgb25seSBob3N0IHRoZSBlbmdpbmUgdGFsa3MgdG8gYmVzaWRlc1xyXG4vLyBhcGkud2F0ZXIudXNncy5nb3YsIGFuZCBpdCBpcyB0aGUgb25lIHRoYXQgZmFpbHM6IHRoZSBtYXAtc2VydmljZSByb290IHN0aWxsXHJcbi8vIGFuc3dlcnMgd2hpbGUgaXRzIHF1ZXJ5IHdvcmtlcnMgaGFuZyAoSFRUUCAwMDApIG9yIDUwNCBmb3IgaG91cnMgKDIwMjYtMDktMjMsXHJcbi8vIDIwMjYtMTAtMDksIDIwMjYtMTAtMTMpLiBFdmVyeSBwb2x5Z29uIHF1ZXJ5IHVzZWQgdG8gaW5oZXJpdCBnZXRKc29uJ3NcclxuLy8gMyB4IDkwIHMgYnVkZ2V0LCBzbyBhIGRpc3BhdGNoIEhJTlQgY291bGQgY29zdCA0LjUgbWludXRlcyBhbmQgYSByaXZlciB0cmFjZVxyXG4vLyBtYWtlcyB1cCB0byBmaXZlIHN1Y2ggcHJvYmVzLiBOb3cgZWFjaCBOYXRpb25hbCBNYXAgY2FsbCBnZXRzIE5IRF9USU1FT1VUX01TXHJcbi8vIChvbmUgdHJ5KTsgb24gZmFpbHVyZSB0aGUgaG9zdCBpcyBtYXJrZWQgZG93biBmb3IgTkhEX0JSRUFLRVJfTVMgc28gbGF0ZXJcclxuLy8gcHJvYmVzIHNraXAgaXQsIGFuZCB0aGUgc2FtZSBxdWVyeSBydW5zIGFnYWluc3QgdGhlIE5IRFBsdXMgTVIgbWlycm9yIG9uIHRoZVxyXG4vLyBVU0dTIGdlb3NlcnZlciAod21hZGF0YTpuaGR3YXRlcmJvZHkgLyB3bWFkYXRhOm5oZGFyZWEpIOKAlCB0aGUgaG9zdCBOTERJXHJcbi8vIGFscmVhZHkgbGl2ZXMgb24sIHNvIHRoaXMgYWRkcyBubyBuZXcgcG9pbnQgb2YgZmFpbHVyZS4gTVIgc2hvcmVsaW5lcyBhcmVcclxuLy8gY29hcnNlciAoMToxMDBrIHZzIEhSKSBhbmQgbWFyaW5lIEZUWVBFcyBjb21lIGJhY2sgYXMgc3RyaW5ncyAoU2VhT2NlYW4sXHJcbi8vIEJheUlubGV0LCBFc3R1YXJ5KTsgdGhlIGZ0eXBlIHByZWRpY2F0ZXMgYWNjZXB0IGJvdGggZm9ybXMgYW5kIG1pcnJvclxyXG4vLyBmZWF0dXJlcyBhcmUgbm9ybWFsaXplZCB0byB0aGUgSFIgcHJvcGVydHkgbmFtZXMsIHNvIGV2ZXJ5IGRvd25zdHJlYW0gcmVhZGVyXHJcbi8vIGlzIHVuY2hhbmdlZC4gUmVzdWx0cyBjYXJyeSBhbiBuaGRfbWlycm9yX25vdGUgd2FybmluZyB3aGVuZXZlciB0aGUgbWlycm9yXHJcbi8vIGFuc3dlcmVkLiBUaGUgcHJpbWFyeSBpcyBzdGlsbCBwcmVmZXJyZWQgd2hlbiBoZWFsdGh5LCBzbyBnb2xkZW4gYW5kXHJcbi8vIG9wZW4td2F0ZXIgZml4dHVyZXMgYXJlIHVuYWZmZWN0ZWQgdW5sZXNzIHRoZSBOYXRpb25hbCBNYXAgaXMgYWN0dWFsbHkgZG93bi5cclxuY29uc3QgTkhEX1RJTUVPVVRfTVMgPSAxNTAwMDtcclxuY29uc3QgTkhEX0JSRUFLRVJfTVMgPSA1ICogNjAgKiAxMDAwO1xyXG5jb25zdCBOSERfTEFZRVIgPSB7XHJcbiAgd2F0ZXJib2R5OiB7IHVybDogTkhEX1dBVEVSQk9EWV9VUkwsIG1pcnJvcjogXCJ3bWFkYXRhOm5oZHdhdGVyYm9keVwiIH0sXHJcbiAgYXJlYTogeyB1cmw6IE5IRF9BUkVBX1VSTCwgbWlycm9yOiBcIndtYWRhdGE6bmhkYXJlYVwiIH0sXHJcbn07XHJcbi8vIEhSIE1hcFNlcnZlciBGVFlQRSBjb2RlcyAtPiBOSERQbHVzIE1SIGZ0eXBlIHN0cmluZ3NcclxuY29uc3QgTkhEX0ZUWVBFX05BTUVTID0ge1xyXG4gIDM5MDogW1wiTGFrZVBvbmRcIl0sIDQzNjogW1wiUmVzZXJ2b2lyXCJdLCA0NDU6IFtcIlNlYU9jZWFuXCIsIFwiQmF5SW5sZXRcIl0sXHJcbiAgNDkzOiBbXCJFc3R1YXJ5XCJdLCA0NjA6IFtcIlN0cmVhbVJpdmVyXCJdLFxyXG59O1xyXG5jb25zdCBuaGRTdGF0ZSA9IHsgZG93blVudGlsOiAwLCBsYXN0RXJyb3I6IG51bGwsIG1pcnJvckhpdHM6IDAgfTtcclxuXHJcbi8qKiBCcmVha2VyIC8gbWlycm9yIHN0YXRlIGZvciBkaWFnbm9zdGljcyAod2lkZ2V0IHN0YXR1cywgd29ya2VyIGxvZ3MpLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gbmhkU3RhdHVzKCkge1xyXG4gIHJldHVybiB7IGJyZWFrZXJPcGVuOiBEYXRlLm5vdygpIDwgbmhkU3RhdGUuZG93blVudGlsLCBkb3duVW50aWw6IG5oZFN0YXRlLmRvd25VbnRpbCxcclxuICAgICAgICAgICBsYXN0RXJyb3I6IG5oZFN0YXRlLmxhc3RFcnJvciwgbWlycm9ySGl0czogbmhkU3RhdGUubWlycm9ySGl0cyB9O1xyXG59XHJcbi8qKiBNYWtlIHRoZSBuZXh0IE5hdGlvbmFsIE1hcCBjYWxsIHRyeSB0aGUgcHJpbWFyeSBhZ2FpbiAodGVzdHMsIG1hbnVhbCByZXRyeSkuICovXHJcbmV4cG9ydCBmdW5jdGlvbiByZXNldE5oZEJyZWFrZXIoKSB7IG5oZFN0YXRlLmRvd25VbnRpbCA9IDA7IG5oZFN0YXRlLmxhc3RFcnJvciA9IG51bGw7IH1cclxuXHJcbi8qKiBXYXJuaW5nIHRleHQgd2hlbiB0aGUgbWlycm9yIGFuc3dlcmVkIHNpbmNlIGBzaW5jZUhpdHNgLCBlbHNlIG51bGwuICovXHJcbmZ1bmN0aW9uIG5oZE1pcnJvck5vdGUoc2luY2VIaXRzKSB7XHJcbiAgaWYgKG5oZFN0YXRlLm1pcnJvckhpdHMgPD0gc2luY2VIaXRzKSByZXR1cm4gbnVsbDtcclxuICByZXR1cm4gYFVTR1MgTmF0aW9uYWwgTWFwIE5IRCB1bmF2YWlsYWJsZSAoJHtuaGRTdGF0ZS5sYXN0RXJyb3IgfHwgXCJubyByZXNwb25zZVwifSkg4oCUIGAgK1xyXG4gICAgYGxha2UvZXN0dWFyeSBwb2x5Z29ucyBjYW1lIGZyb20gdGhlIE5IRFBsdXMgTVIgbWlycm9yIChVU0dTIGdlb3NlcnZlcik6IGNvYXJzZXIgc2hvcmVsaW5lcywgYCArXHJcbiAgICBgc29tZSBuYW1lcyBtYXkgZGlmZmVyLiBSZS1ydW4gb25jZSBVU0dTIHJlY292ZXJzIGlmIGFuIG9wZW4td2F0ZXIgcmVzdWx0IG1hdHRlcnMuYDtcclxufVxyXG5cclxuLyoqIE9uZSBOSEQgcG9seWdvbiBxdWVyeSwgcHJpbWFyeSB0aGVuIG1pcnJvci4gcSA9IHsgcGlwOiBbbGF0LCBsb25dIH0gb3JcclxuICogIHsgZW52OiBbbGF0MCwgbG9uMCwgbGF0MSwgbG9uMV0gfTsgZnR5cGVzID0gSFIgRlRZUEUgY29kZXMsIG9yIG51bGwgZm9yIGFsbC5cclxuICogIFJldHVybnMgeyBmZWF0dXJlcywgc291cmNlIH0gd2l0aCBwcm9wZXJ0aWVzIG5vcm1hbGl6ZWQgdG8gdGhlIEhSIG5hbWVzXHJcbiAqICAoR05JU19OQU1FLCBBUkVBU1FLTSwgRlRZUEUsIFBFUk1BTkVOVF9JREVOVElGSUVSKSB3aGljaGV2ZXIgc291cmNlIGFuc3dlcmVkLiAqL1xyXG5hc3luYyBmdW5jdGlvbiBuaGRGZWF0dXJlcyhsYXllciwgcSwgZnR5cGVzID0gbnVsbCwgcHJvZ3Jlc3MgPSAoKSA9PiB7fSkge1xyXG4gIGNvbnN0IEwgPSBOSERfTEFZRVJbbGF5ZXJdO1xyXG4gIGlmIChEYXRlLm5vdygpID49IG5oZFN0YXRlLmRvd25VbnRpbCkge1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgcGFyYW1zID0ge1xyXG4gICAgICAgIGdlb21ldHJ5OiBxLnBpcFxyXG4gICAgICAgICAgPyBgJHtxLnBpcFsxXX0sJHtxLnBpcFswXX1gXHJcbiAgICAgICAgICA6IEpTT04uc3RyaW5naWZ5KHsgeG1pbjogcS5lbnZbMV0sIHltaW46IHEuZW52WzBdLCB4bWF4OiBxLmVudlszXSwgeW1heDogcS5lbnZbMl0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH0gfSksXHJcbiAgICAgICAgZ2VvbWV0cnlUeXBlOiBxLnBpcCA/IFwiZXNyaUdlb21ldHJ5UG9pbnRcIiA6IFwiZXNyaUdlb21ldHJ5RW52ZWxvcGVcIixcclxuICAgICAgICBpblNSOiBcIjQzMjZcIixcclxuICAgICAgICBzcGF0aWFsUmVsOiBcImVzcmlTcGF0aWFsUmVsSW50ZXJzZWN0c1wiLFxyXG4gICAgICAgIC8vIFBFUk1BTkVOVF9JREVOVElGSUVSICh2MS4xMSkgaWRlbnRpZmllcyB0aGUgcG9seWdvbiBmb3IgZG9tYWluIGRlLWR1cGluZ1xyXG4gICAgICAgIG91dEZpZWxkczogXCJHTklTX05BTUUsQVJFQVNRS00sRlRZUEUsUEVSTUFORU5UX0lERU5USUZJRVJcIiwgLy8gVVBQRVJDQVNFIG9uIHRoaXMgbGF5ZXJcclxuICAgICAgICByZXR1cm5HZW9tZXRyeTogXCJ0cnVlXCIsXHJcbiAgICAgICAgbWF4QWxsb3dhYmxlT2Zmc2V0OiBcIjAuMDAwM1wiLFxyXG4gICAgICAgIGY6IFwiZ2VvanNvblwiLFxyXG4gICAgICB9O1xyXG4gICAgICBpZiAoZnR5cGVzICYmIGZ0eXBlcy5sZW5ndGgpIHBhcmFtcy53aGVyZSA9IGBGVFlQRSBJTiAoJHtmdHlwZXMuam9pbihcIiwgXCIpfSlgO1xyXG4gICAgICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihMLnVybCwgeyBwYXJhbXMsIHRyaWVzOiAxLCB0aW1lb3V0TXM6IE5IRF9USU1FT1VUX01TIH0pO1xyXG4gICAgICAvLyBBcmNHSVMgcmVwb3J0cyBxdWVyeS13b3JrZXIgZmFpbHVyZXMgYXMgSFRUUCAyMDAgKyB7ZXJyb3J9IOKAlCB0aGF0IGlzIGFuIG91dGFnZSB0b29cclxuICAgICAgaWYgKGogJiYgai5lcnJvcikgdGhyb3cgbmV3IEVycm9yKGBOSEQgJHtqLmVycm9yLmNvZGUgfHwgXCJcIn0gJHtqLmVycm9yLm1lc3NhZ2UgfHwgXCJxdWVyeSBlcnJvclwifWAudHJpbSgpKTtcclxuICAgICAgcmV0dXJuIHsgZmVhdHVyZXM6IGouZmVhdHVyZXMgfHwgW10sIHNvdXJjZTogXCJuaGRcIiB9O1xyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBuaGRTdGF0ZS5kb3duVW50aWwgPSBEYXRlLm5vdygpICsgTkhEX0JSRUFLRVJfTVM7XHJcbiAgICAgIGNvbnN0IG1zZyA9IFN0cmluZyhlICYmIGUubWVzc2FnZSB8fCBlKTtcclxuICAgICAgbmhkU3RhdGUubGFzdEVycm9yID0gL0Fib3J0RXJyb3J8YWJvcnRlZC9pLnRlc3QobXNnKVxyXG4gICAgICAgID8gYG5vIHJlc3BvbnNlIHdpdGhpbiAke05IRF9USU1FT1VUX01TIC8gMTAwMH0gc2BcclxuICAgICAgICA6IG1zZy5yZXBsYWNlKC9eaHR0cHM/OlxcUysgZmFpbGVkIGFmdGVyIFxcZCsgdHJpZXM6IC8sIFwiXCIpLnNsaWNlKDAsIDEwMCk7XHJcbiAgICAgIHByb2dyZXNzKFwiVVNHUyBOYXRpb25hbCBNYXAgTkhEIGlzIG5vdCByZXNwb25kaW5nIOKAlCBzd2l0Y2hpbmcgdG8gdGhlIE5IRFBsdXMgbWlycm9y4oCmXCIpO1xyXG4gICAgfVxyXG4gIH1cclxuICBjb25zdCBjcWwgPSBbcS5waXBcclxuICAgID8gYElOVEVSU0VDVFModGhlX2dlb20sIFBPSU5UKCR7cS5waXBbMF19ICR7cS5waXBbMV19KSlgIC8vIGxhdCBsb24g4oCUIGdvdGNoYSAxIGF4aXMgb3JkZXJcclxuICAgIDogYEJCT1godGhlX2dlb20sICR7cS5lbnZbMF19LCAke3EuZW52WzFdfSwgJHtxLmVudlsyXX0sICR7cS5lbnZbM119KWBdO1xyXG4gIGlmIChmdHlwZXMgJiYgZnR5cGVzLmxlbmd0aCkge1xyXG4gICAgY29uc3QgbmFtZXMgPSBmdHlwZXMuZmxhdE1hcCgoYykgPT4gTkhEX0ZUWVBFX05BTUVTW2NdIHx8IFtdKTtcclxuICAgIGNxbC5wdXNoKGBmdHlwZSBJTiAoJHtuYW1lcy5tYXAoKG4pID0+IGAnJHtufSdgKS5qb2luKFwiLCBcIil9KWApO1xyXG4gIH1cclxuICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihHRU9TRVJWRVIsIHtcclxuICAgIGRhdGE6IHtcclxuICAgICAgc2VydmljZTogXCJXRlNcIiwgdmVyc2lvbjogXCIyLjAuMFwiLCByZXF1ZXN0OiBcIkdldEZlYXR1cmVcIiwgdHlwZU5hbWU6IEwubWlycm9yLFxyXG4gICAgICBvdXRwdXRGb3JtYXQ6IFwiYXBwbGljYXRpb24vanNvblwiLCBjcWxfZmlsdGVyOiBjcWwuam9pbihcIiBBTkQgXCIpLFxyXG4gICAgICBwcm9wZXJ0eU5hbWU6IFwiY29taWQsZ25pc19uYW1lLGFyZWFzcWttLGZ0eXBlLHRoZV9nZW9tXCIsXHJcbiAgICB9LFxyXG4gICAgdHJpZXM6IDIsIHRpbWVvdXRNczogMzAwMDAsXHJcbiAgfSk7XHJcbiAgbmhkU3RhdGUubWlycm9ySGl0cysrO1xyXG4gIGNvbnN0IGZlYXR1cmVzID0gKGouZmVhdHVyZXMgfHwgW10pLm1hcCgoZikgPT4ge1xyXG4gICAgY29uc3QgcCA9IGYucHJvcGVydGllcyB8fCB7fTtcclxuICAgIGNvbnN0IG5hbWUgPSBTdHJpbmcocC5nbmlzX25hbWUgfHwgXCJcIikudHJpbSgpO1xyXG4gICAgcmV0dXJuIHsgLi4uZiwgcHJvcGVydGllczoge1xyXG4gICAgICBHTklTX05BTUU6IG5hbWUgfHwgbnVsbCwgQVJFQVNRS006IHAuYXJlYXNxa20gPz8gbnVsbCwgRlRZUEU6IHAuZnR5cGUgPz8gbnVsbCxcclxuICAgICAgUEVSTUFORU5UX0lERU5USUZJRVI6IHAuY29taWQgIT0gbnVsbCA/IGBtcjoke3AuY29taWR9YCA6IG51bGwgfSB9O1xyXG4gIH0pO1xyXG4gIHJldHVybiB7IGZlYXR1cmVzLCBzb3VyY2U6IFwibWlycm9yXCIgfTtcclxufVxyXG5jb25zdCBPUEVOX01FVEVPX1VSTCA9IFwiaHR0cHM6Ly9hcGkub3Blbi1tZXRlby5jb20vdjEvZm9yZWNhc3RcIjtcclxuY29uc3QgTV9QRVJfREVHX0xBVCA9IDExMTEyMC4wMDAyNDsgLy8gR05PTUUgVGVjaCBEb2Mgwqc0XHJcblxyXG4vLyBOSEQgRlR5cGU6IDM5MCBMYWtlUG9uZCwgNDM2IFJlc2Vydm9pciwgNDkzIEVzdHVhcnksIDQ0NSBTZWFPY2VhbiAobnVtZXJpY1xyXG4vLyBvbiB0aGUgTWFwU2VydmVyOyBhY2NlcHQgdGhlIHN0cmluZyBmb3JtcyBmb3Igcm9idXN0bmVzcykuIEVzdHVhcnkvU2VhT2NlYW5cclxuLy8gPSBjb2FzdGFsIOKAlCB0aGUgcGFydGljbGUgbW9kZWwgYWRkcyBhIGJsZW5kZWQgdGlkYWwtY3VycmVudCBmaWVsZCAoVGllciAzKS5cclxuZXhwb3J0IGZ1bmN0aW9uIGlzT3BlbldhdGVyQm9keSh3Yikge1xyXG4gIGNvbnN0IGYgPSB3YiAmJiB3Yi5mdHlwZTtcclxuICByZXR1cm4gZiA9PT0gMzkwIHx8IGYgPT09IDQzNiB8fCBmID09PSA0OTMgfHwgZiA9PT0gNDQ1IHx8XHJcbiAgICBmID09PSBcIkxha2VQb25kXCIgfHwgZiA9PT0gXCJSZXNlcnZvaXJcIiB8fCBmID09PSBcIkVzdHVhcnlcIiB8fCBmID09PSBcIlNlYU9jZWFuXCIgfHwgZiA9PT0gXCJCYXlJbmxldFwiO1xyXG59XHJcbmV4cG9ydCBmdW5jdGlvbiBpc0NvYXN0YWxCb2R5KHdiKSB7XHJcbiAgY29uc3QgZiA9IHdiICYmIHdiLmZ0eXBlO1xyXG4gIHJldHVybiBmID09PSA0OTMgfHwgZiA9PT0gNDQ1IHx8IGYgPT09IFwiRXN0dWFyeVwiIHx8IGYgPT09IFwiU2VhT2NlYW5cIiB8fCBmID09PSBcIkJheUlubGV0XCI7XHJcbn1cclxuLyoqIHYxLjEwOiBsYXJnZSBGVFlQRSA0NjAgXCJTdHJlYW1SaXZlclwiIEFyZWEgcG9seWdvbnMgYWN0IGFzIGVzdHVhcmllcyBvbiB0aGVcclxuICogIEdyZWF0IExha2VzIOKAlCBEdWx1dGgncyBTdC4gTG91aXMgQmF5IGVzdHVhcnkgaGFzIE5PIFdhdGVyYm9keSBwb2x5Z29uLCBvbmx5XHJcbiAqICBhbiB1bm5hbWVkIDMwIGttwrIgcml2ZXItQXJlYSBwb2x5Z29uLiBFbGlnaWJsZSBmb3Igb3Blbi13YXRlciB0cmVhdG1lbnRcclxuICogIHdoZW4gYmlnZ2VyIHRoYW4gb3cucml2ZXJBcmVhRGlzcGF0Y2hTcUttICgwIGRpc2FibGVzKS4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGlzUml2ZXJBcmVhRXN0dWFyeSh3Yiwgb3cpIHtcclxuICBjb25zdCBmID0gd2IgJiYgd2IuZnR5cGU7XHJcbiAgcmV0dXJuIChmID09PSA0NjAgfHwgZiA9PT0gXCJTdHJlYW1SaXZlclwiKSAmJlxyXG4gICAgb3cucml2ZXJBcmVhRGlzcGF0Y2hTcUttID4gMCAmJiB3Yi5hcmVhX3Nxa20gPj0gb3cucml2ZXJBcmVhRGlzcGF0Y2hTcUttO1xyXG59XHJcblxyXG4vKiogSXMgdGhpcyB3YXRlcmJvZHkgYmlnIGVub3VnaCAvIG1hcmluZSBlbm91Z2ggdG8gcnVuIHRoZSBwYXJ0aWNsZSBtb2RlbCBpbj9cclxuICogIHYxLjExOiBzaGFyZWQgYnkgdGhlIHRlcm1pbmFsLXdhdGVyIHByb2JlIChmZXRjaFRyYWNlRGF0YSkgYW5kIHRoZVxyXG4gKiAgY29udGludWF0aW9uIHJlc2N1ZSAoZmV0Y2hPcGVuV2F0ZXJEYXRhKSwgd2hpY2ggcHJldmlvdXNseSBhY2NlcHRlZCBBTllcclxuICogIHBvbHlnb24g4oCUIGEgcGhhbnRvbSBkYW0gdGhlbiBwcm9kdWNlZCBhIDEsMDAwLXBhcnRpY2xlIHBsdW1lIGluc2lkZSBhXHJcbiAqICAwLjE0IGttwrIgcml2ZXItQXJlYSBzbGl2ZXIgb24gdGhlIEVsd2hhLiBBIHJpdmVyIGNoYW5uZWwgaXMgbm90IG9wZW4gd2F0ZXIuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBhY2NlcHRzT3BlbldhdGVyKHdiLCBvdykge1xyXG4gIHJldHVybiAhIXdiICYmIChpc0NvYXN0YWxCb2R5KHdiKSB8fFxyXG4gICAgKGlzT3BlbldhdGVyQm9keSh3YikgJiYgKHdiLmFyZWFfc3FrbSB8fCAwKSA+PSBvdy5taW5MYWtlU3FLbSkgfHxcclxuICAgIGlzUml2ZXJBcmVhRXN0dWFyeSh3Yiwgb3cpKTtcclxufVxyXG5cclxuLyoqXHJcbiAqIE5lYXJlc3QgZmxvd2xpbmUgcmVhY2ggd2l0aGluIHJhZGl1c00gKHdiYXJlYXR5cGUgaW5jbHVkZWQpIOKAlCBkaXNwYXRjaFxyXG4gKiB0aWVicmVhazogTkhEIHJlc2Vydm9pciBwb2x5Z29ucyBleHRlbmQgb3ZlciBkYW0gdGFpbHJhY2VzLCBhbmQgYSBjbGlja1xyXG4gKiB0aGVyZSBtZWFucyB0aGUgUklWRVIgYmVsb3csIG5vdCB0aGUgcG9vbCAoY2F1Z2h0IGxpdmUgYXQgQW1lcmljYW4gRmFsbHM6XHJcbiAqIHRoZSByZXNlcnZvaXIgcG9seWdvbiBjb250YWlucyB0aGUgdGFpbHJhY2UgYXQgNDIuNzgwMywtMTEyLjg3NjcpLlxyXG4gKi9cclxuYXN5bmMgZnVuY3Rpb24gbmVhclJpdmVyUmVhY2gobGF0LCBsb24sIG1pbk9yZGVyLCByYWRpdXNNLCBleGNsdWRlZCA9IG51bGwpIHtcclxuICBjb25zdCBib3ggPSByYWRpdXNNIC8gMTExMDAwOyAvLyBkZWdyZWVzLCBnZW5lcm91cyBhdCB0aGVzZSBsYXRpdHVkZXNcclxuICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihHRU9TRVJWRVIsIHtcclxuICAgIGRhdGE6IHtcclxuICAgICAgc2VydmljZTogXCJXRlNcIiwgdmVyc2lvbjogXCIyLjAuMFwiLCByZXF1ZXN0OiBcIkdldEZlYXR1cmVcIixcclxuICAgICAgdHlwZU5hbWU6IFwid21hZGF0YTpuaGRmbG93bGluZV9uZXR3b3JrXCIsIG91dHB1dEZvcm1hdDogXCJhcHBsaWNhdGlvbi9qc29uXCIsXHJcbiAgICAgIGNxbF9maWx0ZXI6XHJcbiAgICAgICAgYHN0cmVhbW9yZGUgPj0gJHttaW5PcmRlcn0gQU5EIEJCT1godGhlX2dlb20sYCArXHJcbiAgICAgICAgYCR7bGF0IC0gYm94fSwke2xvbiAtIGJveH0sJHtsYXQgKyBib3h9LCR7bG9uICsgYm94fSlgLCAvLyBsYXQsbG9uIGF4aXMgb3JkZXJcclxuICAgICAgY291bnQ6IFwiNTBcIixcclxuICAgIH0sXHJcbiAgfSk7XHJcbiAgLy8gbmVhcmVzdCBOT04taW1wb3VuZGVkIHJlYWNoOiBhdCBhIGRhbSBib3RoIHRoZSBwb29sJ3MgTGFrZVBvbmQgcmVhY2ggYW5kXHJcbiAgLy8gdGhlIGZyZWUtZmxvd2luZyByZWFjaCBiZWxvdyBhcmUgY2xvc2Ug4oCUIGFueSBmcmVlLWZsb3dpbmcgcmVhY2ggaW4gcmFkaXVzXHJcbiAgLy8gbWVhbnMgdGhlIGNsaWNrIGlzIHJpdmVyIGNvbnRleHQgKG1pZC1wb29sIGhhcyBvbmx5IHRoZSBMYWtlUG9uZFxyXG4gIC8vIEFydGlmaWNpYWxQYXRoIG5lYXJieSkuIEEgdHJpYnV0YXJ5IG1vdXRoIGZsaXBwaW5nIHRvIHJpdmVyIG1vZGUgaXMgZmluZTpcclxuICAvLyB0aGUgdHJhY2UgaW1wb3VuZC1zdG9wcyBpbnRvIHRoZSBsYWtlIGltbWVkaWF0ZWx5IGFuZCBjb250aW51ZXMgYXNcclxuICAvLyBvcGVuIHdhdGVyIGFueXdheS5cclxuICBsZXQgYmVzdCA9IG51bGwsIGJlc3REID0gSW5maW5pdHk7XHJcbiAgZm9yIChjb25zdCBmIG9mIGouZmVhdHVyZXMgfHwgW10pIHtcclxuICAgIGNvbnN0IHdiYSA9IGYucHJvcGVydGllcy53YmFyZWF0eXBlO1xyXG4gICAgLy8gdjEuMTE6IGEgcmVhY2ggZmxhZ2dlZCBpbXBvdW5kZWQgYnkgYSBSRU1PVkVEIGRhbSBpcyBmcmVlLWZsb3dpbmcgaW5cclxuICAgIC8vIHJlYWxpdHksIHNvIGl0IG11c3QgY291bnQgYXMgcml2ZXIgY29udGV4dCBoZXJlIHRvbyDigJQgb3RoZXJ3aXNlIGEgY2xpY2tcclxuICAgIC8vIG9uIGEgZHJhaW5lZCBwb29sIHdob3NlIE5IRCBwb2x5Z29uIGlzIHN0aWxsIHB1Ymxpc2hlZCAoS2xhbWF0aDogSXJvblxyXG4gICAgLy8gR2F0ZSwgQ29wY28pIGRpc3BhdGNoZXMgb3BlbiB3YXRlciBvbiBhIG5vdyBmcmVlLWZsb3dpbmcgcml2ZXIuXHJcbiAgICBjb25zdCByZW1vdmVkID0gZXhjbHVkZWQgJiYgZXhjbHVkZWQuaGFzKE51bWJlcihmLnByb3BlcnRpZXMuY29taWQpKTtcclxuICAgIGlmICgod2JhID09PSBcIkxha2VQb25kXCIgfHwgd2JhID09PSBcIlJlc2Vydm9pclwiKSAmJiAhcmVtb3ZlZCkgY29udGludWU7XHJcbiAgICBjb25zdCBnID0gZi5nZW9tZXRyeTtcclxuICAgIGNvbnN0IHBhdGhzID0gZy50eXBlID09PSBcIkxpbmVTdHJpbmdcIiA/IFtnLmNvb3JkaW5hdGVzXSA6IGcuY29vcmRpbmF0ZXM7XHJcbiAgICBmb3IgKGNvbnN0IHBhdGggb2YgcGF0aHMpXHJcbiAgICAgIGZvciAoY29uc3QgcCBvZiBwYXRoKSB7XHJcbiAgICAgICAgY29uc3QgZCA9IGhhdmVyc2luZU0obGF0LCBsb24sIHBbMV0sIHBbMF0pO1xyXG4gICAgICAgIGlmIChkIDwgYmVzdEQpIHsgYmVzdEQgPSBkOyBiZXN0ID0gZi5wcm9wZXJ0aWVzOyB9XHJcbiAgICAgIH1cclxuICB9XHJcbiAgaWYgKGJlc3QgPT09IG51bGwgfHwgYmVzdEQgPiByYWRpdXNNKSByZXR1cm4gbnVsbDtcclxuICByZXR1cm4geyBkaXN0X206IGJlc3RELCB3YmFyZWF0eXBlOiBiZXN0LndiYXJlYXR5cGUgPz8gbnVsbCwgY29taWQ6IE51bWJlcihiZXN0LmNvbWlkKSB9O1xyXG59XHJcblxyXG4vKiogQ29udGFpbmluZyBOSEQgd2F0ZXJib2R5IGF0IGEgcG9pbnQsIG9yIG51bGwuIEdlb21ldHJ5IHNpbXBsaWZpZWQgdG8gfjMwIG0uXHJcbiAqICBGYWxscyBiYWNrIHRvIHRoZSBOSEQgKkFyZWEqIGxheWVyIGZvciBNQVJJTkUgd2F0ZXIgKEZUWVBFIDQ0NS80OTMpIGFuZFxyXG4gKiAgcml2ZXItQXJlYSBwb2x5Z29ucyAoNDYwKSDigJQgbGFyZ2UgbWFyaW5lIGJvZGllcyAoQmVsbGluZ2hhbSBCYXksIEFkbWlyYWx0eVxyXG4gKiAgSW5sZXQpIGFyZSBvZnRlbiBhYnNlbnQgZnJvbSB0aGUgV2F0ZXJib2R5IGxheWVyLCBhbmQgR3JlYXQgTGFrZXMgZXN0dWFyaWVzXHJcbiAqICAoU3QuIExvdWlzIEJheSwgRHVsdXRoKSBleGlzdCBPTkxZIGFzIHVubmFtZWQgNDYwIEFyZWEgcG9seWdvbnMuIENhbGxlcnNcclxuICogIGdhdGUgb24gZnR5cGUvYXJlYSAoaXNPcGVuV2F0ZXJCb2R5IC8gaXNSaXZlckFyZWFFc3R1YXJ5KSwgc28gcmV0dXJuaW5nIGFcclxuICogIDQ2MCBoZXJlIGNhbm5vdCBmbGlwIG9yZGluYXJ5IHJpdmVyIGNsaWNrcyB0byBvcGVuIHdhdGVyIGJ5IGl0c2VsZi4gKi9cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHF1ZXJ5V2F0ZXJib2R5KGxhdCwgbG9uLCBjb25maWcgPSB7fSkge1xyXG4gIGNvbnN0IHByb2dyZXNzID0gcHJvZ3Jlc3NGbihjb25maWcpO1xyXG4gIGxldCBmID0gKGF3YWl0IG5oZEZlYXR1cmVzKFwid2F0ZXJib2R5XCIsIHsgcGlwOiBbbGF0LCBsb25dIH0sIG51bGwsIHByb2dyZXNzKSkuZmVhdHVyZXNbMF07XHJcbiAgaWYgKCFmKSB7XHJcbiAgICBjb25zdCByID0gYXdhaXQgbmhkRmVhdHVyZXMoXCJhcmVhXCIsIHsgcGlwOiBbbGF0LCBsb25dIH0sIFs0NDUsIDQ5MywgNDYwXSwgcHJvZ3Jlc3MpLmNhdGNoKCgpID0+IG51bGwpO1xyXG4gICAgZiA9IHIgJiYgci5mZWF0dXJlc1swXTtcclxuICB9XHJcbiAgLy8gbWFyaW5lIHNsaXZlcnMgYXQgcml2ZXIgbW91dGhzIGFyZSBjb21tb25seSB1bm5hbWVkIGluIE5IRCDigJQgYSBjb2FzdGFsXHJcbiAgLy8gZnR5cGUgd2l0aG91dCBhIEdOSVMgbmFtZSByZWFkcyBiZXR0ZXIgYXMgXCJ0aWRld2F0ZXJcIiB0aGFuIFwidW5uYW1lZFwiXHJcbiAgcmV0dXJuIHBhcnNlV2F0ZXJGZWF0dXJlKGYpO1xyXG59XHJcblxyXG4vKiogRXZlbi1vZGQgcG9pbnQtaW4tcmluZ3MgdGVzdCAocmluZ3MgYXJlIFtsb24sbGF0XSBHZW9KU09OIGNvb3JkaW5hdGVzKS4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHBvaW50SW5SaW5ncyhyaW5ncywgbGF0LCBsb24pIHtcclxuICBsZXQgaW5zaWRlID0gZmFsc2U7XHJcbiAgZm9yIChjb25zdCByaW5nIG9mIHJpbmdzIHx8IFtdKSB7XHJcbiAgICBmb3IgKGxldCBpID0gMCwgaiA9IHJpbmcubGVuZ3RoIC0gMTsgaSA8IHJpbmcubGVuZ3RoOyBqID0gaSsrKSB7XHJcbiAgICAgIGNvbnN0IFt4aSwgeWldID0gcmluZ1tpXSwgW3hqLCB5al0gPSByaW5nW2pdO1xyXG4gICAgICBpZiAoKHlpID4gbGF0KSAhPT0gKHlqID4gbGF0KSAmJlxyXG4gICAgICAgICAgbG9uIDwgKCh4aiAtIHhpKSAqIChsYXQgLSB5aSkpIC8gKHlqIC0geWkpICsgeGkpIGluc2lkZSA9ICFpbnNpZGU7XHJcbiAgICB9XHJcbiAgfVxyXG4gIHJldHVybiBpbnNpZGU7XHJcbn1cclxuXHJcbi8qKiBOZWFyZXN0IHBvaW50IG9uIGFueSByaW5nIHNlZ21lbnQgdG8gKGxhdCxsb24pIGluIGEgbG9jYWwtbWV0ZXJzIGZyYW1lLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gbmVhcmVzdE9uUmluZ3MocmluZ3MsIGxhdCwgbG9uKSB7XHJcbiAgY29uc3QgbUxhdCA9IDExMTMyMCwgbUxvbiA9IDExMTMyMCAqIE1hdGguY29zKChsYXQgKiBNYXRoLlBJKSAvIDE4MCk7XHJcbiAgbGV0IGJlc3QgPSBudWxsLCBiZXN0RCA9IEluZmluaXR5O1xyXG4gIGZvciAoY29uc3QgcmluZyBvZiByaW5ncyB8fCBbXSkge1xyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgKyAxIDwgcmluZy5sZW5ndGg7IGkrKykge1xyXG4gICAgICBjb25zdCBheCA9IChyaW5nW2ldWzBdIC0gbG9uKSAqIG1Mb24sIGF5ID0gKHJpbmdbaV1bMV0gLSBsYXQpICogbUxhdDtcclxuICAgICAgY29uc3QgYnggPSAocmluZ1tpICsgMV1bMF0gLSBsb24pICogbUxvbiwgYnkgPSAocmluZ1tpICsgMV1bMV0gLSBsYXQpICogbUxhdDtcclxuICAgICAgY29uc3QgZHggPSBieCAtIGF4LCBkeSA9IGJ5IC0gYXk7XHJcbiAgICAgIGNvbnN0IEwyID0gZHggKiBkeCArIGR5ICogZHk7XHJcbiAgICAgIGNvbnN0IHQgPSBMMiA+IDAgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAoLWF4ICogZHggLSBheSAqIGR5KSAvIEwyKSkgOiAwO1xyXG4gICAgICBjb25zdCBweCA9IGF4ICsgdCAqIGR4LCBweSA9IGF5ICsgdCAqIGR5O1xyXG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChweCwgcHkpO1xyXG4gICAgICBpZiAoZCA8IGJlc3REKSB7IGJlc3REID0gZDsgYmVzdCA9IHsgbGF0OiBsYXQgKyBweSAvIG1MYXQsIGxvbjogbG9uICsgcHggLyBtTG9uIH07IH1cclxuICAgIH1cclxuICB9XHJcbiAgcmV0dXJuIGJlc3QgPyB7IC4uLmJlc3QsIGRpc3RfbTogYmVzdEQgfSA6IG51bGw7XHJcbn1cclxuXHJcbi8qKiBOZWFyZXN0IGNvYXN0YWwgKEVzdHVhcnkvU2VhT2NlYW4pIHdhdGVyYm9keSB3aXRoaW4gfnJhZGl1c0RlZyBvZiBhIHBvaW50IOKAlFxyXG4gKiAgcml2ZXIgbW91dGhzIG9mdGVuIGVuZCBhIGZldyBrbSBzaG9ydCBvZiB0aGUgbWFyaW5lIHBvbHlnb24gYWNyb3NzXHJcbiAqICB1bm5ldHdvcmtlZCBkZWx0YS9tdWRmbGF0cyAoZS5nLiB0aGUgTm9va3NhY2sgYXQgQmVsbGluZ2hhbSBCYXkpLiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcXVlcnlDb2FzdGFsV2F0ZXJib2R5TmVhcihsYXQsIGxvbiwgY29uZmlnID0ge30sIHJhZGl1c0RlZyA9IDAuMDUpIHtcclxuICBsZXQgYmVzdCA9IG51bGw7XHJcbiAgZm9yIChjb25zdCBsYXllciBvZiBbXCJ3YXRlcmJvZHlcIiwgXCJhcmVhXCJdKSB7XHJcbiAgICBjb25zdCBjYW5kID0gYXdhaXQgcXVlcnlDb2FzdGFsTGF5ZXJOZWFyKGxheWVyLCBsYXQsIGxvbiwgcmFkaXVzRGVnLCBbNDQ1LCA0OTNdLCBjb25maWcpLmNhdGNoKCgpID0+IG51bGwpO1xyXG4gICAgaWYgKGNhbmQgJiYgKCFiZXN0IHx8IGNhbmQuZ2FwX20gPCBiZXN0LmdhcF9tKSkgYmVzdCA9IGNhbmQ7XHJcbiAgICBpZiAoYmVzdCAmJiBiZXN0LmdhcF9tID09PSAwKSBicmVhaztcclxuICB9XHJcbiAgcmV0dXJuIGJlc3Q7XHJcbn1cclxuXHJcbi8qKiB2MS4xMDogZ2VuZXJhbGl6ZWQgbmVhci1zZWFyY2ggZm9yIG9wZW4td2F0ZXIgY29udGludWF0aW9ucyDigJQgYWNjZXB0c1xyXG4gKiAgbGFrZXMvcmVzZXJ2b2lycyBhbmQgbGFyZ2Ugcml2ZXItQXJlYSBlc3R1YXJpZXMgYXMgd2VsbCBhcyBtYXJpbmUgd2F0ZXIuXHJcbiAqICBHcmVhdCBMYWtlcyB3YXRlciBpcyBMYWtlUG9uZCAoMzkwKSBhbmQgR3JlYXQgTGFrZXMgZXN0dWFyaWVzIGFyZSA0NjAsXHJcbiAqICBib3RoIGludmlzaWJsZSB0byB0aGUgbWFyaW5lLW9ubHkgc2VhcmNoIGFib3ZlOyBpbXBvdW5kbWVudCBzdG9wIHBvaW50c1xyXG4gKiAgY2FuIGFsc28gbGFuZCBpbiBwb2x5Z29uIGdhcHMgKHRoZSBBZG1pcmFsdHkgSW5sZXQgY2xhc3MpLiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcXVlcnlPcGVuV2F0ZXJOZWFyKGxhdCwgbG9uLCBjb25maWcgPSB7fSwgcmFkaXVzRGVnID0gMC4wNSkge1xyXG4gIGxldCBiZXN0ID0gbnVsbDtcclxuICBmb3IgKGNvbnN0IGxheWVyIG9mIFtcIndhdGVyYm9keVwiLCBcImFyZWFcIl0pIHtcclxuICAgIGNvbnN0IGNhbmQgPSBhd2FpdCBxdWVyeUNvYXN0YWxMYXllck5lYXIobGF5ZXIsIGxhdCwgbG9uLCByYWRpdXNEZWcsXHJcbiAgICAgIFszOTAsIDQzNiwgNDQ1LCA0OTMsIDQ2MF0sIGNvbmZpZykuY2F0Y2goKCkgPT4gbnVsbCk7XHJcbiAgICBpZiAoY2FuZCAmJiAoIWJlc3QgfHwgY2FuZC5nYXBfbSA8IGJlc3QuZ2FwX20pKSBiZXN0ID0gY2FuZDtcclxuICAgIGlmIChiZXN0ICYmIGJlc3QuZ2FwX20gPT09IDApIGJyZWFrO1xyXG4gIH1cclxuICByZXR1cm4gYmVzdDtcclxufVxyXG5cclxuYXN5bmMgZnVuY3Rpb24gcXVlcnlDb2FzdGFsTGF5ZXJOZWFyKGxheWVyLCBsYXQsIGxvbiwgcmFkaXVzRGVnLCBmdHlwZXMgPSBbNDQ1LCA0OTNdLCBjb25maWcgPSB7fSkge1xyXG4gIGNvbnN0IHsgZmVhdHVyZXMgfSA9IGF3YWl0IG5oZEZlYXR1cmVzKGxheWVyLFxyXG4gICAgeyBlbnY6IFtsYXQgLSByYWRpdXNEZWcsIGxvbiAtIHJhZGl1c0RlZywgbGF0ICsgcmFkaXVzRGVnLCBsb24gKyByYWRpdXNEZWddIH0sIGZ0eXBlcywgcHJvZ3Jlc3NGbihjb25maWcpKTtcclxuICBsZXQgYmVzdCA9IG51bGw7XHJcbiAgZm9yIChjb25zdCBmIG9mIGZlYXR1cmVzKSB7XHJcbiAgICBjb25zdCBwID0gcGFyc2VXYXRlckZlYXR1cmUoZik7XHJcbiAgICBpZiAoIXApIGNvbnRpbnVlO1xyXG4gICAgY29uc3QgbmVhciA9IG5lYXJlc3RPblJpbmdzKHAucmluZ3MsIGxhdCwgbG9uKTtcclxuICAgIGlmICghbmVhcikgY29udGludWU7XHJcbiAgICBjb25zdCBnYXAgPSBwb2ludEluUmluZ3MocC5yaW5ncywgbGF0LCBsb24pID8gMCA6IG5lYXIuZGlzdF9tO1xyXG4gICAgaWYgKCFiZXN0IHx8IGdhcCA8IGJlc3QuZ2FwX20pIGJlc3QgPSB7IC4uLnAsIGdhcF9tOiBNYXRoLnJvdW5kKGdhcCkgfTtcclxuICB9XHJcbiAgcmV0dXJuIGJlc3Q7XHJcbn1cclxuXHJcbi8vIC0tLS0gdjEuMTE6IHRoZSBvcGVuLXdhdGVyIERPTUFJTiAobWFueSBwb2x5Z29ucywgc2VhbXMgcmVtb3ZlZCkgLS0tLS0tLS0tLS0tXHJcbi8vXHJcbi8vIE5IRCBwdWJsaXNoZXMgbWFyaW5lIHdhdGVyIGFzIGEgc2V0IG9mIGFidXR0aW5nIHRpbGVzLCBub3Qgb25lIGJvZHkuIFRoZVxyXG4vLyBlbmdpbmUgdXNlZCB0byB0YWtlIGZlYXR1cmVzWzBdIGFuZCB0cmVhdCB0aGF0IHNpbmdsZSBwb2x5Z29uJ3MgcmluZyBhcyB0aGVcclxuLy8gd2hvbGUgd29ybGQsIHNvIGV2ZXJ5IHRpbGUgYm91bmRhcnkgYmVjYW1lIFwic2hvcmVsaW5lXCIuIE1lYXN1cmVkIG9uIHRoZVxyXG4vLyBFbHdoYTogdGhlIHNlYW0gYmV0d2VlbiBQdWdldCBTb3VuZCB0aWxlIDE2Njc3NDkwOCBhbmQgaXRzIHdlc3Rlcm4gbmVpZ2hib3VyXHJcbi8vIDE2Njc3NDk0OSBzaXRzIDQxMCBtIHdlc3Qgb2YgdGhlIHJpdmVyIG1vdXRoLCBhbmQgYSBzZWNvbmQgc2VhbSA4Ljkga20gbm9ydGhcclxuLy8g4oCUIGEgcGx1bWUgZW50ZXJpbmcgYXQgdGhlIG1vdXRoIGhpdCBhbiBpbnZlbnRlZCB3YWxsIGFsbW9zdCBpbW1lZGlhdGVseS5cclxuLy9cclxuLy8gVGhlIGRvbWFpbiBpcyBldmVyeSB3YXRlciBwb2x5Z29uIG5lYXIgdGhlIHJ1bi4gQSByaW5nIHNlZ21lbnQgd2l0aCBkb21haW5cclxuLy8gd2F0ZXIgb24gaXRzIGZhciBzaWRlIGlzIGFuIElOVEVSTkFMIFNFQU0gYW5kIGlzIGRyb3BwZWQgZnJvbSB0aGUgbGFuZFxyXG4vLyBpbmRleDsgZXZlcnl0aGluZyBlbHNlIHN0YXlzIHNob3JlbGluZS4gTWVhc3VyZWQgb24gdGhlIEVsd2hhIGRvbWFpbjogMTNcclxuLy8gc2VnbWVudHMgLyA3Ny44IGttIGNsYXNzaWZpZWQgc2VhbSwgNDkyIHNlZ21lbnRzIC8gMjA4LjEga20gcmVhbCBzaG9yZWxpbmUuXHJcblxyXG4vKiogUGFyc2Ugb25lIE5IRCBwb2x5Z29uIGZlYXR1cmUgaW50byB0aGUgZW5naW5lJ3Mgd2F0ZXJib2R5IHNoYXBlLiAqL1xyXG5mdW5jdGlvbiBwYXJzZVdhdGVyRmVhdHVyZShmKSB7XHJcbiAgaWYgKCFmIHx8ICFmLmdlb21ldHJ5KSByZXR1cm4gbnVsbDtcclxuICBjb25zdCByaW5ncyA9IGYuZ2VvbWV0cnkudHlwZSA9PT0gXCJQb2x5Z29uXCJcclxuICAgID8gZi5nZW9tZXRyeS5jb29yZGluYXRlc1xyXG4gICAgOiBmLmdlb21ldHJ5LmNvb3JkaW5hdGVzLmZsYXQoMSk7XHJcbiAgaWYgKCFyaW5ncy5sZW5ndGgpIHJldHVybiBudWxsO1xyXG4gIGNvbnN0IGZ0ID0gZi5wcm9wZXJ0aWVzLkZUWVBFO1xyXG4gIGNvbnN0IGNvYXN0YWxGdCA9IGZ0ID09PSA0OTMgfHwgZnQgPT09IDQ0NSB8fCBmdCA9PT0gXCJFc3R1YXJ5XCIgfHwgZnQgPT09IFwiU2VhT2NlYW5cIiB8fCBmdCA9PT0gXCJCYXlJbmxldFwiO1xyXG4gIGNvbnN0IHJpdmVyQXJlYUZ0ID0gZnQgPT09IDQ2MCB8fCBmdCA9PT0gXCJTdHJlYW1SaXZlclwiO1xyXG4gIHJldHVybiB7XHJcbiAgICBuYW1lOiBmLnByb3BlcnRpZXMuR05JU19OQU1FIHx8XHJcbiAgICAgIChjb2FzdGFsRnQgPyBcInRpZGV3YXRlclwiIDogcml2ZXJBcmVhRnQgPyBcInJpdmVyIGVzdHVhcnlcIiA6IFwidW5uYW1lZCB3YXRlcmJvZHlcIiksXHJcbiAgICBhcmVhX3Nxa206IGYucHJvcGVydGllcy5BUkVBU1FLTSA/PyBudWxsLFxyXG4gICAgZnR5cGU6IGZ0LFxyXG4gICAgcGlkOiBmLnByb3BlcnRpZXMuUEVSTUFORU5UX0lERU5USUZJRVIgPz8gbnVsbCxcclxuICAgIHJpbmdzLFxyXG4gIH07XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiByaW5nc0Jib3gocmluZ3MpIHtcclxuICBsZXQgeDAgPSBJbmZpbml0eSwgeTAgPSBJbmZpbml0eSwgeDEgPSAtSW5maW5pdHksIHkxID0gLUluZmluaXR5O1xyXG4gIGZvciAoY29uc3QgciBvZiByaW5ncyB8fCBbXSkgZm9yIChjb25zdCBjIG9mIHIpIHtcclxuICAgIGlmIChjWzBdIDwgeDApIHgwID0gY1swXTtcclxuICAgIGlmIChjWzBdID4geDEpIHgxID0gY1swXTtcclxuICAgIGlmIChjWzFdIDwgeTApIHkwID0gY1sxXTtcclxuICAgIGlmIChjWzFdID4geTEpIHkxID0gY1sxXTtcclxuICB9XHJcbiAgcmV0dXJuIFt4MCwgeTAsIHgxLCB5MV07XHJcbn1cclxuXHJcbi8qKiBFdmVyeSB3YXRlciBwb2x5Z29uIGludGVyc2VjdGluZyBhbiBlbnZlbG9wZSBhcm91bmQgdGhlIHBvaW50LiAqL1xyXG5hc3luYyBmdW5jdGlvbiBxdWVyeVdhdGVyUG9seXNJbihsYXllciwgbGF0LCBsb24sIHJhZGl1c0RlZywgZnR5cGVzLCBjb25maWcgPSB7fSkge1xyXG4gIGNvbnN0IHsgZmVhdHVyZXMgfSA9IGF3YWl0IG5oZEZlYXR1cmVzKGxheWVyLFxyXG4gICAgeyBlbnY6IFtsYXQgLSByYWRpdXNEZWcsIGxvbiAtIHJhZGl1c0RlZywgbGF0ICsgcmFkaXVzRGVnLCBsb24gKyByYWRpdXNEZWddIH0sIGZ0eXBlcywgcHJvZ3Jlc3NGbihjb25maWcpKTtcclxuICByZXR1cm4gZmVhdHVyZXMubWFwKHBhcnNlV2F0ZXJGZWF0dXJlKS5maWx0ZXIoQm9vbGVhbik7XHJcbn1cclxuXHJcbi8qKiBCdWlsZCB0aGUgb3Blbi13YXRlciBkb21haW4gYXJvdW5kIGEgcnVuOiB0aGUgcG9seWdvbiB0aGUgcGx1bWUgc3RhcnRzIGluXHJcbiAqICBwbHVzIGV2ZXJ5IG5laWdoYm91cmluZyB3YXRlciBwb2x5Z29uIGJpZyBlbm91Z2ggdG8gbWF0dGVyLiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcXVlcnlXYXRlckRvbWFpbihsYXQsIGxvbiwgY29uZmlnID0ge30sIHByaW1hcnkgPSBudWxsKSB7XHJcbiAgY29uc3Qgb3cgPSB7IC4uLkRFRkFVTFRfT1BFTldBVEVSLCAuLi4oY29uZmlnLm9wZW5XYXRlciB8fCB7fSkgfTtcclxuICBjb25zdCByYWRpdXNEZWcgPSBNYXRoLm1heCgwLjA1LCBvdy5kb21haW5TZWFyY2hLbSAvIDExMS4wKTtcclxuICBjb25zdCBzZWVuID0gbmV3IE1hcCgpO1xyXG4gIGNvbnN0IGtleSA9IChwKSA9PiBwLnBpZCB8fCBgJHtwLm5hbWV9fCR7cC5mdHlwZX18JHtwLmFyZWFfc3FrbX1gO1xyXG4gIGNvbnN0IGFkZCA9IChwKSA9PiB7IGlmIChwICYmICFzZWVuLmhhcyhrZXkocCkpKSBzZWVuLnNldChrZXkocCksIHApOyB9O1xyXG4gIGFkZChwcmltYXJ5KTtcclxuICBjb25zdCBmdHlwZXMgPSBbMzkwLCA0MzYsIDQ0NSwgNDkzLCA0NjBdO1xyXG4gIC8vIGJvdGggbGF5ZXJzIGluIHBhcmFsbGVsIOKAlCB0aGVzZSBhcmUgdGhlIHR3byBzbG93ZXN0IGNhbGxzIGluIGFuIG9wZW4td2F0ZXJcclxuICAvLyBydW4gKH41IHMgc2VyaWFsIG9uIGEgNDAga20gUHVnZXQgU291bmQgZW52ZWxvcGUpLCBhbmQgdGhleSBhcmUgaW5kZXBlbmRlbnRcclxuICBjb25zdCBiYXRjaGVzID0gYXdhaXQgUHJvbWlzZS5hbGwoXHJcbiAgICBbXCJ3YXRlcmJvZHlcIiwgXCJhcmVhXCJdLm1hcCgobGF5ZXIpID0+XHJcbiAgICAgIHF1ZXJ5V2F0ZXJQb2x5c0luKGxheWVyLCBsYXQsIGxvbiwgcmFkaXVzRGVnLCBmdHlwZXMsIGNvbmZpZykuY2F0Y2goKCkgPT4gW10pKSxcclxuICApO1xyXG4gIGZvciAoY29uc3QgYmF0Y2ggb2YgYmF0Y2hlcykge1xyXG4gICAgZm9yIChjb25zdCBwIG9mIGJhdGNoKSB7XHJcbiAgICAgIC8vIHNtYWxsIGlubGFuZCBwb25kcyBhZGQgdmVydGljZXMgYW5kIG5vIHJlYWNoYWJsZSB3YXRlcjsgbWFyaW5lIHRpbGVzXHJcbiAgICAgIC8vIGFsd2F5cyBjb3VudCAoYSBzbGl2ZXIgYXQgYSByaXZlciBtb3V0aCBjYW4gYnJpZGdlIHRvIHRoZSBvcGVuIHNlYSlcclxuICAgICAgaWYgKCFpc0NvYXN0YWxCb2R5KHApICYmIChwLmFyZWFfc3FrbSB8fCAwKSA8IG93LmRvbWFpbk1pblNxS20pIGNvbnRpbnVlO1xyXG4gICAgICBhZGQocCk7XHJcbiAgICB9XHJcbiAgfVxyXG4gIC8vIGJpZ2dlc3QgZmlyc3Qgc28gZG9tYWluTWF4UG9seXMga2VlcHMgdGhlIHdhdGVyIHRoYXQgbWF0dGVyc1xyXG4gIGNvbnN0IHBvbHlzID0gWy4uLnNlZW4udmFsdWVzKCldXHJcbiAgICAuc29ydCgoYSwgYikgPT4gKGIuYXJlYV9zcWttIHx8IDApIC0gKGEuYXJlYV9zcWttIHx8IDApKVxyXG4gICAgLnNsaWNlKDAsIE1hdGgubWF4KDEsIG93LmRvbWFpbk1heFBvbHlzKSk7XHJcbiAgLy8gLi4uYnV0IHRoZSBjbGljaydzIG93biBwb2x5Z29uIG11c3QgbmV2ZXIgYmUgZXZpY3RlZCBieSB0aGUgY2FwXHJcbiAgaWYgKHByaW1hcnkgJiYgIXBvbHlzLnNvbWUoKHApID0+IGtleShwKSA9PT0ga2V5KHByaW1hcnkpKSkgcG9seXNbcG9seXMubGVuZ3RoIC0gMV0gPSBwcmltYXJ5O1xyXG4gIGZvciAoY29uc3QgcCBvZiBwb2x5cykgcC5iYm94ID0gcmluZ3NCYm94KHAucmluZ3MpO1xyXG4gIHJldHVybiBwb2x5cztcclxufVxyXG5cclxuLyoqIFRydWUgd2hlbiAobGF0LGxvbikgaXMgaW5zaWRlIEFOWSBkb21haW4gcG9seWdvbi4gUGVyLXBvbHlnb24gZXZlbi1vZGQsXHJcbiAqICBPUi1lZCDigJQgbmV2ZXIgZmxhdHRlbiByaW5ncyBhY3Jvc3MgZmVhdHVyZXMsIHdoaWNoIGNhbmNlbHMgb3ZlcmxhcHMuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBwb2ludEluRG9tYWluKHBvbHlzLCBsYXQsIGxvbikge1xyXG4gIGZvciAoY29uc3QgcCBvZiBwb2x5cyB8fCBbXSkge1xyXG4gICAgY29uc3QgYiA9IHAuYmJveDtcclxuICAgIGlmIChiICYmIChsb24gPCBiWzBdIHx8IGxvbiA+IGJbMl0gfHwgbGF0IDwgYlsxXSB8fCBsYXQgPiBiWzNdKSkgY29udGludWU7XHJcbiAgICBpZiAocG9pbnRJblJpbmdzKHAucmluZ3MsIGxhdCwgbG9uKSkgcmV0dXJuIHRydWU7XHJcbiAgfVxyXG4gIHJldHVybiBmYWxzZTtcclxufVxyXG5cclxuLyoqXHJcbiAqIENsYXNzaWZ5IGV2ZXJ5IHJpbmcgc2VnbWVudCBpbiB0aGUgZG9tYWluOiBhIHNlZ21lbnQgd2l0aCBkb21haW4gd2F0ZXIgb25cclxuICogaXRzIGZhciBzaWRlIGlzIGFuIGludGVybmFsIHNlYW0gKGFuIE5IRCB0aWxlIGJvdW5kYXJ5IG1pZC13YXRlciksIG5vdCBhXHJcbiAqIHNob3JlbGluZS4gUHJvYmVzIHNlYW1Qcm9iZU0gdG8gYm90aCBzaWRlcyBvZiBlYWNoIHNlZ21lbnQgbWlkcG9pbnQ7IHRoZVxyXG4gKiBzaWRlIHRoYXQgbGFuZHMgaW5zaWRlIHRoZSBzZWdtZW50J3MgT1dOIHBvbHlnb24gaXMgdGhlIHdhdGVyIHNpZGUgYW5kIGlzXHJcbiAqIHNraXBwZWQsIHNvIG9ubHkgdGhlIG91dHdhcmQgcHJvYmUgY2FuIGZsYWcgYSBzZWFtLlxyXG4gKlxyXG4gKiBSZXR1cm5zIGFuIGFycmF5IHBhcmFsbGVsIHRvIGByaW5nc2AsIGVhY2ggZW50cnkgYSBTZXQgb2Ygc2VhbSBvcmRpbmFscy5cclxuICogQmJveC1wcmVmaWx0ZXJlZDogb25seSBzZWdtZW50cyB0aGF0IGZhbGwgaW5zaWRlIGFub3RoZXIgcG9seWdvbidzIGVudmVsb3BlXHJcbiAqIGFyZSBldmVyIHRlc3RlZCwgc28gdGhlIGNvc3QgaXMgcHJvcG9ydGlvbmFsIHRvIHNlYW0gbGVuZ3RoLCBub3QgcGVyaW1ldGVyLlxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIG1hcmtEb21haW5TZWFtcyhwb2x5cywgcmluZ3MsIHJpbmdPd25lciwgc2VhbVByb2JlTSA9IDE1MCwgY29pbmNpZGVuY2VNID0gODApIHtcclxuICBjb25zdCBvdXQgPSByaW5ncy5tYXAoKCkgPT4gbnVsbCk7XHJcbiAgaWYgKCFwb2x5cyB8fCBwb2x5cy5sZW5ndGggPCAyKSByZXR1cm4gb3V0O1xyXG4gIGZvciAobGV0IHJpID0gMDsgcmkgPCByaW5ncy5sZW5ndGg7IHJpKyspIHtcclxuICAgIGNvbnN0IHJpbmcgPSByaW5nc1tyaV07XHJcbiAgICBjb25zdCBvd25lciA9IHJpbmdPd25lcltyaV07XHJcbiAgICAvLyB3aGljaCBvdGhlciBwb2x5Z29ucyBjb3VsZCBwb3NzaWJseSB0b3VjaCB0aGlzIHJpbmc/XHJcbiAgICBjb25zdCByYiA9IHJpbmdzQmJveChbcmluZ10pO1xyXG4gICAgY29uc3QgcGFkID0gMC4wMTtcclxuICAgIGNvbnN0IG90aGVycyA9IHBvbHlzLmZpbHRlcigocCwgcGkpID0+IHBpICE9PSBvd25lciAmJiBwLmJib3ggJiZcclxuICAgICAgIShyYlsyXSArIHBhZCA8IHAuYmJveFswXSB8fCByYlswXSAtIHBhZCA+IHAuYmJveFsyXSB8fFxyXG4gICAgICAgIHJiWzNdICsgcGFkIDwgcC5iYm94WzFdIHx8IHJiWzFdIC0gcGFkID4gcC5iYm94WzNdKSk7XHJcbiAgICBpZiAoIW90aGVycy5sZW5ndGgpIGNvbnRpbnVlO1xyXG4gICAgY29uc3Qgc2VsZiA9IHBvbHlzW293bmVyXTtcclxuICAgIGxldCBzZWFtcyA9IG51bGw7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSArIDEgPCByaW5nLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgIGNvbnN0IFt4MSwgeTFdID0gcmluZ1tpXSwgW3gyLCB5Ml0gPSByaW5nW2kgKyAxXTtcclxuICAgICAgY29uc3QgbXggPSAoeDEgKyB4MikgLyAyLCBteSA9ICh5MSArIHkyKSAvIDI7XHJcbiAgICAgIGNvbnN0IG1MYXQgPSAxMTEzMjAsIG1Mb24gPSAxMTEzMjAgKiBNYXRoLmNvcygobXkgKiBNYXRoLlBJKSAvIDE4MCk7XHJcbiAgICAgIGNvbnN0IGR4ID0gKHgyIC0geDEpICogbUxvbiwgZHkgPSAoeTIgLSB5MSkgKiBtTGF0O1xyXG4gICAgICBjb25zdCBMID0gTWF0aC5oeXBvdChkeCwgZHkpO1xyXG4gICAgICBpZiAoIShMID4gMWUtNikpIGNvbnRpbnVlO1xyXG4gICAgICBjb25zdCBweCA9IC1keSAvIEwsIHB5ID0gZHggLyBMOyAvLyB1bml0IHBlcnBlbmRpY3VsYXIsIG1ldHJlc1xyXG4gICAgICBmb3IgKGNvbnN0IHMgb2YgWzEsIC0xXSkge1xyXG4gICAgICAgIGNvbnN0IHRsb24gPSBteCArIChzICogcHggKiBzZWFtUHJvYmVNKSAvIG1Mb247XHJcbiAgICAgICAgY29uc3QgdGxhdCA9IG15ICsgKHMgKiBweSAqIHNlYW1Qcm9iZU0pIC8gbUxhdDtcclxuICAgICAgICBpZiAocG9pbnRJblJpbmdzKHNlbGYucmluZ3MsIHRsYXQsIHRsb24pKSBjb250aW51ZTsgLy8gd2F0ZXIgc2lkZSBvZiBvdXIgb3duIHBvbHlnb25cclxuICAgICAgICBsZXQgaGl0ID0gZmFsc2U7XHJcbiAgICAgICAgZm9yIChjb25zdCBvIG9mIG90aGVycykge1xyXG4gICAgICAgICAgY29uc3QgYiA9IG8uYmJveDtcclxuICAgICAgICAgIGlmICh0bG9uIDwgYlswXSB8fCB0bG9uID4gYlsyXSB8fCB0bGF0IDwgYlsxXSB8fCB0bGF0ID4gYlszXSkgY29udGludWU7XHJcbiAgICAgICAgICBpZiAoIXBvaW50SW5SaW5ncyhvLnJpbmdzLCB0bGF0LCB0bG9uKSkgY29udGludWU7XHJcbiAgICAgICAgICAvLyBHdWFyZCBhZ2FpbnN0IGp1bXBpbmcgYSBuYXJyb3cgbGFuZCBicmlkZ2UuIEEgZ2VudWluZSB0aWxlIHNlYW0gaGFzXHJcbiAgICAgICAgICAvLyB0aGUgbmVpZ2hib3VyJ3MgZWRnZSBjb2luY2lkZW50IHdpdGggdGhpcyBzZWdtZW50LCBvciB0aGUgbmVpZ2hib3VyXHJcbiAgICAgICAgICAvLyBvdmVybGFwcyBpdCBvdXRyaWdodDsgYSBzYW5kIHNwaXQgKEVkaXogSG9vayBpcyAxMDAtMzAwIG0gd2lkZSkgaGFzXHJcbiAgICAgICAgICAvLyB0aGUgbmV4dCB3YXRlciBib2R5IGEgcHJvYmUtbGVuZ3RoIGF3YXkgYWNyb3NzIExBTkQsIGFuZCBkcm9wcGluZ1xyXG4gICAgICAgICAgLy8gaXRzIHNob3JlbGluZSB3b3VsZCBsZXQgcGFydGljbGVzIHBhc3Mgc3RyYWlnaHQgdGhyb3VnaCB0aGUgc3BpdC5cclxuICAgICAgICAgIGlmIChwb2ludEluUmluZ3Moby5yaW5ncywgbXksIG14KSkgeyBoaXQgPSB0cnVlOyBicmVhazsgfSAgICAgICAgLy8gb3ZlcmxhcHBpbmdcclxuICAgICAgICAgIGNvbnN0IG5yID0gbmVhcmVzdE9uUmluZ3Moby5yaW5ncywgbXksIG14KTtcclxuICAgICAgICAgIGlmIChuciAmJiBuci5kaXN0X20gPD0gY29pbmNpZGVuY2VNKSB7IGhpdCA9IHRydWU7IGJyZWFrOyB9ICAgICAgLy8gYWJ1dHRpbmdcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKGhpdCkgeyAoc2VhbXMgfHwgKHNlYW1zID0gbmV3IFNldCgpKSkuYWRkKGkpOyBicmVhazsgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICBvdXRbcmldID0gc2VhbXM7XHJcbiAgfVxyXG4gIHJldHVybiBvdXQ7XHJcbn1cclxuXHJcbi8vIC0tLS0gdjEuMTE6IE9QRU4gQk9VTkRBUklFUyAodGhlIGRhdGEgZW5kcywgdGhlIHdhdGVyIGRvZXMgbm90KSAtLS0tLS0tLS0tLS0tXHJcbi8vXHJcbi8vIE5IRCBpcyBVUy1vbmx5LCBzbyBpdHMgbWFyaW5lIHBvbHlnb25zIGFyZSBjbGlwcGVkIGF0IHRoZSBpbnRlcm5hdGlvbmFsXHJcbi8vIGJvdW5kYXJ5LiBUcmVhdGluZyB0aGF0IGNsaXAgYXMgc2hvcmVsaW5lIGJlYWNoZWQgfjkwJSBvZiBhIG1pZC1TdHJhaXQgcGx1bWVcclxuLy8gd2l0aGluIDMwIG1pbnV0ZXMgYW5kIHByZXNjcmliZWQgMzcsNzUwIGZ0IG9mIHByb3RlY3RpdmUgYm9vbSBhbG9uZyB0aGVcclxuLy8gVVMvQ2FuYWRhIGxpbmUuIEEgc2VnbWVudCBvbiBhbiBvcGVuIGJvdW5kYXJ5IGlzIHN0aWxsIGEgYmFycmllciB0byB0aGVcclxuLy8gbW9kZWwg4oCUIHdlIGhhdmUgbm8gQ2FuYWRpYW4gaHlkcm9ncmFwaHkg4oCUIGJ1dCBhIHBhcnRpY2xlIGNyb3NzaW5nIGl0IEVYSVRTXHJcbi8vIHRoZSBtb2RlbGVkIGRvbWFpbiBhbmQgaXMgcmVwb3J0ZWQgYXMgc3VjaCwgcmF0aGVyIHRoYW4gYmVpbmcgY2FsbGVkIGJlYWNoZWQuXHJcbi8vXHJcbi8vIEdlb21ldHJ5OiBOT0FBIFwiVVMgTWFyaXRpbWUgTGltaXRzICYgQm91bmRhcmllc1wiLCBsYXllciAzLCByZXRyaWV2ZWRcclxuLy8gMjAyNi0wOS0xNCBmcm9tIGdpcy5jaGFydHRvb2xzLm5vYWEuZ292IChVUyBHb3Zlcm5tZW50LCBwdWJsaWMgZG9tYWluKS5cclxuLy8gQjAwOTggPSBJbnRlcm5hdGlvbmFsIEJvdW5kYXJ5IENvbW1pc3Npb24gbGluZSB0aHJvdWdoIHRoZSBTdHJhaXQgb2YgSnVhbiBkZVxyXG4vLyBGdWNhIC8gSGFybyBTdHJhaXQgLyBCb3VuZGFyeSBQYXNzOyBCMDA1NSArIEIwMDU4ID0gdGhlIFBhY2lmaWMgYXBwcm9hY2hcclxuLy8gd2VzdCBvZiBDYXBlIEZsYXR0ZXJ5IChGZWRlcmFsIFJlZ2lzdGVyIFZvbC4gNjAgTm8uIDE2MywgMTk5NS0wOC0yMykuXHJcbmV4cG9ydCBjb25zdCBCVUlMVElOX09QRU5fQk9VTkRBUklFUyA9IFtcclxuICAvLyBCMDA5OCAoMTMgcHRzKVxyXG4gIFtbLTEyMy4wOTA3LDQ5LjAwMjA2XSxbLTEyMy4zMjIyNCw0OS4wMDIwN10sWy0xMjMuMDA4NDksNDguODMxMjJdLFstMTIzLjAwODQ5LDQ4Ljc2NzFdLFstMTIzLjI2Nzg4LDQ4LjY5Mzk5XSxcclxuICAgWy0xMjMuMjE4OTMsNDguNTQ4NzFdLFstMTIzLjE1OTg3LDQ4LjQ1MzUxXSxbLTEyMy4xMTUxNCw0OC40MjI4M10sWy0xMjMuMjQ4NDQsNDguMjg0MDJdLFstMTIzLjU0MTIyLDQ4LjIyNDU1XSxcclxuICAgWy0xMjMuNjc5MDYsNDguMjRdLFstMTI0LjAxMjA2LDQ4LjI5NjY3XSxbLTEyNC43MjcyNSw0OC40OTM0NV1dLFxyXG4gIC8vIEIwMDU1ICgxNiBwdHMpXHJcbiAgW1stMTI0LjcyNzI1LDQ4LjQ5MzQ1XSxbLTEyNC43NTE2Niw0OC40OTcyMV0sWy0xMjQuNzc2MDgsNDguNTAwOTZdLFstMTI0Ljc4ODMsNDguNTAyODRdLFstMTI0LjgxMzI3LDQ4LjUwNDNdLFxyXG4gICBbLTEyNC44MzgyNCw0OC41MDU3Nl0sWy0xMjQuODQwNTMsNDguNTA1OV0sWy0xMjQuODY1NTcsNDguNTA1MTZdLFstMTI0Ljg5MDYsNDguNTA0NDJdLFstMTI0LjkxNTY0LDQ4LjUwMzY4XSxcclxuICAgWy0xMjQuOTE1ODEsNDguNTAzNjddLFstMTI0Ljk0MDc1LDQ4LjUwMjA2XSxbLTEyNC45NjU2OSw0OC41MDA0NF0sWy0xMjQuOTg4NTksNDguNDk4OTVdLFstMTI1LjAwMzAzLDQ4LjQ5NTM0XSxcclxuICAgWy0xMjUuMDE1MDYsNDguNDkyXV0sXHJcbiAgLy8gQjAwNTggKDIwIHB0cylcclxuICBbWy0xMjUuMDE1MDYsNDguNDkyXSxbLTEyNS4wMjYxNSw0OC40ODg5MV0sWy0xMjUuMDQ5MjUsNDguNDgyNDhdLFstMTI1LjA3MjM2LDQ4LjQ3NjA0XSxbLTEyNS4wOTU0NSw0OC40Njk2XSxcclxuICAgWy0xMjUuMDk3NzYsNDguNDY4OTVdLFstMTI1LjExOTU5LDQ4LjQ2MDhdLFstMTI1LjE0MTQzLDQ4LjQ1MjY1XSxbLTEyNS4xNDE2NSw0OC40NTI1Nl0sWy0xMjUuMTU0Nyw0OC40NDYxN10sXHJcbiAgIFstMTI1LjE3NTA0LDQ4LjQzNjQ3XSxbLTEyNS4xOTUzNyw0OC40MjY3NV0sWy0xMjUuMjE1NjksNDguNDE3MDRdLFstMTI1LjIzNjAxLDQ4LjQwNzMyXSxbLTEyNS4yNTYzMiw0OC4zOTc2XSxcclxuICAgWy0xMjUuMjc2NjIsNDguMzg3ODddLFstMTI1LjI5NjkxLDQ4LjM3ODE0XSxbLTEyNS4zMTcxOSw0OC4zNjg0MV0sWy0xMjUuMzM3NDcsNDguMzU4NjddLFstMTI1LjM0NDA3LDQ4LjM1NTVdXSxcclxuXTtcclxuXHJcbi8qKiBTaG9ydGVzdCBkaXN0YW5jZSAobSkgZnJvbSBhIHBvaW50IHRvIGEgcG9seWxpbmUsIG9yIEluZmluaXR5LiAqL1xyXG5mdW5jdGlvbiBkaXN0VG9MaW5lTShsaW5lLCBsYXQsIGxvbikge1xyXG4gIGNvbnN0IG1MYXQgPSAxMTEzMjAsIG1Mb24gPSAxMTEzMjAgKiBNYXRoLmNvcygobGF0ICogTWF0aC5QSSkgLyAxODApO1xyXG4gIGxldCBiZXN0ID0gSW5maW5pdHk7XHJcbiAgZm9yIChsZXQgaSA9IDA7IGkgKyAxIDwgbGluZS5sZW5ndGg7IGkrKykge1xyXG4gICAgY29uc3QgYXggPSAobGluZVtpXVswXSAtIGxvbikgKiBtTG9uLCBheSA9IChsaW5lW2ldWzFdIC0gbGF0KSAqIG1MYXQ7XHJcbiAgICBjb25zdCBieCA9IChsaW5lW2kgKyAxXVswXSAtIGxvbikgKiBtTG9uLCBieSA9IChsaW5lW2kgKyAxXVsxXSAtIGxhdCkgKiBtTGF0O1xyXG4gICAgY29uc3QgZHggPSBieCAtIGF4LCBkeSA9IGJ5IC0gYXk7XHJcbiAgICBjb25zdCBMMiA9IGR4ICogZHggKyBkeSAqIGR5O1xyXG4gICAgY29uc3QgdCA9IEwyID4gMCA/IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICgtYXggKiBkeCAtIGF5ICogZHkpIC8gTDIpKSA6IDA7XHJcbiAgICBjb25zdCBkID0gTWF0aC5oeXBvdChheCArIHQgKiBkeCwgYXkgKyB0ICogZHkpO1xyXG4gICAgaWYgKGQgPCBiZXN0KSBiZXN0ID0gZDtcclxuICB9XHJcbiAgcmV0dXJuIGJlc3Q7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBGbGFnIHJpbmcgc2VnbWVudHMgdGhhdCBhcmUgdGhlIGVkZ2Ugb2YgdGhlIERBVEEgcmF0aGVyIHRoYW4gYSBzaG9yZWxpbmUuXHJcbiAqIFNhbWUgc2hhcGUgYXMgbWFya0RvbWFpblNlYW1zOiBhbiBhcnJheSBwYXJhbGxlbCB0byBgcmluZ3NgIG9mIFNldHMuXHJcbiAqXHJcbiAqIFR3byBzaWduYWxzLCBPUi1lZDpcclxuICpcclxuICogIDEuIFdpdGhpbiBgdG9sTWAgb2YgYW4gYXV0aG9yZWQgYm91bmRhcnkgbGluZSAoZXhhY3Qgd2hlcmUgd2UgaGF2ZSBvbmUg4oCUXHJcbiAqICAgICBOSEQncyBIYXJvIFN0cmFpdCBlZGdlIHNoYXJlcyB2ZXJ0aWNlcyB3aXRoIHRoZSBOT0FBIGJvdW5kYXJ5IG91dHJpZ2h0KS5cclxuICpcclxuICogIDIuIFNlZ21lbnQgbG9uZ2VyIHRoYW4gYG1pblNlZ01gLiBOSEQgc2hvcmVsaW5lIGlzIGRpZ2l0aXplZCBhdCAxOjI0ayBhbmRcclxuICogICAgIHdlIHJlcXVlc3QgaXQgYXQgbWF4QWxsb3dhYmxlT2Zmc2V0IDAuMDAwM8KwICh+MzAgbSksIHNvIGEgbXVsdGkta21cclxuICogICAgIHN0cmFpZ2h0IHJ1biBtZWFucyB0aGUgc291cmNlIHJlYWxseSBpcyBhIHN0cmFpZ2h0IGxpbmUg4oCUIGEgY2xvc3VyZSBvclxyXG4gKiAgICAganVyaXNkaWN0aW9uYWwgZWRnZSwgbmV2ZXIgYSBkaWdpdGl6ZWQgY29hc3QuIE1lYXN1cmVkIDIwMjYtMDktMTQ6XHJcbiAqICAgICAgIEZsYXRoZWFkIExha2UgIDEsMjcxIHNlZ3MsIGxvbmdlc3QgMS4yMyBrbSwgbm9uZSA+IDIga21cclxuICogICAgICAgTGFrZSBXYWxjb3R0ICAgICA5MjQgc2VncywgbG9uZ2VzdCAxLjMxIGttLCBub25lID4gMiBrbVxyXG4gKiAgICAgICBTdHJhaXQvSGFybyAgICAxLDU2OSBzZWdzLCBsb25nZXN0IDIyLjY5IGttLCA4IHNlZ3MgPiAyIGttICg2NyBrbSlcclxuICogICAgICAgVy4gU3RyYWl0ICAgICAgICA2NTQgc2VncywgbG9uZ2VzdCAyOC44NyBrbSwgOSBzZWdzID4gMiBrbSAoMTE3IGttKVxyXG4gKiAgICAgVGhpcyBzaWduYWwgaXMgd2hhdCBjYXRjaGVzIHRoZSB3ZXN0ZXJuIFN0cmFpdCBvZiBKdWFuIGRlIEZ1Y2EsIHdoZXJlXHJcbiAqICAgICBOT0FBJ3Mgc21hbGwtc2NhbGUgYm91bmRhcnkgbGluZSBpcyB+OSBrbSBvZmYgdGhlIHRydWUgTkhEIGNsaXAuXHJcbiAqXHJcbiAqIFNlYW0gc2VnbWVudHMgYXJlIGRyb3BwZWQgYnkgb3dTaG9yZWxpbmVJbmRleCBiZWZvcmUgdGhpcyBmbGFnIGlzIHJlYWQsIHNvIGFcclxuICogbG9uZyBzZWdtZW50IHRoYXQgaXMgcmVhbGx5IGFuIGludGVybmFsIHRpbGUgam9pbiBuZXZlciByZWFjaGVzIHRoZSBtb2RlbC5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBtYXJrT3BlbkJvdW5kYXJpZXMocmluZ3MsIGxpbmVzLCB0b2xNID0gMzAwLCBtaW5TZWdNID0gMjAwMCkge1xyXG4gIGNvbnN0IG91dCA9IHJpbmdzLm1hcCgoKSA9PiBudWxsKTtcclxuICBjb25zdCB1c2UgPSBsaW5lcyAmJiBsaW5lcy5sZW5ndGggPyBsaW5lcyA6IFtdO1xyXG4gIGNvbnN0IHBhZCA9IHRvbE0gLyA4MDAwMDsgLy8gZ2VuZXJvdXMgZGVncmVlcyBmb3IgdGhlIGJib3ggcHJlZmlsdGVyXHJcbiAgY29uc3QgYm94ZXMgPSB1c2UubWFwKChsKSA9PiB7XHJcbiAgICBjb25zdCBiID0gcmluZ3NCYm94KFtsXSk7XHJcbiAgICByZXR1cm4gW2JbMF0gLSBwYWQsIGJbMV0gLSBwYWQsIGJbMl0gKyBwYWQsIGJbM10gKyBwYWRdO1xyXG4gIH0pO1xyXG4gIGZvciAobGV0IHJpID0gMDsgcmkgPCByaW5ncy5sZW5ndGg7IHJpKyspIHtcclxuICAgIGNvbnN0IHJpbmcgPSByaW5nc1tyaV07XHJcbiAgICBsZXQgb3BlbiA9IG51bGw7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSArIDEgPCByaW5nLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgIGNvbnN0IFt4MSwgeTFdID0gcmluZ1tpXSwgW3gyLCB5Ml0gPSByaW5nW2kgKyAxXTtcclxuICAgICAgY29uc3QgbXggPSAoeDEgKyB4MikgLyAyLCBteSA9ICh5MSArIHkyKSAvIDI7XHJcbiAgICAgIGxldCBoaXQgPSBmYWxzZTtcclxuICAgICAgaWYgKG1pblNlZ00gPiAwKSB7XHJcbiAgICAgICAgY29uc3QgbUxvbiA9IDExMTMyMCAqIE1hdGguY29zKChteSAqIE1hdGguUEkpIC8gMTgwKTtcclxuICAgICAgICBoaXQgPSBNYXRoLmh5cG90KCh4MiAtIHgxKSAqIG1Mb24sICh5MiAtIHkxKSAqIDExMTMyMCkgPiBtaW5TZWdNO1xyXG4gICAgICB9XHJcbiAgICAgIGZvciAobGV0IGxpID0gMDsgIWhpdCAmJiBsaSA8IHVzZS5sZW5ndGg7IGxpKyspIHtcclxuICAgICAgICBjb25zdCBiID0gYm94ZXNbbGldO1xyXG4gICAgICAgIGlmIChteCA8IGJbMF0gfHwgbXggPiBiWzJdIHx8IG15IDwgYlsxXSB8fCBteSA+IGJbM10pIGNvbnRpbnVlO1xyXG4gICAgICAgIGlmIChkaXN0VG9MaW5lTSh1c2VbbGldLCBteSwgbXgpIDw9IHRvbE0pIGhpdCA9IHRydWU7XHJcbiAgICAgIH1cclxuICAgICAgaWYgKGhpdCkgKG9wZW4gfHwgKG9wZW4gPSBuZXcgU2V0KCkpKS5hZGQoaSk7XHJcbiAgICB9XHJcbiAgICBvdXRbcmldID0gb3BlbjtcclxuICB9XHJcbiAgcmV0dXJuIG91dDtcclxufVxyXG5cclxuLyoqIEJ1aWx0LWluIGJvdW5kYXJpZXMgcGx1cyBhbnkgYXV0aG9yZWQgZXh0cmFzIGZyb20gY29uZmlnIChkb2NzIG9yIFVSTHMpLiAqL1xyXG5hc3luYyBmdW5jdGlvbiBsb2FkT3BlbkJvdW5kYXJpZXMob3cpIHtcclxuICBjb25zdCBsaW5lcyA9IFsuLi5CVUlMVElOX09QRU5fQk9VTkRBUklFU107XHJcbiAgZm9yIChjb25zdCBzcmMgb2Ygb3cub3BlbkJvdW5kYXJpZXMgfHwgW10pIHtcclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IGRvYyA9IHR5cGVvZiBzcmMgPT09IFwic3RyaW5nXCIgPyBhd2FpdCBnZXRKc29uKHNyYywge30pIDogc3JjO1xyXG4gICAgICBmb3IgKGNvbnN0IGwgb2YgZG9jLmxpbmVzIHx8IGRvYykgaWYgKEFycmF5LmlzQXJyYXkobCkgJiYgbC5sZW5ndGggPiAxKSBsaW5lcy5wdXNoKGwpO1xyXG4gICAgfSBjYXRjaCB7IC8qIGFuIHVucmVhY2hhYmxlIGV4dHJhcyBmaWxlIG11c3Qgbm90IGJyZWFrIHRoZSBydW4gKi8gfVxyXG4gIH1cclxuICByZXR1cm4gbGluZXM7XHJcbn1cclxuXHJcbi8vIC0tLS0gQ08tT1BTIHRpZGFsLWN1cnJlbnQgcHJlZGljdGlvbnMgKFRpZXIgMyBjb2FzdGFsKSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcblxyXG5jb25zdCBDT09QU19EQVRBX1VSTCA9IFwiaHR0cHM6Ly9hcGkudGlkZXNhbmRjdXJyZW50cy5ub2FhLmdvdi9hcGkvcHJvZC9kYXRhZ2V0dGVyXCI7XHJcbmNvbnN0IENPT1BTX01EQVBJX1VSTCA9IFwiaHR0cHM6Ly9hcGkudGlkZXNhbmRjdXJyZW50cy5ub2FhLmdvdi9tZGFwaS9wcm9kL3dlYmFwaS9zdGF0aW9ucy5qc29uXCI7XHJcbmxldCBDT09QU19DQVRBTE9HID0gbnVsbDsgLy8gbW9kdWxlIGNhY2hlIOKAlCB+NCw0MDAgc3RhdGlvbnMsIGZldGNoZWQgb25jZSBwZXIgc2Vzc2lvblxyXG5cclxuLyoqXHJcbiAqIE5lYXJlc3QgQ08tT1BTIGN1cnJlbnQtcHJlZGljdGlvbiBzdGF0aW9ucyB3aXRoIHRoZWlyIHNpZ25lZCA2LW1pbiBzZXJpZXNcclxuICogcHJvamVjdGVkIG9udG8gZmxvb2QvZWJiIGF4ZXMg4oaSIFt7aWQsIG5hbWUsIGxhdCwgbG9uLCBkaXN0X2ttLFxyXG4gKiBzZXJpZXM6IFt7dCwgdSwgdn1dIChtL3MgdHJ1ZS12ZWN0b3IpfV0uIFRyaWVzIG5lYXJlc3QgY2FuZGlkYXRlcyB1bnRpbFxyXG4gKiBgbWF4TmAgc3VjY2VlZCAoc3Vib3JkaW5hdGUgc3RhdGlvbnMgcmVqZWN0IDYtbWluIGludGVydmFsIOKAlCBza2lwcGVkKS5cclxuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBmZXRjaEN1cnJlbnRTdGF0aW9ucyhsYXQsIGxvbiwgb3csIGhvdXJzTmVlZGVkLCBzdGFydFRNcywgbG9nKSB7XHJcbiAgaWYgKCFDT09QU19DQVRBTE9HKSB7XHJcbiAgICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihDT09QU19NREFQSV9VUkwsIHsgcGFyYW1zOiB7IHR5cGU6IFwiY3VycmVudHByZWRpY3Rpb25zXCIsIHVuaXRzOiBcIm1ldHJpY1wiIH0sIHRpbWVvdXRNczogNjAwMDAgfSk7XHJcbiAgICAvLyB0aGUgY2F0YWxvZyBsaXN0cyBvbmUgcm93IHBlciBiaW4vZGVwdGgg4oCUIGRlZHVwZSB0byBvbmUgcGVyIHN0YXRpb24gaWRcclxuICAgIGNvbnN0IHNlZW4gPSBuZXcgU2V0KCk7XHJcbiAgICBDT09QU19DQVRBTE9HID0gW107XHJcbiAgICBmb3IgKGNvbnN0IHMgb2Ygai5zdGF0aW9ucyB8fCBbXSkge1xyXG4gICAgICBpZiAoc2Vlbi5oYXMocy5pZCkpIGNvbnRpbnVlO1xyXG4gICAgICBzZWVuLmFkZChzLmlkKTtcclxuICAgICAgQ09PUFNfQ0FUQUxPRy5wdXNoKHsgaWQ6IHMuaWQsIG5hbWU6IHMubmFtZSwgbGF0OiBzLmxhdCwgbG9uOiBzLmxuZyB9KTtcclxuICAgIH1cclxuICB9XHJcbiAgY29uc3QgY2FuZHMgPSBDT09QU19DQVRBTE9HXHJcbiAgICAubWFwKChzKSA9PiAoeyAuLi5zLCBkaXN0X206IGhhdmVyc2luZU0obGF0LCBsb24sIHMubGF0LCBzLmxvbikgfSkpXHJcbiAgICAuZmlsdGVyKChzKSA9PiBzLmRpc3RfbSA8PSBvdy5jdXJyZW50U3RhdGlvbk1heEttICogMTAwMClcclxuICAgIC5zb3J0KChhLCBiKSA9PiBhLmRpc3RfbSAtIGIuZGlzdF9tKVxyXG4gICAgLnNsaWNlKDAsIG93LmN1cnJlbnRTdGF0aW9uc01heCAqIDMpOyAvLyBzcGFyZSBjYW5kaWRhdGVzIGZvciBmYWlsdXJlc1xyXG4gIGNvbnN0IGJlZ2luTXMgPSBzdGFydFRNcyAtIDIgKiAzNjAwZTM7XHJcbiAgY29uc3QgZCA9IG5ldyBEYXRlKGJlZ2luTXMpO1xyXG4gIGNvbnN0IHBhZCA9ICh4KSA9PiBTdHJpbmcoeCkucGFkU3RhcnQoMiwgXCIwXCIpO1xyXG4gIGNvbnN0IGJlZ2luID0gYCR7ZC5nZXRVVENGdWxsWWVhcigpfSR7cGFkKGQuZ2V0VVRDTW9udGgoKSArIDEpfSR7cGFkKGQuZ2V0VVRDRGF0ZSgpKX0gJHtwYWQoZC5nZXRVVENIb3VycygpKX06JHtwYWQoZC5nZXRVVENNaW51dGVzKCkpfWA7XHJcbiAgY29uc3QgcmFuZ2UgPSBNYXRoLmNlaWwoaG91cnNOZWVkZWQgKyA4KTtcclxuICBjb25zdCBvdXQgPSBbXTtcclxuICBmb3IgKGNvbnN0IGMgb2YgY2FuZHMpIHtcclxuICAgIGlmIChvdXQubGVuZ3RoID49IG93LmN1cnJlbnRTdGF0aW9uc01heCkgYnJlYWs7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBqID0gYXdhaXQgZ2V0SnNvbihDT09QU19EQVRBX1VSTCwge1xyXG4gICAgICAgIHBhcmFtczoge1xyXG4gICAgICAgICAgc3RhdGlvbjogYy5pZCwgcHJvZHVjdDogXCJjdXJyZW50c19wcmVkaWN0aW9uc1wiLFxyXG4gICAgICAgICAgYmVnaW5fZGF0ZTogYmVnaW4sIHJhbmdlOiBTdHJpbmcocmFuZ2UpLFxyXG4gICAgICAgICAgdGltZV96b25lOiBcImdtdFwiLCBpbnRlcnZhbDogXCI2XCIsIHVuaXRzOiBcIm1ldHJpY1wiLCBmb3JtYXQ6IFwianNvblwiLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgdHJpZXM6IDEsIHRpbWVvdXRNczogMzAwMDAsXHJcbiAgICAgIH0pO1xyXG4gICAgICBjb25zdCBjcCA9IGouY3VycmVudF9wcmVkaWN0aW9ucyAmJiBqLmN1cnJlbnRfcHJlZGljdGlvbnMuY3A7XHJcbiAgICAgIGlmICghQXJyYXkuaXNBcnJheShjcCkgfHwgY3AubGVuZ3RoIDwgMTApIHRocm93IG5ldyBFcnJvcihcImVtcHR5XCIpO1xyXG4gICAgICBjb25zdCBzZXJpZXMgPSBjcC5tYXAoKHIpID0+IHtcclxuICAgICAgICBjb25zdCBzcGQgPSBOdW1iZXIoci5WZWxvY2l0eV9NYWpvcikgLyAxMDA7IC8vIGNtL3MgKG1ldHJpYykg4oaSIG0vcywgc2lnbmVkICtmbG9vZC/iiJJlYmJcclxuICAgICAgICBjb25zdCBkaXIgPSAoKHNwZCA+PSAwID8gTnVtYmVyKHIubWVhbkZsb29kRGlyKSA6IE51bWJlcihyLm1lYW5FYmJEaXIpKSAqIE1hdGguUEkpIC8gMTgwO1xyXG4gICAgICAgIGNvbnN0IG1hZyA9IE1hdGguYWJzKHNwZCk7XHJcbiAgICAgICAgcmV0dXJuIHsgdDogRGF0ZS5wYXJzZShyLlRpbWUucmVwbGFjZShcIiBcIiwgXCJUXCIpICsgXCJaXCIpLCB1OiBtYWcgKiBNYXRoLnNpbihkaXIpLCB2OiBtYWcgKiBNYXRoLmNvcyhkaXIpIH07XHJcbiAgICAgIH0pLmZpbHRlcigoeCkgPT4gTnVtYmVyLmlzRmluaXRlKHgudCkgJiYgTnVtYmVyLmlzRmluaXRlKHgudSkpO1xyXG4gICAgICBpZiAoc2VyaWVzLmxlbmd0aCA8IDEwKSB0aHJvdyBuZXcgRXJyb3IoXCJ1bnBhcnNlYWJsZVwiKTtcclxuICAgICAgb3V0LnB1c2goeyBpZDogYy5pZCwgbmFtZTogYy5uYW1lLCBsYXQ6IGMubGF0LCBsb246IGMubG9uLCBkaXN0X2ttOiBNYXRoLnJvdW5kKGMuZGlzdF9tIC8gMTAwKSAvIDEwLCBzZXJpZXMgfSk7XHJcbiAgICAgIGlmIChsb2cpIGxvZyhgICBjdXJyZW50IHN0YXRpb24gJHtjLmlkfSAke2MubmFtZX0gQCAkeyhjLmRpc3RfbSAvIDEwMDApLnRvRml4ZWQoMSl9IGttIOKAlCAke3Nlcmllcy5sZW5ndGh9IHB0c2ApO1xyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBpZiAobG9nKSBsb2coYCAgY3VycmVudCBzdGF0aW9uICR7Yy5pZH0gc2tpcHBlZDogJHtTdHJpbmcoZSkuc2xpY2UoMCwgNjApfWApO1xyXG4gICAgfVxyXG4gIH1cclxuICByZXR1cm4gb3V0O1xyXG59XHJcblxyXG4vKiogSG91cmx5IGZvcmVjYXN0IHdpbmQgYXQgYSBwb2ludCBhcyBbe3Q6IG1zLCB1LCB2fV0gKDEwIG0sIG0vcykuICovXHJcbmFzeW5jIGZ1bmN0aW9uIGZldGNoV2luZFNlcmllcyhsYXQsIGxvbiwgaG91cnNOZWVkZWQpIHtcclxuICBjb25zdCBkYXlzID0gTWF0aC5taW4oMTYsIE1hdGguY2VpbChob3Vyc05lZWRlZCAvIDI0KSArIDEpO1xyXG4gIGNvbnN0IGogPSBhd2FpdCBnZXRKc29uKE9QRU5fTUVURU9fVVJMLCB7XHJcbiAgICBwYXJhbXM6IHtcclxuICAgICAgbGF0aXR1ZGU6IGxhdC50b0ZpeGVkKDQpLCBsb25naXR1ZGU6IGxvbi50b0ZpeGVkKDQpLFxyXG4gICAgICBob3VybHk6IFwid2luZF9zcGVlZF8xMG0sd2luZF9kaXJlY3Rpb25fMTBtXCIsXHJcbiAgICAgIHdpbmRfc3BlZWRfdW5pdDogXCJtc1wiLCBmb3JlY2FzdF9kYXlzOiBTdHJpbmcoZGF5cyksIHRpbWV6b25lOiBcIlVUQ1wiLFxyXG4gICAgfSxcclxuICB9KTtcclxuICBjb25zdCBoID0gai5ob3VybHk7XHJcbiAgY29uc3Qgc2VyaWVzID0gaC50aW1lLm1hcCgodCwgaSkgPT4ge1xyXG4gICAgY29uc3QgciA9IChoLndpbmRfZGlyZWN0aW9uXzEwbVtpXSAqIE1hdGguUEkpIC8gMTgwOyAvLyBtZXRlb3JvbG9naWNhbCBGUk9NXHJcbiAgICBjb25zdCBzID0gaC53aW5kX3NwZWVkXzEwbVtpXTtcclxuICAgIHJldHVybiB7IHQ6IERhdGUucGFyc2UodCArIFwiOjAwWlwiKSwgdTogLXMgKiBNYXRoLnNpbihyKSwgdjogLXMgKiBNYXRoLmNvcyhyKSB9O1xyXG4gIH0pO1xyXG4gIHJldHVybiB7IHNlcmllcywgc291cmNlOiBcIm9wZW4tbWV0ZW9cIiwgcG9pbnRzOiBzZXJpZXMubGVuZ3RoIH07XHJcbn1cclxuXHJcbmZ1bmN0aW9uIG93V2luZEF0KHNlcmllcywgdE1zKSB7XHJcbiAgaWYgKCFzZXJpZXMubGVuZ3RoKSByZXR1cm4gWzAsIDBdO1xyXG4gIGlmICh0TXMgPD0gc2VyaWVzWzBdLnQpIHJldHVybiBbc2VyaWVzWzBdLnUsIHNlcmllc1swXS52XTtcclxuICBjb25zdCBsYXN0ID0gc2VyaWVzW3Nlcmllcy5sZW5ndGggLSAxXTtcclxuICBpZiAodE1zID49IGxhc3QudCkgcmV0dXJuIFtsYXN0LnUsIGxhc3Qudl07XHJcbiAgbGV0IGxvID0gMCwgaGkgPSBzZXJpZXMubGVuZ3RoIC0gMTtcclxuICB3aGlsZSAoaGkgLSBsbyA+IDEpIHtcclxuICAgIGNvbnN0IG1pZCA9IChsbyArIGhpKSA+PiAxO1xyXG4gICAgaWYgKHNlcmllc1ttaWRdLnQgPD0gdE1zKSBsbyA9IG1pZDsgZWxzZSBoaSA9IG1pZDtcclxuICB9XHJcbiAgY29uc3QgQSA9IHNlcmllc1tsb10sIEIgPSBzZXJpZXNbaGldO1xyXG4gIGNvbnN0IGYgPSAodE1zIC0gQS50KSAvIChCLnQgLSBBLnQpO1xyXG4gIHJldHVybiBbQS51ICsgZiAqIChCLnUgLSBBLnUpLCBBLnYgKyBmICogKEIudiAtIEEudildO1xyXG59XHJcblxyXG4vLyBzZWVkZWQgUk5HIChtdWxiZXJyeTMyICsgQm94LU11bGxlcikg4oCUIGRldGVybWluaXN0aWMgcmVwbGF5c1xyXG5mdW5jdGlvbiBvd01ha2VSbmcoc2VlZCkge1xyXG4gIGxldCBhID0gc2VlZCA+Pj4gMDtcclxuICBsZXQgc3BhcmUgPSBudWxsO1xyXG4gIGNvbnN0IG5leHQgPSAoKSA9PiB7XHJcbiAgICBhIHw9IDA7IGEgPSAoYSArIDB4NmQyYjc5ZjUpIHwgMDtcclxuICAgIGxldCB0ID0gTWF0aC5pbXVsKGEgXiAoYSA+Pj4gMTUpLCAxIHwgYSk7XHJcbiAgICB0ID0gKHQgKyBNYXRoLmltdWwodCBeICh0ID4+PiA3KSwgNjEgfCB0KSkgXiB0O1xyXG4gICAgcmV0dXJuICgodCBeICh0ID4+PiAxNCkpID4+PiAwKSAvIDQyOTQ5NjcyOTY7XHJcbiAgfTtcclxuICByZXR1cm4ge1xyXG4gICAgbmV4dCxcclxuICAgIHVuaWZvcm06IChsbywgaGkpID0+IGxvICsgKGhpIC0gbG8pICogbmV4dCgpLFxyXG4gICAgZ2F1c3NpYW4oKSB7XHJcbiAgICAgIGlmIChzcGFyZSAhPT0gbnVsbCkgeyBjb25zdCB2ID0gc3BhcmU7IHNwYXJlID0gbnVsbDsgcmV0dXJuIHY7IH1cclxuICAgICAgbGV0IHUxID0gMDtcclxuICAgICAgd2hpbGUgKHUxID09PSAwKSB1MSA9IG5leHQoKTtcclxuICAgICAgY29uc3QgdTIgPSBuZXh0KCk7XHJcbiAgICAgIGNvbnN0IHIgPSBNYXRoLnNxcnQoLTIgKiBNYXRoLmxvZyh1MSkpO1xyXG4gICAgICBzcGFyZSA9IHIgKiBNYXRoLnNpbigyICogTWF0aC5QSSAqIHUyKTtcclxuICAgICAgcmV0dXJuIHIgKiBNYXRoLmNvcygyICogTWF0aC5QSSAqIHUyKTtcclxuICAgIH0sXHJcbiAgfTtcclxufVxyXG5cclxuZnVuY3Rpb24gb3dQcm9qZWN0aW9uKGxhdDAsIGxvbjApIHtcclxuICBjb25zdCBtUGVyRGVnTG9uID0gTV9QRVJfREVHX0xBVCAqIE1hdGguY29zKChsYXQwICogTWF0aC5QSSkgLyAxODApO1xyXG4gIHJldHVybiB7XHJcbiAgICB0b1hZOiAobGF0LCBsb24pID0+IFsobG9uIC0gbG9uMCkgKiBtUGVyRGVnTG9uLCAobGF0IC0gbGF0MCkgKiBNX1BFUl9ERUdfTEFUXSxcclxuICAgIHRvTGF0TG9uOiAoeCwgeSkgPT4gW2xhdDAgKyB5IC8gTV9QRVJfREVHX0xBVCwgbG9uMCArIHggLyBtUGVyRGVnTG9uXSxcclxuICB9O1xyXG59XHJcblxyXG5mdW5jdGlvbiBvd1NlZ0ludGVyc2VjdFQoYXgsIGF5LCBieCwgYnksIGN4LCBjeSwgZHgsIGR5KSB7XHJcbiAgY29uc3QgcnggPSBieCAtIGF4LCByeSA9IGJ5IC0gYXksIHN4ID0gZHggLSBjeCwgc3kgPSBkeSAtIGN5O1xyXG4gIGNvbnN0IGRlbm9tID0gcnggKiBzeSAtIHJ5ICogc3g7XHJcbiAgaWYgKGRlbm9tID09PSAwKSByZXR1cm4gbnVsbDtcclxuICBjb25zdCB0ID0gKChjeCAtIGF4KSAqIHN5IC0gKGN5IC0gYXkpICogc3gpIC8gZGVub207XHJcbiAgY29uc3QgdSA9ICgoY3ggLSBheCkgKiByeSAtIChjeSAtIGF5KSAqIHJ4KSAvIGRlbm9tO1xyXG4gIHJldHVybiB0ID49IDAgJiYgdCA8PSAxICYmIHUgPj0gMCAmJiB1IDw9IDEgPyB0IDogbnVsbDtcclxufVxyXG5cclxuLyoqIFVuaWZvcm0gZ3JpZCBvdmVyIHNob3JlbGluZSBzZWdtZW50czsgc2VnbWVudHMgcmVtZW1iZXIgcmluZyArIG9yZGluYWwgc29cclxuICogIGJlYWNoZWQgcGFydGljbGVzIGNhbiBiZSBjbHVzdGVyZWQgaW50byBjb250aWd1b3VzIHNob3JlbGluZSBhcmNzLlxyXG4gKlxyXG4gKiAgdjEuMTEgb3B0czpcclxuICogICAgc2VhbXMg4oCUIHBlci1yaW5nIFNldCBvZiBvcmRpbmFscyB0aGF0IGFyZSBJTlRFUk5BTCBTRUFNUyAoZG9tYWluIHdhdGVyIG9uXHJcbiAqICAgICAgICAgICAgdGhlIGZhciBzaWRlKS4gRHJvcHBlZCBlbnRpcmVseTogdGhleSBhcmUgbm90IGJhcnJpZXJzIGF0IGFsbC5cclxuICogICAgb3BlbiAg4oCUIHBlci1yaW5nIFNldCBvZiBvcmRpbmFscyB0aGF0IGFyZSBPUEVOIEJPVU5EQVJJRVMgKHRoZSBkYXRhIGVuZHMsXHJcbiAqICAgICAgICAgICAgbm90IHRoZSB3YXRlcikuIEtlcHQgYXMgYmFycmllcnMgYnV0IGZsYWdnZWQsIHNvIGEgcGFydGljbGVcclxuICogICAgICAgICAgICBjcm9zc2luZyBvbmUgZXhpdHMgdGhlIG1vZGVsZWQgZG9tYWluIGluc3RlYWQgb2YgYmVhY2hpbmcuXHJcbiAqL1xyXG5mdW5jdGlvbiBvd1Nob3JlbGluZUluZGV4KHJpbmdzWFksIG9wdHMgPSB7fSkge1xyXG4gIGNvbnN0IHsgc2VhbXMgPSBudWxsLCBvcGVuID0gbnVsbCwgY2VsbE0gPSA1MDAgfSA9IG9wdHM7XHJcbiAgY29uc3Qgc2VncyA9IFtdLCBzZWdNZXRhID0gW107XHJcbiAgcmluZ3NYWS5mb3JFYWNoKChyaW5nLCByaW5nSWR4KSA9PiB7XHJcbiAgICBjb25zdCBzZWFtU2V0ID0gc2VhbXMgJiYgc2VhbXNbcmluZ0lkeF07XHJcbiAgICBjb25zdCBvcGVuU2V0ID0gb3BlbiAmJiBvcGVuW3JpbmdJZHhdO1xyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCByaW5nLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgIGNvbnN0IGEgPSByaW5nW2ldLCBiID0gcmluZ1soaSArIDEpICUgcmluZy5sZW5ndGhdO1xyXG4gICAgICBpZiAoYVswXSA9PT0gYlswXSAmJiBhWzFdID09PSBiWzFdKSBjb250aW51ZTtcclxuICAgICAgaWYgKHNlYW1TZXQgJiYgc2VhbVNldC5oYXMoaSkpIGNvbnRpbnVlOyAvLyBub3QgYSBzaG9yZWxpbmUg4oCUIG9wZW4gd2F0ZXJcclxuICAgICAgc2Vncy5wdXNoKFthWzBdLCBhWzFdLCBiWzBdLCBiWzFdXSk7XHJcbiAgICAgIHNlZ01ldGEucHVzaCh7IHJpbmc6IHJpbmdJZHgsIG9yZDogaSwgb3BlbjogISEob3BlblNldCAmJiBvcGVuU2V0LmhhcyhpKSkgfSk7XHJcbiAgICB9XHJcbiAgfSk7XHJcbiAgY29uc3QgY2VsbHMgPSBuZXcgTWFwKCk7XHJcbiAgY29uc3Qga2V5ID0gKGksIGopID0+IGkgKyBcIixcIiArIGo7XHJcbiAgc2Vncy5mb3JFYWNoKChzLCBpZHgpID0+IHtcclxuICAgIGNvbnN0IGkwID0gTWF0aC5mbG9vcihNYXRoLm1pbihzWzBdLCBzWzJdKSAvIGNlbGxNKSwgaTEgPSBNYXRoLmZsb29yKE1hdGgubWF4KHNbMF0sIHNbMl0pIC8gY2VsbE0pO1xyXG4gICAgY29uc3QgajAgPSBNYXRoLmZsb29yKE1hdGgubWluKHNbMV0sIHNbM10pIC8gY2VsbE0pLCBqMSA9IE1hdGguZmxvb3IoTWF0aC5tYXgoc1sxXSwgc1szXSkgLyBjZWxsTSk7XHJcbiAgICBmb3IgKGxldCBpID0gaTA7IGkgPD0gaTE7IGkrKylcclxuICAgICAgZm9yIChsZXQgaiA9IGowOyBqIDw9IGoxOyBqKyspIHtcclxuICAgICAgICBjb25zdCBrID0ga2V5KGksIGopO1xyXG4gICAgICAgIGxldCBhcnIgPSBjZWxscy5nZXQoayk7XHJcbiAgICAgICAgaWYgKCFhcnIpIHsgYXJyID0gW107IGNlbGxzLnNldChrLCBhcnIpOyB9XHJcbiAgICAgICAgYXJyLnB1c2goaWR4KTtcclxuICAgICAgfVxyXG4gIH0pO1xyXG4gIHJldHVybiB7IHNlZ3MsIHNlZ01ldGEsIGNlbGxzLCBjZWxsTSwga2V5IH07XHJcbn1cclxuXHJcbmZ1bmN0aW9uIG93Rmlyc3RDcm9zc2luZyhpbmRleCwgeDEsIHkxLCB4MiwgeTIpIHtcclxuICBjb25zdCB7IHNlZ3MsIGNlbGxzLCBjZWxsTSwga2V5IH0gPSBpbmRleDtcclxuICBjb25zdCBpMCA9IE1hdGguZmxvb3IoTWF0aC5taW4oeDEsIHgyKSAvIGNlbGxNKSwgaTEgPSBNYXRoLmZsb29yKE1hdGgubWF4KHgxLCB4MikgLyBjZWxsTSk7XHJcbiAgY29uc3QgajAgPSBNYXRoLmZsb29yKE1hdGgubWluKHkxLCB5MikgLyBjZWxsTSksIGoxID0gTWF0aC5mbG9vcihNYXRoLm1heCh5MSwgeTIpIC8gY2VsbE0pO1xyXG4gIGNvbnN0IHNlZW4gPSBuZXcgU2V0KCk7XHJcbiAgbGV0IGJlc3QgPSBudWxsO1xyXG4gIGZvciAobGV0IGkgPSBpMDsgaSA8PSBpMTsgaSsrKVxyXG4gICAgZm9yIChsZXQgaiA9IGowOyBqIDw9IGoxOyBqKyspIHtcclxuICAgICAgY29uc3QgYXJyID0gY2VsbHMuZ2V0KGtleShpLCBqKSk7XHJcbiAgICAgIGlmICghYXJyKSBjb250aW51ZTtcclxuICAgICAgZm9yIChjb25zdCBpZHggb2YgYXJyKSB7XHJcbiAgICAgICAgaWYgKHNlZW4uaGFzKGlkeCkpIGNvbnRpbnVlO1xyXG4gICAgICAgIHNlZW4uYWRkKGlkeCk7XHJcbiAgICAgICAgY29uc3QgcyA9IHNlZ3NbaWR4XTtcclxuICAgICAgICBjb25zdCB0ID0gb3dTZWdJbnRlcnNlY3RUKHgxLCB5MSwgeDIsIHkyLCBzWzBdLCBzWzFdLCBzWzJdLCBzWzNdKTtcclxuICAgICAgICBpZiAodCAhPT0gbnVsbCAmJiAoYmVzdCA9PT0gbnVsbCB8fCB0IDwgYmVzdC50KSkgYmVzdCA9IHsgdCwgaWR4IH07XHJcbiAgICAgIH1cclxuICAgIH1cclxuICBpZiAoYmVzdCA9PT0gbnVsbCkgcmV0dXJuIG51bGw7XHJcbiAgcmV0dXJuIHtcclxuICAgIHQ6IGJlc3QudCwgaWR4OiBiZXN0LmlkeCxcclxuICAgIHg6IHgxICsgYmVzdC50ICogKHgyIC0geDEpLCB5OiB5MSArIGJlc3QudCAqICh5MiAtIHkxKSxcclxuICB9O1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gY29udmV4SHVsbChwb2ludHNYWSkge1xyXG4gIGNvbnN0IHB0cyA9IFsuLi5wb2ludHNYWV0uc29ydCgoYSwgYikgPT4gYVswXSAtIGJbMF0gfHwgYVsxXSAtIGJbMV0pO1xyXG4gIGlmIChwdHMubGVuZ3RoIDwgMykgcmV0dXJuIHB0cztcclxuICBjb25zdCBjcm9zcyA9IChvLCBhLCBiKSA9PiAoYVswXSAtIG9bMF0pICogKGJbMV0gLSBvWzFdKSAtIChhWzFdIC0gb1sxXSkgKiAoYlswXSAtIG9bMF0pO1xyXG4gIGNvbnN0IGxvd2VyID0gW107XHJcbiAgZm9yIChjb25zdCBwIG9mIHB0cykge1xyXG4gICAgd2hpbGUgKGxvd2VyLmxlbmd0aCA+PSAyICYmIGNyb3NzKGxvd2VyW2xvd2VyLmxlbmd0aCAtIDJdLCBsb3dlcltsb3dlci5sZW5ndGggLSAxXSwgcCkgPD0gMCkgbG93ZXIucG9wKCk7XHJcbiAgICBsb3dlci5wdXNoKHApO1xyXG4gIH1cclxuICBjb25zdCB1cHBlciA9IFtdO1xyXG4gIGZvciAobGV0IGkgPSBwdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcclxuICAgIGNvbnN0IHAgPSBwdHNbaV07XHJcbiAgICB3aGlsZSAodXBwZXIubGVuZ3RoID49IDIgJiYgY3Jvc3ModXBwZXJbdXBwZXIubGVuZ3RoIC0gMl0sIHVwcGVyW3VwcGVyLmxlbmd0aCAtIDFdLCBwKSA8PSAwKSB1cHBlci5wb3AoKTtcclxuICAgIHVwcGVyLnB1c2gocCk7XHJcbiAgfVxyXG4gIGxvd2VyLnBvcCgpOyB1cHBlci5wb3AoKTtcclxuICByZXR1cm4gbG93ZXIuY29uY2F0KHVwcGVyKTtcclxufVxyXG5cclxuLyoqIFByb3RlY3RpdmUvZXhjbHVzaW9uIGJvb20gZm9yIGEgc2hvcmVsaW5lIGFyYyAob3BlbiB3YXRlciDigJQgdGhlIHJpdmVyXHJcbiAqICBkZWZsZWN0aW9uIHJ1bGUgc2luKHRoZXRhKT0wLjM1L3YgZG9lcyBOT1QgYXBwbHkgd2l0aCBubyBwZXJzaXN0ZW50XHJcbiAqICBjdXJyZW50KS4gUGxhbm5pbmctbGV2ZWw6IGFyYyBsZW5ndGggKyByZXNlcnZlLCA1MC1mdCBzdGlja3MuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBlc3RpbWF0ZVNob3JlbGluZUJvb20obGVuZ3RoTSwgb3B0cyA9IHt9KSB7XHJcbiAgY29uc3QgcmVzZXJ2ZVBjdCA9IG9wdHMucmVzZXJ2ZVBjdCA/PyAyMDtcclxuICBjb25zdCBhbmNob3JTcGFjaW5nRnQgPSBvcHRzLmFuY2hvclNwYWNpbmdGdCA/PyAxMDA7XHJcbiAgaWYgKCEobGVuZ3RoTSA+IDApKSByZXR1cm4gbnVsbDtcclxuICBjb25zdCBib29tRnQgPSBNYXRoLmNlaWwoKGxlbmd0aE0gKiAzLjI4MDg0ICogKDEgKyByZXNlcnZlUGN0IC8gMTAwKSkgLyA1MCkgKiA1MDtcclxuICByZXR1cm4geyBib29tX2Z0OiBib29tRnQsIGFuY2hvcnM6IE1hdGgubWF4KDIsIE1hdGguY2VpbChib29tRnQgLyBhbmNob3JTcGFjaW5nRnQpICsgMSksIHByb3RlY3RpdmU6IHRydWUgfTtcclxufVxyXG5cclxuLyoqIE9uZSBwYXJ0aWNsZSBzZXQuIFB1cmUgKyBkZXRlcm1pbmlzdGljIChzZWVkZWQpLiBJbnRlcm5hbC5cclxuICogIGN1cnJlbnRBdCh4LCB5LCB0TXMpIOKGkiBbdSwgdl0gbS9zIChvcHRpb25hbCDigJQgY29hc3RhbCB0aWRhbCBibGVuZCk7XHJcbiAqICBjdXJyZW50cyBhZHZlY3QgYXQgMTAwJSAoR05PTUUpLCB3aW5kYWdlIHJpZGVzIG9uIHRvcC4gKi9cclxuZnVuY3Rpb24gb3dTaW11bGF0ZSh7IHgwLCB5MCwgdE1zMCwgd2luZFNlcmllcywgaW5kZXgsIG93LCB1bmNlcnRhaW50eSwgc2VlZCwgY3VycmVudEF0ID0gbnVsbCB9KSB7XHJcbiAgY29uc3Qgcm5nID0gb3dNYWtlUm5nKHNlZWQpO1xyXG4gIGNvbnN0IGR0ID0gb3cudGltZXN0ZXBTO1xyXG4gIGNvbnN0IG5TdGVwcyA9IE1hdGgucm91bmQoKG93LmR1cmF0aW9uSHIgKiAzNjAwKSAvIGR0KTtcclxuICBjb25zdCBzdGVwc1BlckhvdXIgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKDM2MDAgLyBkdCkpO1xyXG5cclxuICAvLyB3aW5kYWdlOiBleHBsaWNpdCBwZXJzaXN0ZW5jZSBmb3IgZHQgPD0gcGVyc2lzdCAocmVmZXJlbmNlIHJhbmdlIGFzLWlzKTtcclxuICAvLyBwZXItc3RlcCBkcmF3cyB3aXRoIHRoZSBBcHAuIEMgcmVzY2FsZWQgcmFuZ2Ugb25seSBmb3IgZHQgPiBwZXJzaXN0XHJcbiAgY29uc3Qgd01lYW4gPSAob3cud2luZGFnZU1pbiArIG93LndpbmRhZ2VNYXgpIC8gMjtcclxuICBsZXQgd0hhbGYgPSAob3cud2luZGFnZU1heCAtIG93LndpbmRhZ2VNaW4pIC8gMjtcclxuICBsZXQgd1BlcnNpc3RTID0gb3cud2luZGFnZVBlcnNpc3RTO1xyXG4gIGlmIChkdCA+IHdQZXJzaXN0Uykge1xyXG4gICAgd0hhbGYgKj0gTWF0aC5zcXJ0KHdQZXJzaXN0UyAvIGR0KTtcclxuICAgIHdQZXJzaXN0UyA9IGR0O1xyXG4gIH1cclxuICBjb25zdCBkcmF3V2luZGFnZSA9ICgpID0+IE1hdGgubWF4KDAsIHdNZWFuICsgcm5nLnVuaWZvcm0oLXdIYWxmLCB3SGFsZikpO1xyXG4gIGNvbnN0IGRpZmZTdGVwID0gTWF0aC5zcXJ0KDYgKiBvdy5kaWZmdXNpb25NMnMgKiBkdCk7XHJcbiAgY29uc3QgYW5nQ2FwID0gTWF0aC5QSSAvIDM7IC8vIMKxNjDCsCBjYXAgb24gd2luZC1hbmdsZSBwZXJ0dXJiYXRpb24gKEdOT01FIMKnMTUpXHJcbiAgY29uc3QgcFJlZmxvYXQgPSBvdy5yZWZsb2F0SGFsZkxpZmVIciA+IDBcclxuICAgID8gMSAtIE1hdGgucG93KDIsIC0oZHQgLyAzNjAwKSAvIG93LnJlZmxvYXRIYWxmTGlmZUhyKVxyXG4gICAgOiAwOyAvLyA8PSAwIGRpc2FibGVzIHJlZmxvYXRpbmcgKE5PVCBcImluc3RhbnRcIilcclxuXHJcbiAgY29uc3QgTiA9IG93Lm5QYXJ0aWNsZXM7XHJcbiAgY29uc3QgUCA9IG5ldyBBcnJheShOKTtcclxuICBmb3IgKGxldCBpID0gMDsgaSA8IE47IGkrKykge1xyXG4gICAgUFtpXSA9IHtcclxuICAgICAgeDogeDAsIHk6IHkwLCBiZWFjaGVkOiBmYWxzZSwgbGFzdFg6IHgwLCBsYXN0WTogeTAsXHJcbiAgICAgIGJlYWNoVE1zOiBudWxsLCBiZWFjaFNlZzogbnVsbCxcclxuICAgICAgZXhpdGVkOiBmYWxzZSwgZXhpdFRNczogbnVsbCwgLy8gdjEuMTE6IGxlZnQgdGhlIG1vZGVsZWQgZG9tYWluXHJcbiAgICAgIHdpbmRhZ2U6IGRyYXdXaW5kYWdlKCksIHdpbmRhZ2VBZ2VTOiAwLFxyXG4gICAgICBwZXJ0RjogMSwgcGVydEE6IDAsIHBlcnRBZ2VTOiAwLFxyXG4gICAgICBjdXJGOiAxLCBjdXJBOiAwLFxyXG4gICAgfTtcclxuICAgIGlmICh1bmNlcnRhaW50eSkgZHJhd1BlcnR1cmIoUFtpXSk7XHJcbiAgfVxyXG4gIGZ1bmN0aW9uIGRyYXdQZXJ0dXJiKHApIHtcclxuICAgIHAucGVydEYgPSBNYXRoLmV4cChybmcuZ2F1c3NpYW4oKSAqIDAuMyk7IC8vIGxvZ25vcm1hbCBzcGVlZCBmYWN0b3IsIG1lZGlhbiAxXHJcbiAgICBwLnBlcnRBID0gTWF0aC5tYXgoLWFuZ0NhcCwgTWF0aC5taW4oYW5nQ2FwLCAocm5nLmdhdXNzaWFuKCkgKiAyMCAqIE1hdGguUEkpIC8gMTgwKSk7XHJcbiAgICBwLnBlcnRBZ2VTID0gMDtcclxuICAgIC8vIGN1cnJlbnQgcGVydHVyYmF0aW9uIChHTk9NRSDCpzE1IHNwaXJpdCk6IMKxMjAlIHNjYWxlICsgc21hbGwgcm90YXRpb24sXHJcbiAgICAvLyBoZWxkIGZvciB0aGUgcnVuIChjdXJyZW50cyByZS1yYW5kb21pemUgb24gdGhlIDQ4IGggc2NhbGUsID4gb3VyIHJ1bnMpXHJcbiAgICBwLmN1ckYgPSBNYXRoLmV4cChybmcuZ2F1c3NpYW4oKSAqIDAuMik7XHJcbiAgICBwLmN1ckEgPSBNYXRoLm1heCgtMC41MiwgTWF0aC5taW4oMC41MiwgKHJuZy5nYXVzc2lhbigpICogMTAgKiBNYXRoLlBJKSAvIDE4MCkpO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgaG91cmx5ID0gW107XHJcbiAgY29uc3Qgc25hcHNob3QgPSAoaHIpID0+IHtcclxuICAgIC8vIHYxLjExOiBwYXJ0aWNsZXMgdGhhdCBsZWZ0IHRoZSBtb2RlbGVkIGRvbWFpbiBhcmUgZXhjbHVkZWQgZnJvbSB0aGUgaHVsbFxyXG4gICAgLy8gYW5kIHRoZSBjZW50cm9pZCDigJQgdGhlIGRyYXduIHBsdW1lIGlzIG9pbCB3ZSBhcmUgc3RpbGwgbW9kZWxpbmcuIFRoZVxyXG4gICAgLy8gZXhpdGVkIGZyYWN0aW9uIGlzIHJlcG9ydGVkIHNlcGFyYXRlbHkgKHN0YXRzLmV4aXRlZF8qICsgYSB3YXJuaW5nKS5cclxuICAgIGNvbnN0IHBvcyA9IFtdO1xyXG4gICAgbGV0IGN4ID0gMCwgY3kgPSAwLCBuYiA9IDAsIG54MiA9IDAsIG5lID0gMDtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTjsgaSsrKSB7XHJcbiAgICAgIGlmIChQW2ldLmV4aXRlZCkgeyBuZSsrOyBjb250aW51ZTsgfVxyXG4gICAgICBwb3MucHVzaChbUFtpXS54LCBQW2ldLnldKTtcclxuICAgICAgY3ggKz0gUFtpXS54OyBjeSArPSBQW2ldLnk7IG54MisrO1xyXG4gICAgICBpZiAoUFtpXS5iZWFjaGVkKSBuYisrO1xyXG4gICAgfVxyXG4gICAgaG91cmx5LnB1c2goe1xyXG4gICAgICBocixcclxuICAgICAgY2VudHJvaWRYWTogbngyID8gW2N4IC8gbngyLCBjeSAvIG54Ml0gOiBbeDAsIHkwXSxcclxuICAgICAgYmVhY2hlZENvdW50OiBuYiwgZXhpdGVkQ291bnQ6IG5lLCBwb3NpdGlvbnM6IHBvcyxcclxuICAgIH0pO1xyXG4gIH07XHJcbiAgc25hcHNob3QoMCk7XHJcblxyXG4gIGZvciAobGV0IHN0ZXAgPSAxOyBzdGVwIDw9IG5TdGVwczsgc3RlcCsrKSB7XHJcbiAgICBjb25zdCB0TXMgPSB0TXMwICsgKHN0ZXAgLSAxKSAqIGR0ICogMTAwMDsgLy8gZm9yY2luZyBhdCBpbnRlcnZhbCBzdGFydCAoZm9yd2FyZCBFdWxlcilcclxuICAgIGNvbnN0IFt3dTAsIHd2MF0gPSBvd1dpbmRBdCh3aW5kU2VyaWVzLCB0TXMpO1xyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBOOyBpKyspIHtcclxuICAgICAgY29uc3QgcCA9IFBbaV07XHJcbiAgICAgIGlmIChwLmV4aXRlZCkgY29udGludWU7IC8vIGdvbmUgZnJvbSB0aGUgbW9kZWxlZCBkb21haW4g4oCUIG5ldmVyIGNvbWVzIGJhY2tcclxuICAgICAgaWYgKHAuYmVhY2hlZCkge1xyXG4gICAgICAgIGlmIChwUmVmbG9hdCA+IDAgJiYgcm5nLm5leHQoKSA8IHBSZWZsb2F0KSB7XHJcbiAgICAgICAgICBwLmJlYWNoZWQgPSBmYWxzZTsgcC54ID0gcC5sYXN0WDsgcC55ID0gcC5sYXN0WTtcclxuICAgICAgICB9IGVsc2UgY29udGludWU7XHJcbiAgICAgIH1cclxuICAgICAgcC53aW5kYWdlQWdlUyArPSBkdDtcclxuICAgICAgaWYgKHAud2luZGFnZUFnZVMgPj0gd1BlcnNpc3RTKSB7IHAud2luZGFnZSA9IGRyYXdXaW5kYWdlKCk7IHAud2luZGFnZUFnZVMgPSAwOyB9XHJcbiAgICAgIGxldCB3dSA9IHd1MCwgd3YgPSB3djA7XHJcbiAgICAgIGlmICh1bmNlcnRhaW50eSkge1xyXG4gICAgICAgIHAucGVydEFnZVMgKz0gZHQ7XHJcbiAgICAgICAgaWYgKHAucGVydEFnZVMgPj0gMTA4MDApIGRyYXdQZXJ0dXJiKHApOyAvLyAzIGggcGVyc2lzdGVuY2VcclxuICAgICAgICBjb25zdCBjID0gTWF0aC5jb3MocC5wZXJ0QSksIHMgPSBNYXRoLnNpbihwLnBlcnRBKTtcclxuICAgICAgICB3dSA9IHAucGVydEYgKiAod3UwICogYyAtIHd2MCAqIHMpO1xyXG4gICAgICAgIHd2ID0gcC5wZXJ0RiAqICh3dTAgKiBzICsgd3YwICogYyk7XHJcbiAgICAgIH1cclxuICAgICAgbGV0IGN1ID0gMCwgY3YgPSAwO1xyXG4gICAgICBpZiAoY3VycmVudEF0KSB7XHJcbiAgICAgICAgW2N1LCBjdl0gPSBjdXJyZW50QXQocC54LCBwLnksIHRNcyk7XHJcbiAgICAgICAgaWYgKHVuY2VydGFpbnR5KSB7XHJcbiAgICAgICAgICBjb25zdCBjYyA9IE1hdGguY29zKHAuY3VyQSksIGNzID0gTWF0aC5zaW4ocC5jdXJBKTtcclxuICAgICAgICAgIGNvbnN0IHJ1ID0gcC5jdXJGICogKGN1ICogY2MgLSBjdiAqIGNzKTtcclxuICAgICAgICAgIGN2ID0gcC5jdXJGICogKGN1ICogY3MgKyBjdiAqIGNjKTtcclxuICAgICAgICAgIGN1ID0gcnU7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICAgIGNvbnN0IG54ID0gcC54ICsgKGN1ICsgcC53aW5kYWdlICogd3UpICogZHQgKyBybmcudW5pZm9ybSgtMSwgMSkgKiBkaWZmU3RlcDtcclxuICAgICAgY29uc3QgbnkgPSBwLnkgKyAoY3YgKyBwLndpbmRhZ2UgKiB3dikgKiBkdCArIHJuZy51bmlmb3JtKC0xLCAxKSAqIGRpZmZTdGVwO1xyXG4gICAgICBpZiAoaW5kZXgpIHtcclxuICAgICAgICBjb25zdCBoaXQgPSBvd0ZpcnN0Q3Jvc3NpbmcoaW5kZXgsIHAueCwgcC55LCBueCwgbnkpO1xyXG4gICAgICAgIGlmIChoaXQpIHtcclxuICAgICAgICAgIHAubGFzdFggPSBwLng7IHAubGFzdFkgPSBwLnk7IC8vIGxhc3Qgd2F0ZXIgcG9zaXRpb24gKEdOT01FIMKnMTQpXHJcbiAgICAgICAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KG54IC0gcC54LCBueSAtIHAueSkgfHwgMTtcclxuICAgICAgICAgIHAueCA9IGhpdC54IC0gKG54IC0gcC54KSAvIGxlbjsgLy8gbGFuZCAxIG0gc2hvcnQgb2YgdGhlIGNyb3NzaW5nXHJcbiAgICAgICAgICBwLnkgPSBoaXQueSAtIChueSAtIHAueSkgLyBsZW47XHJcbiAgICAgICAgICAvLyB2MS4xMTogYW4gT1BFTiBib3VuZGFyeSBpcyB0aGUgZWRnZSBvZiB0aGUgZGF0YSwgbm90IGEgc2hvcmUuIFRoZVxyXG4gICAgICAgICAgLy8gcGFydGljbGUgbGVhdmVzIHRoZSBtb2RlbGVkIGRvbWFpbiDigJQgaXQgaXMgbm90IGJlYWNoZWQsIGl0IGRvZXMgbm90XHJcbiAgICAgICAgICAvLyByZWZsb2F0LCBhbmQgaXQgbXVzdCBuZXZlciBnZW5lcmF0ZSBhIHNob3JlbGluZSBpbXBhY3Qgb3IgYm9vbS5cclxuICAgICAgICAgIGlmIChpbmRleC5zZWdNZXRhW2hpdC5pZHhdICYmIGluZGV4LnNlZ01ldGFbaGl0LmlkeF0ub3Blbikge1xyXG4gICAgICAgICAgICBwLmV4aXRlZCA9IHRydWU7XHJcbiAgICAgICAgICAgIGlmIChwLmV4aXRUTXMgPT09IG51bGwpIHAuZXhpdFRNcyA9IHRNcyArIGR0ICogMTAwMDtcclxuICAgICAgICAgICAgY29udGludWU7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBwLmJlYWNoZWQgPSB0cnVlO1xyXG4gICAgICAgICAgcC5iZWFjaFNlZyA9IGhpdC5pZHg7XHJcbiAgICAgICAgICBpZiAocC5iZWFjaFRNcyA9PT0gbnVsbCkgcC5iZWFjaFRNcyA9IHRNcyArIGR0ICogMTAwMDtcclxuICAgICAgICAgIGNvbnRpbnVlO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgICBwLnggPSBueDsgcC55ID0gbnk7XHJcbiAgICB9XHJcbiAgICBpZiAoc3RlcCAlIHN0ZXBzUGVySG91ciA9PT0gMCkgc25hcHNob3Qoc3RlcCAvIHN0ZXBzUGVySG91cik7XHJcbiAgfVxyXG4gIHJldHVybiB7IHBhcnRpY2xlczogUCwgaG91cmx5IH07XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBmZXRjaE9wZW5XYXRlckRhdGEg4oCUIGFsbCBuZXR3b3JrIGZvciBvbmUgb3Blbi13YXRlciBydW4uIFdhdGVyYm9keSBtYXkgYmVcclxuICogcGFzc2VkIHByZS1mZXRjaGVkIChydW5UcmFjZSBkaXNwYXRjaCBhbHJlYWR5IHF1ZXJpZWQgaXQpLlxyXG4gKiBzdGFydE9mZnNldEhyIHNoaWZ0cyB0aGUgc2ltIHN0YXJ0IGludG8gdGhlIGZvcmVjYXN0IChpbXBvdW5kbWVudFxyXG4gKiBjb250aW51YXRpb25zIHN0YXJ0IHdoZW4gdGhlIHJpdmVyIHBsdW1lIEFSUklWRVMsIG5vdCBub3cpLlxyXG4gKi9cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGZldGNoT3BlbldhdGVyRGF0YShsYXQsIGxvbiwgY29uZmlnID0ge30sIHdhdGVyYm9keSA9IG51bGwsIHN0YXJ0T2Zmc2V0SHIgPSAwKSB7XHJcbiAgY29uc3QgY2ZnID0geyAuLi5ERUZBVUxUX0NPTkZJRywgLi4uY29uZmlnIH07XHJcbiAgY29uc3Qgb3cgPSB7IC4uLkRFRkFVTFRfT1BFTldBVEVSLCAuLi4oY29uZmlnLm9wZW5XYXRlciB8fCB7fSkgfTtcclxuICBjb25zdCBsb2cgPSBjZmcudmVyYm9zZSA/ICguLi5hKSA9PiBjb25zb2xlLmxvZyguLi5hKSA6IG51bGw7XHJcbiAgY29uc3QgcHJvZ3Jlc3MgPSBwcm9ncmVzc0ZuKGNmZyk7XHJcbiAgY29uc3QgbmhkSGl0czAgPSBuaGRTdGF0ZS5taXJyb3JIaXRzO1xyXG4gIGlmICghd2F0ZXJib2R5KSBwcm9ncmVzcyhcIkNoZWNraW5nIHdoZXRoZXIgdGhlIHBvaW50IGlzIGluIGEgbGFrZSBvciBlc3R1YXJ5IChVU0dTIE5IRCnigKZcIik7XHJcbiAgbGV0IHdiID0gd2F0ZXJib2R5IHx8IChhd2FpdCBxdWVyeVdhdGVyYm9keShsYXQsIGxvbiwgY29uZmlnKSk7XHJcbiAgLy8gdjEuMTAgcmVzY3VlOiBpbXBvdW5kbWVudCBzdG9wIHBvaW50cyBjYW4gbGFuZCBpbiBOSEQgcG9seWdvbiBnYXBzLCBvciBpblxyXG4gIC8vIHdhdGVyIHRoYXQgb25seSBleGlzdHMgYXMgYSBsYWtlL3JpdmVyLUFyZWEgcG9seWdvbiBuZWFyYnkg4oCUIHNlYXJjaCB0aGVcclxuICAvLyBhcmVhIGJlZm9yZSBnaXZpbmcgdXAgKHRoZSBlbnRyeSBzbmFwIGJlbG93IGhhbmRsZXMgbGFuZGluZyBvdXRzaWRlIGl0KS5cclxuICAvLyB2MS4xMTogdGhlIHJlc2N1ZSBhbHNvIGZpcmVzIHdoZW4gdGhlIFBJUCBoaXQgaXMgdG9vIHNtYWxsIHRvIG1vZGVsLCBzbyBhXHJcbiAgLy8gc2xpdmVyIGF0IHRoZSB0ZXJtaW51cyBjYW4gc3RpbGwgYmUgcmVwbGFjZWQgYnkgdGhlIHJlYWwgbGFrZSBuZXh0IGRvb3IuXHJcbiAgaWYgKCFhY2NlcHRzT3BlbldhdGVyKHdiLCBvdykpIHtcclxuICAgIGNvbnN0IG5lYXIgPSBhd2FpdCBxdWVyeU9wZW5XYXRlck5lYXIobGF0LCBsb24sIGNvbmZpZykuY2F0Y2goKCkgPT4gbnVsbCk7XHJcbiAgICBpZiAoYWNjZXB0c09wZW5XYXRlcihuZWFyLCBvdykpIHdiID0gbmVhcjtcclxuICB9XHJcbiAgaWYgKCF3YikgdGhyb3cgbmV3IEVycm9yKFwicG9pbnQgaXMgbm90IGluc2lkZSBhbiBOSEQgd2F0ZXJib2R5XCIpO1xyXG4gIC8vIHYxLjExIGdhdGU6IG5ldmVyIHJ1biB0aGUgcGFydGljbGUgbW9kZWwgaW4gYSByaXZlciBjaGFubmVsLiBXaXRob3V0IHRoaXMgYVxyXG4gIC8vIHN0YWxlIGltcG91bmRtZW50IGZsYWcgKHJlbW92ZWQgZGFtKSBzZWVkcyBhIDEsMDAwLXBhcnRpY2xlIHBsdW1lIGluc2lkZSBhXHJcbiAgLy8gc3ViLWttwrIgcml2ZXItQXJlYSBzbGl2ZXIg4oCUIG9ic2VydmVkIG9uIHRoZSBFbHdoYSBhdCAwLjE0IGttwrIuXHJcbiAgaWYgKCFhY2NlcHRzT3BlbldhdGVyKHdiLCBvdykpIHtcclxuICAgIHRocm93IG5ldyBFcnJvcihcclxuICAgICAgYG5lYXJlc3QgbWFwcGVkIHdhdGVyICgke3diLm5hbWV9LCAke051bWJlcih3Yi5hcmVhX3Nxa20gfHwgMCkudG9GaXhlZCgyKX0ga23CsikgaXMgYSBgICtcclxuICAgICAgYHJpdmVyIGNoYW5uZWwsIG5vdCBhIGxha2Ugb3IgZXN0dWFyeSDigJQgb3Blbi13YXRlciBtb2RlbCBub3QgYXBwbGljYWJsZSBoZXJlYCk7XHJcbiAgfVxyXG4gIC8vIHYxLjExOiB0aGUgc2ltdWxhdGlvbiBkb21haW4gaXMgZXZlcnkgd2F0ZXIgcG9seWdvbiBuZWFyIHRoZSBydW4sIG5vdCBqdXN0XHJcbiAgLy8gdGhlIG9uZSB0aGUgY2xpY2sgbGFuZGVkIGluIOKAlCBzZWUgcXVlcnlXYXRlckRvbWFpbiAvIG1hcmtEb21haW5TZWFtcy5cclxuICBwcm9ncmVzcyhgQnVpbGRpbmcgdGhlIG9wZW4td2F0ZXIgZG9tYWluIGFyb3VuZCAke3diLm5hbWV9IChOSEQgcG9seWdvbnMp4oCmYCk7XHJcbiAgY29uc3QgZG9tYWluID0gYXdhaXQgcXVlcnlXYXRlckRvbWFpbihsYXQsIGxvbiwgY29uZmlnLCB3YikuY2F0Y2goKCkgPT4gW3diXSk7XHJcbiAgY29uc3QgZG9tYWluUmluZ3MgPSBbXTtcclxuICBjb25zdCBkb21haW5SaW5nT3duZXIgPSBbXTtcclxuICBkb21haW4uZm9yRWFjaCgocCwgcGkpID0+IHAucmluZ3MuZm9yRWFjaCgocikgPT4ge1xyXG4gICAgZG9tYWluUmluZ3MucHVzaChyKTsgZG9tYWluUmluZ093bmVyLnB1c2gocGkpO1xyXG4gIH0pKTtcclxuICBjb25zdCBkb21haW5TZWFtcyA9IG1hcmtEb21haW5TZWFtcyhkb21haW4sIGRvbWFpblJpbmdzLCBkb21haW5SaW5nT3duZXIsXHJcbiAgICBvdy5zZWFtUHJvYmVNLCBvdy5zZWFtQ29pbmNpZGVuY2VNKTtcclxuICBjb25zdCBkb21haW5PcGVuID0gbWFya09wZW5Cb3VuZGFyaWVzKGRvbWFpblJpbmdzLCBhd2FpdCBsb2FkT3BlbkJvdW5kYXJpZXMob3cpLFxyXG4gICAgb3cub3BlbkJvdW5kYXJ5VG9sTSwgb3cub3BlbkJvdW5kYXJ5TWluU2VnTSk7XHJcbiAgaWYgKGxvZykge1xyXG4gICAgY29uc3QgblNlYW0gPSBkb21haW5TZWFtcy5yZWR1Y2UoKGEsIHMpID0+IGEgKyAocyA/IHMuc2l6ZSA6IDApLCAwKTtcclxuICAgIGNvbnN0IG5PcGVuID0gZG9tYWluT3Blbi5yZWR1Y2UoKGEsIHMpID0+IGEgKyAocyA/IHMuc2l6ZSA6IDApLCAwKTtcclxuICAgIGxvZyhgICBkb21haW46ICR7ZG9tYWluLmxlbmd0aH0gd2F0ZXIgcG9seWdvbihzKSwgJHtkb21haW5SaW5ncy5sZW5ndGh9IHJpbmdzLCBgICtcclxuICAgICAgYCR7blNlYW19IGludGVybmFsIHNlYW0gc2VnbWVudChzKSwgJHtuT3Blbn0gb3Blbi1ib3VuZGFyeSBzZWdtZW50KHMpYCk7XHJcbiAgfVxyXG4gIC8vIGNvbnRpbnVhdGlvbiBlbnRyaWVzIGNhbiBzaXQgb3V0c2lkZSB0aGUgcG9seWdvbiAocml2ZXIgbmV0d29yayBlbmRzIG9uXHJcbiAgLy8gdW5uZXR3b3JrZWQgZGVsdGEvZmxhdHMpIOKAlCBzdGFydGluZyBwYXJ0aWNsZXMgb3V0c2lkZSB3b3VsZCBiZWFjaCB0aGVtIG9uXHJcbiAgLy8gdGhlIHdyb25nIHNpZGUgb2YgdGhlIHNob3JlbGluZSBpbnN0YW50bHksIHNvIHNuYXAganVzdCBpbnNpZGUgaW5zdGVhZFxyXG4gIGxldCBlbnRyeVNuYXBNID0gMDtcclxuICBpZiAoIXBvaW50SW5Eb21haW4oZG9tYWluLCBsYXQsIGxvbikpIHtcclxuICAgIGNvbnN0IG5lYXIgPSBuZWFyZXN0T25SaW5ncyh3Yi5yaW5ncywgbGF0LCBsb24pO1xyXG4gICAgaWYgKCFuZWFyKSB0aHJvdyBuZXcgRXJyb3IoXCJlbnRyeSBwb2ludCBvdXRzaWRlIHdhdGVyYm9keSBhbmQgbm8gc2hvcmVsaW5lIGZvdW5kXCIpO1xyXG4gICAgY29uc3Qgc3RlcE0gPSA0MDtcclxuICAgIGNvbnN0IG1MYXQgPSAxMTEzMjAsIG1Mb24gPSAxMTEzMjAgKiBNYXRoLmNvcygobmVhci5sYXQgKiBNYXRoLlBJKSAvIDE4MCk7XHJcbiAgICAvLyBjb250aW51ZSBwYXN0IHRoZSBib3VuZGFyeSBhbG9uZyB0aGUgYXBwcm9hY2ggYmVhcmluZywgdGhlbiBmYWxsIGJhY2tcclxuICAgIC8vIHRvIGNvbXBhc3MgbnVkZ2VzOyB0YWtlIHRoZSBmaXJzdCBjYW5kaWRhdGUgdGhhdCBsYW5kcyBpbiB3YXRlclxyXG4gICAgY29uc3QgYkxhdCA9IG5lYXIubGF0IC0gbGF0LCBiTG9uID0gbmVhci5sb24gLSBsb247XHJcbiAgICBjb25zdCBiTiA9IE1hdGguaHlwb3QoYkxhdCAqIG1MYXQsIGJMb24gKiBtTG9uKSB8fCAxO1xyXG4gICAgY29uc3QgY2FuZHMgPSBbXHJcbiAgICAgIHsgbGF0OiBuZWFyLmxhdCArIChiTGF0ICogbUxhdCAvIGJOKSAqIChzdGVwTSAvIG1MYXQpLCBsb246IG5lYXIubG9uICsgKGJMb24gKiBtTG9uIC8gYk4pICogKHN0ZXBNIC8gbUxvbikgfSxcclxuICAgICAgeyBsYXQ6IG5lYXIubGF0ICsgc3RlcE0gLyBtTGF0LCBsb246IG5lYXIubG9uIH0sIHsgbGF0OiBuZWFyLmxhdCAtIHN0ZXBNIC8gbUxhdCwgbG9uOiBuZWFyLmxvbiB9LFxyXG4gICAgICB7IGxhdDogbmVhci5sYXQsIGxvbjogbmVhci5sb24gKyBzdGVwTSAvIG1Mb24gfSwgeyBsYXQ6IG5lYXIubGF0LCBsb246IG5lYXIubG9uIC0gc3RlcE0gLyBtTG9uIH0sXHJcbiAgICBdO1xyXG4gICAgY29uc3QgaW5XID0gY2FuZHMuZmluZCgoYykgPT4gcG9pbnRJbkRvbWFpbihkb21haW4sIGMubGF0LCBjLmxvbikpO1xyXG4gICAgaWYgKCFpblcpIHRocm93IG5ldyBFcnJvcihcImNvdWxkIG5vdCBmaW5kIG9wZW4gd2F0ZXIgbmVhciB0aGUgdGVybWludXNcIik7XHJcbiAgICBlbnRyeVNuYXBNID0gTWF0aC5yb3VuZChuZWFyLmRpc3RfbSArIHN0ZXBNKTtcclxuICAgIGxhdCA9IGluVy5sYXQ7IGxvbiA9IGluVy5sb247XHJcbiAgfVxyXG4gIGNvbnN0IHN0YXJ0VE1zID0gRGF0ZS5ub3coKSArIHN0YXJ0T2Zmc2V0SHIgKiAzNjAwMDAwO1xyXG4gIGNvbnN0IGNvYXN0YWwgPSBpc0NvYXN0YWxCb2R5KHdiKTtcclxuICBwcm9ncmVzcyhjb2FzdGFsICYmIG93LmNvYXN0YWxDdXJyZW50c1xyXG4gICAgPyBcIkZldGNoaW5nIHRoZSB3aW5kIGZvcmVjYXN0IChPcGVuLU1ldGVvKSBhbmQgdGlkYWwgY3VycmVudHMgKE5PQUEgQ08tT1BTKeKAplwiXHJcbiAgICA6IFwiRmV0Y2hpbmcgdGhlIHdpbmQgZm9yZWNhc3QgKE9wZW4tTWV0ZW8p4oCmXCIpO1xyXG4gIGNvbnN0IHdpbmRQID0gZmV0Y2hXaW5kU2VyaWVzKGxhdCwgbG9uLCBzdGFydE9mZnNldEhyICsgb3cuZHVyYXRpb25Icik7XHJcbiAgLy8gY29hc3RhbDogYmxlbmRlZCB0aWRhbC1jdXJyZW50IGZpZWxkIGZyb20gdGhlIG5lYXJlc3QgcHJlZGljdGlvbiBzdGF0aW9uc1xyXG4gIGxldCBzdGF0aW9uc1AgPSBQcm9taXNlLnJlc29sdmUoW10pO1xyXG4gIGlmIChjb2FzdGFsICYmIG93LmNvYXN0YWxDdXJyZW50cykge1xyXG4gICAgc3RhdGlvbnNQID0gZmV0Y2hDdXJyZW50U3RhdGlvbnMobGF0LCBsb24sIG93LCBvdy5kdXJhdGlvbkhyLCBzdGFydFRNcywgbG9nKVxyXG4gICAgICAuY2F0Y2goKGUpID0+IHsgaWYgKGxvZykgbG9nKGAgIGN1cnJlbnQgc3RhdGlvbnMgRkFJTEVEOiAke2V9YCk7IHJldHVybiBbXTsgfSk7XHJcbiAgfVxyXG4gIGNvbnN0IGZldGNoU2V0cyA9IGFzeW5jIChwcm92aWRlcnMpID0+IFByb21pc2UuYWxsKFxyXG4gICAgKHByb3ZpZGVycyB8fCBbXSkubWFwKGFzeW5jIChwKSA9PiAoe1xyXG4gICAgICBuYW1lOiBwLm5hbWUsIGJ1ZmZlcl9tOiBwLmJ1ZmZlcl9tID8/IDQwMCwgZmVhdHM6IGF3YWl0IHAuZmV0Y2goKSxcclxuICAgIH0pKSxcclxuICApO1xyXG4gIGNvbnN0IFt3aW5kLCBjdXJyZW50U3RhdGlvbnMsIHNpdGVTZXRzLCByZWNlcHRvclNldHNdID0gYXdhaXQgUHJvbWlzZS5hbGwoXHJcbiAgICBbd2luZFAsIHN0YXRpb25zUCwgZmV0Y2hTZXRzKGNmZy5zaXRlUHJvdmlkZXJzKSwgZmV0Y2hTZXRzKGNmZy5yZWNlcHRvclByb3ZpZGVycyldLFxyXG4gICk7XHJcbiAgcmV0dXJuIHtcclxuICAgIGxhdCwgbG9uLCB3YXRlcmJvZHk6IHdiLCBjb2FzdGFsLCBlbnRyeVNuYXBNLFxyXG4gICAgLy8gdjEuMTEgZG9tYWluLiBgd2F0ZXJib2R5YCBzdGF5cyB0aGUgY2xpY2sncyBvd24gcG9seWdvbiBzbyBleGlzdGluZ1xyXG4gICAgLy8gY2FsbGVycyAodGVybWluYWxfd2F0ZXJib2R5LCBydW5SZWNvcmQsIHRoZSB3aWRnZXQpIGFyZSB1bmFmZmVjdGVkLlxyXG4gICAgZG9tYWluLCBkb21haW5SaW5ncywgZG9tYWluUmluZ093bmVyLCBkb21haW5TZWFtcywgZG9tYWluT3BlbixcclxuICAgIHdpbmRTZXJpZXM6IHdpbmQuc2VyaWVzLCB3aW5kU291cmNlOiB3aW5kLnNvdXJjZSxcclxuICAgIGN1cnJlbnRTdGF0aW9ucyxcclxuICAgIHNpdGVTZXRzLCByZWNlcHRvclNldHMsXHJcbiAgICBzdGFydE9mZnNldEhyLFxyXG4gICAgc3RhcnRUTXMsXHJcbiAgICBuaGRfbWlycm9yX25vdGU6IG5oZE1pcnJvck5vdGUobmhkSGl0czApLFxyXG4gICAgZmV0Y2hlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXHJcbiAgfTtcclxufVxyXG5cclxuLyoqIFJlLWFpbSBjYWNoZWQgb3Blbi13YXRlciBkYXRhIGF0IGEgbmV3IHN0YXJ0IG9mZnNldCAoc2FmZXR5LWZhY3RvclxyXG4gKiAgcmUtcnVucyBtb3ZlIHRoZSByaXZlciBFVEEgaW50byB0aGUgaW1wb3VuZG1lbnQg4oCUIHdpbmQgKyBwb2x5Z29uIGFyZVxyXG4gKiAgcmV1c2FibGUsIG9ubHkgdGhlIGNsb2NrIHNoaWZ0cykuICovXHJcbmV4cG9ydCBmdW5jdGlvbiByZWJhc2VPcGVuV2F0ZXJEYXRhKGRhdGEsIHN0YXJ0T2Zmc2V0SHIpIHtcclxuICByZXR1cm4geyAuLi5kYXRhLCBzdGFydE9mZnNldEhyLCBzdGFydFRNczogRGF0ZS5ub3coKSArIHN0YXJ0T2Zmc2V0SHIgKiAzNjAwMDAwIH07XHJcbn1cclxuXHJcbmNvbnN0IENPTVBBU1MgPSBbXCJOXCIsIFwiTk5FXCIsIFwiTkVcIiwgXCJFTkVcIiwgXCJFXCIsIFwiRVNFXCIsIFwiU0VcIiwgXCJTU0VcIiwgXCJTXCIsIFwiU1NXXCIsIFwiU1dcIiwgXCJXU1dcIiwgXCJXXCIsIFwiV05XXCIsIFwiTldcIiwgXCJOTldcIl07XHJcbmNvbnN0IGNvbXBhc3MgPSAoZGVnKSA9PiBDT01QQVNTW01hdGgucm91bmQoKCgoZGVnICUgMzYwKSArIDM2MCkgJSAzNjApIC8gMjIuNSkgJSAxNl07XHJcblxyXG4vKiogY29tcHV0ZU9wZW5XYXRlciDigJQgcHVyZSBnaXZlbiBkYXRhICsgY29uZmlnIChzZWVkZWQgUk5HIGluIHJ1blJlY29yZCkuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlT3BlbldhdGVyKGRhdGEsIGNvbmZpZyA9IHt9KSB7XHJcbiAgY29uc3Qgb3cgPSB7IC4uLkRFRkFVTFRfT1BFTldBVEVSLCAuLi4oY29uZmlnLm9wZW5XYXRlciB8fCB7fSkgfTtcclxuICAvLyBjb2FzdGFsIHdhdGVyIGlzIG1vcmUgZW5lcmdldGljIOKAlCBidW1wIHRoZSBkaWZmdXNpb24gZGVmYXVsdCB1bmxlc3MgdGhlXHJcbiAgLy8gY29uZmlnIGV4cGxpY2l0bHkgc2V0IG9uZVxyXG4gIGlmIChkYXRhLmNvYXN0YWwgJiYgKGNvbmZpZy5vcGVuV2F0ZXI/LmRpZmZ1c2lvbk0ycyA9PT0gdW5kZWZpbmVkKSkge1xyXG4gICAgb3cuZGlmZnVzaW9uTTJzID0gb3cuY29hc3RhbERpZmZ1c2lvbk0ycztcclxuICB9XHJcbiAgY29uc3QgbG9nID0gKG0pID0+ICh7IC4uLkRFRkFVTFRfQ09ORklHLCAuLi5jb25maWcgfSkudmVyYm9zZSAmJiBjb25zb2xlLmxvZyhtKTtcclxuICBjb25zdCB0MCA9IERhdGUubm93KCk7XHJcbiAgY29uc3QgcHJvaiA9IG93UHJvamVjdGlvbihkYXRhLmxhdCwgZGF0YS5sb24pO1xyXG4gIC8vIHYxLjExOiBzaW11bGF0ZSBhZ2FpbnN0IHRoZSB3aG9sZSBkb21haW4sIG1pbnVzIGludGVybmFsIHNlYW1zLiBQcmUtMS4xMVxyXG4gIC8vIGRhdGEgKG9yIGEgc3ludGhldGljIHRlc3QgZml4dHVyZSkgY2FycmllcyBubyBkb21haW4g4oCUIGZhbGwgYmFjayB0byB0aGVcclxuICAvLyBzaW5nbGUgcG9seWdvbiBzbyBvbGQgY2FsbGVycyBhbmQgZml4dHVyZXMga2VlcCB3b3JraW5nLlxyXG4gIGNvbnN0IHNpbVJpbmdzID0gZGF0YS5kb21haW5SaW5ncyB8fCBkYXRhLndhdGVyYm9keS5yaW5ncztcclxuICBjb25zdCBzZWFtcyA9IGRhdGEuZG9tYWluU2VhbXMgfHwgbnVsbDtcclxuICBjb25zdCByaW5nc1hZID0gc2ltUmluZ3MubWFwKChyKSA9PiByLm1hcCgoW2xvLCBsYV0pID0+IHByb2oudG9YWShsYSwgbG8pKSk7XHJcbiAgY29uc3QgaW5kZXggPSBvd1Nob3JlbGluZUluZGV4KHJpbmdzWFksIHsgc2VhbXMsIG9wZW46IGRhdGEuZG9tYWluT3BlbiB8fCBudWxsIH0pO1xyXG5cclxuICAvLyBjb2FzdGFsIHRpZGFsLWN1cnJlbnQgZmllbGQ6IGludmVyc2UtZGlzdGFuY2Utc3F1YXJlZCBibGVuZCBvZiB0aGVcclxuICAvLyBzdGF0aW9uIHZlY3RvcnMgKDEwMCBtIGZsb29yIGtlZXBzIGEgY2xpY2sgb24gdG9wIG9mIGEgc3RhdGlvbiBmaW5pdGUpXHJcbiAgbGV0IGN1cnJlbnRBdCA9IG51bGw7XHJcbiAgaWYgKGRhdGEuY3VycmVudFN0YXRpb25zICYmIGRhdGEuY3VycmVudFN0YXRpb25zLmxlbmd0aCkge1xyXG4gICAgY29uc3Qgc3RzID0gZGF0YS5jdXJyZW50U3RhdGlvbnMubWFwKChzKSA9PiB7XHJcbiAgICAgIGNvbnN0IFtzeCwgc3ldID0gcHJvai50b1hZKHMubGF0LCBzLmxvbik7XHJcbiAgICAgIHJldHVybiB7IHN4LCBzeSwgc2VyaWVzOiBzLnNlcmllcyB9O1xyXG4gICAgfSk7XHJcbiAgICBjdXJyZW50QXQgPSAoeCwgeSwgdE1zKSA9PiB7XHJcbiAgICAgIGxldCB3dSA9IDAsIHd2ID0gMCwgd3N1bSA9IDA7XHJcbiAgICAgIGZvciAoY29uc3QgcyBvZiBzdHMpIHtcclxuICAgICAgICBjb25zdCBkeCA9IHggLSBzLnN4LCBkeSA9IHkgLSBzLnN5O1xyXG4gICAgICAgIGNvbnN0IHcgPSAxIC8gTWF0aC5tYXgoZHggKiBkeCArIGR5ICogZHksIDFlNCk7XHJcbiAgICAgICAgY29uc3QgW3UsIHZdID0gb3dXaW5kQXQocy5zZXJpZXMsIHRNcyk7XHJcbiAgICAgICAgd3UgKz0gdyAqIHU7IHd2ICs9IHcgKiB2OyB3c3VtICs9IHc7XHJcbiAgICAgIH1cclxuICAgICAgcmV0dXJuIFt3dSAvIHdzdW0sIHd2IC8gd3N1bV07XHJcbiAgICB9O1xyXG4gIH1cclxuXHJcbiAgY29uc3Qgc2ltQXJncyA9IHtcclxuICAgIHgwOiAwLCB5MDogMCwgdE1zMDogZGF0YS5zdGFydFRNcywgd2luZFNlcmllczogZGF0YS53aW5kU2VyaWVzLCBpbmRleCwgb3csIGN1cnJlbnRBdCxcclxuICB9O1xyXG4gIGNvbnN0IGJlc3QgPSBvd1NpbXVsYXRlKHsgLi4uc2ltQXJncywgdW5jZXJ0YWludHk6IGZhbHNlLCBzZWVkOiBvdy5zZWVkIH0pO1xyXG4gIGNvbnN0IHJlZ3JldCA9IG93U2ltdWxhdGUoeyAuLi5zaW1BcmdzLCB1bmNlcnRhaW50eTogdHJ1ZSwgc2VlZDogb3cuc2VlZCArIDEgfSk7XHJcblxyXG4gIGNvbnN0IHRvTGF0TG9uUmluZyA9IChodWxsWFkpID0+XHJcbiAgICBodWxsWFkubGVuZ3RoID49IDMgPyBbLi4uaHVsbFhZLCBodWxsWFlbMF1dLm1hcCgoW3gsIHldKSA9PiB7XHJcbiAgICAgIGNvbnN0IFtsYSwgbG9dID0gcHJvai50b0xhdExvbih4LCB5KTtcclxuICAgICAgcmV0dXJuIFtNYXRoLnJvdW5kKGxvICogMWU2KSAvIDFlNiwgTWF0aC5yb3VuZChsYSAqIDFlNikgLyAxZTZdO1xyXG4gICAgfSkgOiBudWxsO1xyXG5cclxuICBjb25zdCBob3VybHkgPSBiZXN0LmhvdXJseS5maWx0ZXIoKGgpID0+IGguaHIgPiAwKS5tYXAoKGgpID0+IHtcclxuICAgIGNvbnN0IFtjbGEsIGNsb10gPSBwcm9qLnRvTGF0TG9uKC4uLmguY2VudHJvaWRYWSk7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICBob3VyOiBoLmhyLFxyXG4gICAgICBhYnNfaHI6IE1hdGgucm91bmQoKGRhdGEuc3RhcnRPZmZzZXRIciArIGguaHIpICogMTAwKSAvIDEwMCxcclxuICAgICAgY2VudHJvaWQ6IHsgbGF0OiBNYXRoLnJvdW5kKGNsYSAqIDFlNikgLyAxZTYsIGxvbjogTWF0aC5yb3VuZChjbG8gKiAxZTYpIC8gMWU2IH0sXHJcbiAgICAgIGh1bGw6IHRvTGF0TG9uUmluZyhjb252ZXhIdWxsKGgucG9zaXRpb25zKSksXHJcbiAgICAgIGJlYWNoZWRfY291bnQ6IGguYmVhY2hlZENvdW50LFxyXG4gICAgICBleGl0ZWRfY291bnQ6IGguZXhpdGVkQ291bnQgfHwgMCxcclxuICAgIH07XHJcbiAgfSk7XHJcbiAgY29uc3QgdW5jZXJ0YWludHlIb3VybHkgPSByZWdyZXQuaG91cmx5LmZpbHRlcigoaCkgPT4gaC5ociA+IDApLm1hcCgoaCkgPT4gKHtcclxuICAgIGhvdXI6IGguaHIsIGh1bGw6IHRvTGF0TG9uUmluZyhjb252ZXhIdWxsKGgucG9zaXRpb25zKSksXHJcbiAgfSkpO1xyXG5cclxuICAvLyBzaG9yZWxpbmUgaW1wYWN0czogY2x1c3RlciBiZWFjaGVkIHBhcnRpY2xlcyBpbnRvIGNvbnRpZ3VvdXMgc2hvcmUgYXJjc1xyXG4gIGNvbnN0IHsgc2VnTWV0YSB9ID0gaW5kZXg7XHJcbiAgY29uc3QgYnlSaW5nID0gbmV3IE1hcCgpO1xyXG4gIGZvciAoY29uc3QgcCBvZiBiZXN0LnBhcnRpY2xlcykge1xyXG4gICAgaWYgKHAuYmVhY2hTZWcgPT09IG51bGwpIGNvbnRpbnVlO1xyXG4gICAgY29uc3QgbSA9IHNlZ01ldGFbcC5iZWFjaFNlZ107XHJcbiAgICBsZXQgYXJyID0gYnlSaW5nLmdldChtLnJpbmcpO1xyXG4gICAgaWYgKCFhcnIpIHsgYXJyID0gW107IGJ5UmluZy5zZXQobS5yaW5nLCBhcnIpOyB9XHJcbiAgICBhcnIucHVzaCh7IG9yZDogbS5vcmQsIGhyOiAocC5iZWFjaFRNcyAtIGRhdGEuc3RhcnRUTXMpIC8gMzYwMDAwMCB9KTtcclxuICB9XHJcbiAgY29uc3QgaW1wYWN0cyA9IFtdO1xyXG4gIGZvciAoY29uc3QgW3JpbmdJZHgsIGhpdHNdIG9mIGJ5UmluZykge1xyXG4gICAgaGl0cy5zb3J0KChhLCBiKSA9PiBhLm9yZCAtIGIub3JkKTtcclxuICAgIGNvbnN0IHJpbmcgPSBzaW1SaW5nc1tyaW5nSWR4XTsgLy8gdjEuMTE6IGluZGljZXMgYXJlIGludG8gdGhlIHdob2xlIGRvbWFpblxyXG4gICAgbGV0IGNsID0gbnVsbDtcclxuICAgIGNvbnN0IGZsdXNoID0gKCkgPT4geyBpZiAoY2wpIHsgaW1wYWN0cy5wdXNoKGNsKTsgY2wgPSBudWxsOyB9IH07XHJcbiAgICBmb3IgKGNvbnN0IGggb2YgaGl0cykge1xyXG4gICAgICBpZiAoY2wgJiYgaC5vcmQgLSBjbC5tYXhPcmQgPD0gb3cuc2hvcmVHYXBTZWdzKSB7XHJcbiAgICAgICAgY2wubWF4T3JkID0gTWF0aC5tYXgoY2wubWF4T3JkLCBoLm9yZCk7XHJcbiAgICAgICAgY2wuaHJzLnB1c2goaC5ocik7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgZmx1c2goKTtcclxuICAgICAgICBjbCA9IHsgcmluZzogcmluZ0lkeCwgbWluT3JkOiBoLm9yZCwgbWF4T3JkOiBoLm9yZCwgaHJzOiBbaC5ocl0gfTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgZmx1c2goKTtcclxuICAgIC8vIE5PVEU6IGEgY2x1c3RlciB3cmFwcGluZyBhIHJpbmcncyBpbmRleCBvcmlnaW4gc3BsaXRzIGluIHR3byDigJQgY29zbWV0aWNcclxuICAgIGZvciAoY29uc3QgYyBvZiBpbXBhY3RzLmZpbHRlcigoYykgPT4gYy5yaW5nID09PSByaW5nSWR4ICYmICFjLmxpbmUpKSB7XHJcbiAgICAgIGNvbnN0IHB0cyA9IFtdO1xyXG4gICAgICBmb3IgKGxldCBpID0gYy5taW5PcmQ7IGkgPD0gTWF0aC5taW4oYy5tYXhPcmQgKyAxLCByaW5nLmxlbmd0aCAtIDEpOyBpKyspIHB0cy5wdXNoKHJpbmdbaV0pO1xyXG4gICAgICBpZiAocHRzLmxlbmd0aCA8IDIpIHB0cy5wdXNoKHJpbmdbTWF0aC5taW4oYy5tYXhPcmQsIHJpbmcubGVuZ3RoIC0gMSldKTtcclxuICAgICAgbGV0IGxlbk0gPSAwO1xyXG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHB0cy5sZW5ndGg7IGkrKykgbGVuTSArPSBoYXZlcnNpbmVNKHB0c1tpIC0gMV1bMV0sIHB0c1tpIC0gMV1bMF0sIHB0c1tpXVsxXSwgcHRzW2ldWzBdKTtcclxuICAgICAgYy5ocnMuc29ydCgoYSwgYikgPT4gYSAtIGIpO1xyXG4gICAgICBjb25zdCBtaWQgPSBwdHNbKHB0cy5sZW5ndGggLyAyKSB8IDBdO1xyXG4gICAgICBjLmxpbmUgPSBwdHMubWFwKChbbG8sIGxhXSkgPT4gW01hdGgucm91bmQobG8gKiAxZTYpIC8gMWU2LCBNYXRoLnJvdW5kKGxhICogMWU2KSAvIDFlNl0pO1xyXG4gICAgICBjLm91dCA9IHtcclxuICAgICAgICBjb3VudDogYy5ocnMubGVuZ3RoLFxyXG4gICAgICAgIHNoYXJlX3BjdDogTWF0aC5yb3VuZCgoMTAwMCAqIGMuaHJzLmxlbmd0aCkgLyBvdy5uUGFydGljbGVzKSAvIDEwLFxyXG4gICAgICAgIGZpcnN0X2hyOiBNYXRoLnJvdW5kKGMuaHJzWzBdICogMTApIC8gMTAsXHJcbiAgICAgICAgZmlyc3RfYWJzX2hyOiBNYXRoLnJvdW5kKChkYXRhLnN0YXJ0T2Zmc2V0SHIgKyBjLmhyc1swXSkgKiAxMCkgLyAxMCxcclxuICAgICAgICBtZWRpYW5faHI6IE1hdGgucm91bmQoYy5ocnNbKGMuaHJzLmxlbmd0aCAvIDIpIHwgMF0gKiAxMCkgLyAxMCxcclxuICAgICAgICBsZW5ndGhfbTogTWF0aC5yb3VuZChsZW5NKSxcclxuICAgICAgICBjZW50ZXI6IHsgbGF0OiBtaWRbMV0sIGxvbjogbWlkWzBdIH0sXHJcbiAgICAgICAgbGluZTogYy5saW5lLFxyXG4gICAgICAgIGJvb206IGVzdGltYXRlU2hvcmVsaW5lQm9vbShsZW5NKSxcclxuICAgICAgfTtcclxuICAgIH1cclxuICB9XHJcbiAgY29uc3Qgc2hvcmVJbXBhY3RzID0gaW1wYWN0cy5tYXAoKGMpID0+IGMub3V0KVxyXG4gICAgLnNvcnQoKGEsIGIpID0+IGIuY291bnQgLSBhLmNvdW50KVxyXG4gICAgLnNsaWNlKDAsIG93Lm1heFNob3JlSW1wYWN0cylcclxuICAgIC5zb3J0KChhLCBiKSA9PiBhLmZpcnN0X2hyIC0gYi5maXJzdF9ocik7XHJcblxyXG4gIC8vIHNpdGUgRVRBczogZmlyc3QgaG91ciBhbnkgYmVzdC1ndWVzcyBwYXJ0aWNsZSBjb21lcyB3aXRoaW4gdGhlIGJ1ZmZlclxyXG4gIGNvbnN0IHNpdGVzID0gW107XHJcbiAgZm9yIChjb25zdCBzZXQgb2YgZGF0YS5zaXRlU2V0cyB8fCBbXSkge1xyXG4gICAgY29uc3QgYnVmID0gc2V0LmJ1ZmZlcl9tID8/IDQwMDtcclxuICAgIGZvciAoY29uc3QgZiBvZiBzZXQuZmVhdHMgfHwgW10pIHtcclxuICAgICAgaWYgKGYubGF0ID09PSB1bmRlZmluZWQgfHwgZi5sb24gPT09IHVuZGVmaW5lZCkgY29udGludWU7XHJcbiAgICAgIGNvbnN0IFtmeCwgZnldID0gcHJvai50b1hZKGYubGF0LCBmLmxvbik7XHJcbiAgICAgIGxldCBldGEgPSBudWxsLCBvZmZzZXQgPSBudWxsO1xyXG4gICAgICBmb3IgKGNvbnN0IGggb2YgYmVzdC5ob3VybHkpIHtcclxuICAgICAgICBpZiAoaC5ociA9PT0gMCkgY29udGludWU7XHJcbiAgICAgICAgbGV0IGRtaW4gPSBJbmZpbml0eTtcclxuICAgICAgICBmb3IgKGNvbnN0IFt4LCB5XSBvZiBoLnBvc2l0aW9ucykge1xyXG4gICAgICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3QoeCAtIGZ4LCB5IC0gZnkpO1xyXG4gICAgICAgICAgaWYgKGQgPCBkbWluKSBkbWluID0gZDtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKGRtaW4gPD0gYnVmKSB7IGV0YSA9IGguaHI7IG9mZnNldCA9IE1hdGgucm91bmQoZG1pbik7IGJyZWFrOyB9XHJcbiAgICAgIH1cclxuICAgICAgaWYgKGV0YSAhPT0gbnVsbCkge1xyXG4gICAgICAgIGNvbnN0IHsgbGF0OiBfYSwgbG9uOiBfYiwgLi4ucmVzdCB9ID0gZjtcclxuICAgICAgICBzaXRlcy5wdXNoKHtcclxuICAgICAgICAgIC4uLnJlc3QsXHJcbiAgICAgICAgICBldGFfaHI6IE1hdGgucm91bmQoKGRhdGEuc3RhcnRPZmZzZXRIciArIGV0YSkgKiAxMDApIC8gMTAwLFxyXG4gICAgICAgICAgb2Zmc2V0X206IG9mZnNldCxcclxuICAgICAgICAgIG9wZW5fd2F0ZXI6IHRydWUsXHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbiAgc2l0ZXMuc29ydCgoYSwgYikgPT4gYS5ldGFfaHIgLSBiLmV0YV9ocik7XHJcblxyXG4gIC8vIGRvd253aW5kIGhlYWRsaW5lIGZyb20gdGhlIGZpcnN0LTEyaCBtZWFuIHdpbmQgKyBlYXJsaWVzdCBhcnJpdmFsc1xyXG4gIGNvbnN0IHdhcm5pbmdzID0gW107XHJcbiAgbGV0IGhlYWRsaW5lID0gbnVsbDtcclxuICB7XHJcbiAgICBsZXQgc3UgPSAwLCBzdiA9IDAsIG4gPSAwO1xyXG4gICAgZm9yIChsZXQgaHIgPSAwOyBociA8IDEyOyBocisrKSB7XHJcbiAgICAgIGNvbnN0IFt1LCB2XSA9IG93V2luZEF0KGRhdGEud2luZFNlcmllcywgZGF0YS5zdGFydFRNcyArIGhyICogMzYwMDAwMCk7XHJcbiAgICAgIHN1ICs9IHU7IHN2ICs9IHY7IG4rKztcclxuICAgIH1cclxuICAgIGNvbnN0IHNwZCA9IE1hdGguaHlwb3Qoc3UgLyBuLCBzdiAvIG4pO1xyXG4gICAgY29uc3QgdG93YXJkRGVnID0gKE1hdGguYXRhbjIoc3UgLyBuLCBzdiAvIG4pICogMTgwKSAvIE1hdGguUEk7XHJcbiAgICBjb25zdCBiZXN0Rmlyc3QgPSBzaG9yZUltcGFjdHMubGVuZ3RoID8gc2hvcmVJbXBhY3RzWzBdIDogbnVsbDtcclxuICAgIGNvbnN0IHJlZ3JldFRpbWVzID0gcmVncmV0LnBhcnRpY2xlcy5maWx0ZXIoKHApID0+IHAuYmVhY2hUTXMgIT09IG51bGwpXHJcbiAgICAgIC5tYXAoKHApID0+IChwLmJlYWNoVE1zIC0gZGF0YS5zdGFydFRNcykgLyAzNjAwMDAwKS5zb3J0KChhLCBiKSA9PiBhIC0gYik7XHJcbiAgICBjb25zdCBlYXJseSA9IHJlZ3JldFRpbWVzLmxlbmd0aCA/IE1hdGgucm91bmQocmVncmV0VGltZXNbMF0gKiAxMCkgLyAxMCA6IG51bGw7XHJcbiAgICBjb25zdCBjdXJOb3RlID0gY3VycmVudEF0XHJcbiAgICAgID8gYCArIHRpZGFsIGN1cnJlbnRzICgke2RhdGEuY3VycmVudFN0YXRpb25zLmxlbmd0aH0gc3RhdGlvbiR7ZGF0YS5jdXJyZW50U3RhdGlvbnMubGVuZ3RoID4gMSA/IFwic1wiIDogXCJcIn0pYFxyXG4gICAgICA6IFwiXCI7XHJcbiAgICBoZWFkbGluZSA9XHJcbiAgICAgIGBXaW5kICR7c3BkLnRvRml4ZWQoMSl9IG0vcyDihpIgZHJpZnRpbmcgJHtjb21wYXNzKHRvd2FyZERlZyl9JHtjdXJOb3RlfWAgK1xyXG4gICAgICAoYmVzdEZpcnN0XHJcbiAgICAgICAgPyBgOyBmaXJzdCBzaG9yZWxpbmUgYXJyaXZhbCB+JHtlYXJseSAhPT0gbnVsbCAmJiBlYXJseSA8IGJlc3RGaXJzdC5maXJzdF9ociA/IGVhcmx5ICsgXCLigJNcIiA6IFwiXCJ9JHtiZXN0Rmlyc3QuZmlyc3RfaHJ9IGhgXHJcbiAgICAgICAgOiBgOyBubyBzaG9yZWxpbmUgYXJyaXZhbCB3aXRoaW4gJHtvdy5kdXJhdGlvbkhyfSBoIChiZXN0IGd1ZXNzKWApO1xyXG4gICAgaWYgKHNwZCA8IDEuNSAmJiAhY3VycmVudEF0KSB3YXJuaW5ncy5wdXNoKFxyXG4gICAgICBcIkxpZ2h0L3ZhcmlhYmxlIHdpbmQg4oCUIGRyaWZ0IGRpcmVjdGlvbiBpcyBMT1cgQ09ORklERU5DRTsgdHJlYXQgdGhlIHVuY2VydGFpbnR5IGVudmVsb3BlIGFzIHRoZSBwbGFubmluZyBmb290cHJpbnQuXCIpO1xyXG4gIH1cclxuICBpZiAoZGF0YS5jb2FzdGFsICYmICFjdXJyZW50QXQpIHtcclxuICAgIHdhcm5pbmdzLnVuc2hpZnQoXHJcbiAgICAgIGBObyBDTy1PUFMgY3VycmVudC1wcmVkaWN0aW9uIHN0YXRpb24gd2l0aGluIHJhbmdlIOKAlCBDT0FTVEFMIGRyaWZ0IGlzIHdpbmQtb25seSBoZXJlOyBgICtcclxuICAgICAgYHRpZGFsIHRyYW5zcG9ydCBpcyBOT1QgbW9kZWxlZCBhbmQgY2FuIGRvbWluYXRlLiBUcmVhdCB3aXRoIGNhdXRpb24uYCk7XHJcbiAgfVxyXG4gIGlmIChjdXJyZW50QXQpIHtcclxuICAgIHdhcm5pbmdzLnB1c2goXHJcbiAgICAgIGBUaWRhbCBjdXJyZW50cyBibGVuZGVkIGZyb20gJHtkYXRhLmN1cnJlbnRTdGF0aW9ucy5tYXAoKHMpID0+IHMuaWQpLmpvaW4oXCIsIFwiKX0gYCArXHJcbiAgICAgIGAobmVhcmVzdCAke2RhdGEuY3VycmVudFN0YXRpb25zWzBdLmRpc3Rfa219IGttKSDigJQgc3RhdGlvbi1heGlzIHByZWRpY3Rpb25zLCBub3QgYSBjaXJjdWxhdGlvbiBtb2RlbDsgYCArXHJcbiAgICAgIGBhY2N1cmFjeSBkZWdyYWRlcyBhd2F5IGZyb20gdGhlIHN0YXRpb25zLmApO1xyXG4gIH1cclxuICB3YXJuaW5ncy5wdXNoKFxyXG4gICAgXCJPcGVuLXdhdGVyIG1vZGVsOiBzdXJmYWNlIHRyYW5zcG9ydCBvbmx5IChHTk9NRS1jbGFzcyBwaHlzaWNzKSDigJQgbm8gd2VhdGhlcmluZzsgRVRBcyBkZXBlbmQgb24gdGhlIHdpbmQgZm9yZWNhc3RcIiArXHJcbiAgICAoY3VycmVudEF0ID8gXCIgYW5kIHByZWRpY3RlZCB0aWRhbCBjdXJyZW50cy5cIiA6IFwiOyBsYWtlLWNpcmN1bGF0aW9uIGN1cnJlbnRzIGFyZSBub3QgbW9kZWxlZC5cIikpO1xyXG4gIGlmIChkYXRhLm5oZF9taXJyb3Jfbm90ZSkgd2FybmluZ3MucHVzaChkYXRhLm5oZF9taXJyb3Jfbm90ZSk7XHJcbiAgY29uc3Qgd2JGdCA9IGRhdGEud2F0ZXJib2R5LmZ0eXBlO1xyXG4gIGlmICh3YkZ0ID09PSA0NjAgfHwgd2JGdCA9PT0gXCJTdHJlYW1SaXZlclwiKSB7XHJcbiAgICB3YXJuaW5ncy5wdXNoKFxyXG4gICAgICBcIlRoaXMgaGFyYm9yL2VzdHVhcnkgaXMgbWFwcGVkIGluIE5IRCBhcyBhIHJpdmVyLWFyZWEgcG9seWdvbiDigJQgd2luZCBkcmlmdCBpcyBtb2RlbGVkIFwiICtcclxuICAgICAgXCJ3aXRoaW4gaXQ7IHJpdmVyIHRocm91Z2gtZmxvdyBhbmQgZXhjaGFuZ2Ugd2l0aCBhZGphY2VudCBvcGVuIHdhdGVyIGFyZSBub3QgbW9kZWxlZC5cIik7XHJcbiAgfVxyXG4gIGlmIChkYXRhLmVudHJ5U25hcE0gPiAyNTApIHtcclxuICAgIHdhcm5pbmdzLnB1c2goXHJcbiAgICAgIGBPcGVuLXdhdGVyIGVudHJ5IHNuYXBwZWQgfiR7KGRhdGEuZW50cnlTbmFwTSAvIDEwMDApLnRvRml4ZWQoMSl9IGttIGZyb20gdGhlIHJpdmVyIHRlcm1pbnVzIGAgK1xyXG4gICAgICBgYWNyb3NzIHVubmV0d29ya2VkIGRlbHRhL2ZsYXRzIOKAlCBuZWFyc2hvcmUgYXJyaXZhbCB0aW1lcyBhcmUgYXBwcm94aW1hdGUuYCk7XHJcbiAgfVxyXG4gIC8vIHYxLjExOiBwbHVtZSByZWFjaGluZyB0aGUgZWRnZSBvZiB0aGUgbW9kZWxlZCB3b3JsZCAoVVMvQ2FuYWRhIGxpbmUpXHJcbiAgY29uc3QgZXhpdGVkUGFydHMgPSBiZXN0LnBhcnRpY2xlcy5maWx0ZXIoKHApID0+IHAuZXhpdFRNcyAhPT0gbnVsbCk7XHJcbiAgY29uc3QgZXhpdGVkUGN0ID0gTWF0aC5yb3VuZCgoMTAwMCAqIGV4aXRlZFBhcnRzLmxlbmd0aCkgLyBvdy5uUGFydGljbGVzKSAvIDEwO1xyXG4gIGNvbnN0IGZpcnN0RXhpdEhyID0gZXhpdGVkUGFydHMubGVuZ3RoXHJcbiAgICA/IE1hdGgucm91bmQoTWF0aC5taW4oLi4uZXhpdGVkUGFydHMubWFwKChwKSA9PiAocC5leGl0VE1zIC0gZGF0YS5zdGFydFRNcykgLyAzNjAwMDAwKSkgKiAxMCkgLyAxMFxyXG4gICAgOiBudWxsO1xyXG4gIGlmIChleGl0ZWRQYXJ0cy5sZW5ndGgpIHtcclxuICAgIHdhcm5pbmdzLnB1c2goXHJcbiAgICAgIGAke2V4aXRlZFBjdH0lIG9mIHRoZSBtb2RlbGVkIHBsdW1lIHJlYWNoZWQgdGhlIGVkZ2Ugb2YgdGhlIG1hcHBlZCBhcmVhIGAgK1xyXG4gICAgICBgKGFuIGludGVybmF0aW9uYWwgYm91bmRhcnkgb3IgdGhlIGxpbWl0IG9mIE5IRCBoeWRyb2dyYXBoeSkgYXQgYCArXHJcbiAgICAgIGAkeyhkYXRhLnN0YXJ0T2Zmc2V0SHIgKyBmaXJzdEV4aXRIcikudG9GaXhlZCgxKX0gaCBmcm9tIHRoZSBzcGlsbC4gVHJhbnNwb3J0IGJleW9uZCBgICtcclxuICAgICAgYHRoYXQgbGluZSBpcyBOT1QgbW9kZWxlZDogdGhvc2UgcGFydGljbGVzIGxlYXZlIHRoZSBzaW11bGF0aW9uIHJhdGhlciB0aGFuIGNvbWluZyBgICtcclxuICAgICAgYGFzaG9yZSwgc28gc2hvcmVsaW5lIGltcGFjdHMgYW5kIGJvb20gYmV5b25kIGl0IGFyZSBOT1QgZXN0aW1hdGVkLiBUaGlzIGVkZ2UgaXMgYW4gYCArXHJcbiAgICAgIGBpbmZvcm1hdGlvbiBsaW1pdCwgbm90IGEgYmFycmllciDigJQgZm9yIHRyYW5zYm91bmRhcnkgd2F0ZXIgbm90aWZ5IHRoZSBDYW5hZGlhbiBDb2FzdCBgICtcclxuICAgICAgYEd1YXJkIC8gRUNDQyAob3IgdGhlIHJlbGV2YW50IG5laWdoYm91cmluZyBhdXRob3JpdHkpIGFuZCBwbGFuIHBhc3QgaXQuYCk7XHJcbiAgfVxyXG5cclxuICBjb25zdCByZXN1bHQgPSB7XHJcbiAgICBtb2RlOiBcIm9wZW4td2F0ZXJcIixcclxuICAgIGNvYXN0YWw6ICEhZGF0YS5jb2FzdGFsLFxyXG4gICAgd2F0ZXJib2R5OiB7IG5hbWU6IGRhdGEud2F0ZXJib2R5Lm5hbWUsIGFyZWFfc3FrbTogZGF0YS53YXRlcmJvZHkuYXJlYV9zcWttLCBmdHlwZTogZGF0YS53YXRlcmJvZHkuZnR5cGUgfSxcclxuICAgIHNwaWxsX3BvaW50OiB7IGxhdDogZGF0YS5sYXQsIGxvbjogZGF0YS5sb24gfSxcclxuICAgIHN0YXJ0X29mZnNldF9ocjogZGF0YS5zdGFydE9mZnNldEhyLFxyXG4gICAgZHVyYXRpb25faHI6IG93LmR1cmF0aW9uSHIsXHJcbiAgICBoZWFkbGluZSxcclxuICAgIGhvdXJseSxcclxuICAgIHVuY2VydGFpbnR5X2hvdXJseTogdW5jZXJ0YWludHlIb3VybHksXHJcbiAgICBzaG9yZV9pbXBhY3RzOiBzaG9yZUltcGFjdHMsXHJcbiAgICBzaXRlcyxcclxuICAgIHdhcm5pbmdzLFxyXG4gICAgc3RhdHM6IHtcclxuICAgICAgbl9wYXJ0aWNsZXM6IG93Lm5QYXJ0aWNsZXMsXHJcbiAgICAgIGJlYWNoZWRfZmluYWw6IGJlc3QucGFydGljbGVzLmZpbHRlcigocCkgPT4gcC5iZWFjaGVkKS5sZW5ndGgsXHJcbiAgICAgIGV2ZXJfYmVhY2hlZDogYmVzdC5wYXJ0aWNsZXMuZmlsdGVyKChwKSA9PiBwLmJlYWNoVE1zICE9PSBudWxsKS5sZW5ndGgsXHJcbiAgICAgIGV4aXRlZF9jb3VudDogZXhpdGVkUGFydHMubGVuZ3RoLFxyXG4gICAgICBleGl0ZWRfcGN0OiBleGl0ZWRQY3QsXHJcbiAgICAgIGZpcnN0X2V4aXRfaHI6IGZpcnN0RXhpdEhyLFxyXG4gICAgICBkb21haW5fcG9seXM6IChkYXRhLmRvbWFpbiB8fCBbXSkubGVuZ3RoIHx8IDEsXHJcbiAgICAgIGNvbXB1dGVfbXM6IERhdGUubm93KCkgLSB0MCxcclxuICAgIH0sXHJcbiAgICBydW5SZWNvcmQ6IHtcclxuICAgICAgZW5naW5lX3ZlcnNpb246IEVOR0lORV9WRVJTSU9OLFxyXG4gICAgICBtb2RlOiBcIm9wZW4td2F0ZXJcIixcclxuICAgICAgZ2VuZXJhdGVkX2F0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXHJcbiAgICAgIGRhdGFfZmV0Y2hlZF9hdDogZGF0YS5mZXRjaGVkQXQsXHJcbiAgICAgIHNwaWxsX3BvaW50OiB7IGxhdDogZGF0YS5sYXQsIGxvbjogZGF0YS5sb24gfSxcclxuICAgICAgd2F0ZXJib2R5OiB7IG5hbWU6IGRhdGEud2F0ZXJib2R5Lm5hbWUsIGFyZWFfc3FrbTogZGF0YS53YXRlcmJvZHkuYXJlYV9zcWttLCBmdHlwZTogZGF0YS53YXRlcmJvZHkuZnR5cGUsIHJpbmdzOiBkYXRhLndhdGVyYm9keS5yaW5ncy5sZW5ndGggfSxcclxuICAgICAgd2luZF9zb3VyY2U6IGRhdGEud2luZFNvdXJjZSxcclxuICAgICAgd2luZF9wb2ludHM6IGRhdGEud2luZFNlcmllcy5sZW5ndGgsXHJcbiAgICAgIGNvYXN0YWw6ICEhZGF0YS5jb2FzdGFsLFxyXG4gICAgICBjdXJyZW50X3N0YXRpb25zOiAoZGF0YS5jdXJyZW50U3RhdGlvbnMgfHwgW10pLm1hcCgocykgPT4gKHsgaWQ6IHMuaWQsIG5hbWU6IHMubmFtZSwgZGlzdF9rbTogcy5kaXN0X2ttIH0pKSxcclxuICAgICAgc3RhcnRfb2Zmc2V0X2hyOiBkYXRhLnN0YXJ0T2Zmc2V0SHIsXHJcbiAgICAgIHNlZWQ6IG93LnNlZWQsXHJcbiAgICAgIHBhcmFtczoge1xyXG4gICAgICAgIG5fcGFydGljbGVzOiBvdy5uUGFydGljbGVzLCBkdXJhdGlvbl9ocjogb3cuZHVyYXRpb25IciwgdGltZXN0ZXBfczogb3cudGltZXN0ZXBTLFxyXG4gICAgICAgIHdpbmRhZ2U6IFtvdy53aW5kYWdlTWluLCBvdy53aW5kYWdlTWF4XSwgZGlmZnVzaW9uX20yczogb3cuZGlmZnVzaW9uTTJzLFxyXG4gICAgICAgIHJlZmxvYXRfaGFsZl9saWZlX2hyOiBvdy5yZWZsb2F0SGFsZkxpZmVIcixcclxuICAgICAgfSxcclxuICAgICAgc2hvcmVsaW5lX3NlZ21lbnRzOiBpbmRleC5zZWdzLmxlbmd0aCxcclxuICAgIH0sXHJcbiAgfTtcclxuICBsb2coYCAgT1BFTiBXQVRFUjogJHtkYXRhLndhdGVyYm9keS5uYW1lfSDigJQgJHtyZXN1bHQuc3RhdHMuZXZlcl9iZWFjaGVkfS8ke293Lm5QYXJ0aWNsZXN9IGJlYWNoZWQsIGAgK1xyXG4gICAgYCR7cmVzdWx0LnN0YXRzLmV4aXRlZF9jb3VudH0vJHtvdy5uUGFydGljbGVzfSBleGl0ZWQgdGhlIGRvbWFpbiwgYCArXHJcbiAgICBgJHtzaG9yZUltcGFjdHMubGVuZ3RofSBzaG9yZSBpbXBhY3RzLCAke3NpdGVzLmxlbmd0aH0gc2l0ZXMsICR7cmVzdWx0LnN0YXRzLmNvbXB1dGVfbXN9IG1zYCk7XHJcbiAgcmV0dXJuIHJlc3VsdDtcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJ1bk9wZW5XYXRlcihsYXQsIGxvbiwgY29uZmlnID0ge30sIHdhdGVyYm9keSA9IG51bGwpIHtcclxuICBjb25zdCBkYXRhID0gYXdhaXQgZmV0Y2hPcGVuV2F0ZXJEYXRhKGxhdCwgbG9uLCBjb25maWcsIHdhdGVyYm9keSk7XHJcbiAgcmV0dXJuIGNvbXB1dGVPcGVuV2F0ZXIoZGF0YSwgY29uZmlnKTtcclxufVxyXG5cclxuLyoqIFJpdmVyIHRyYWNlIGVuZGVkIGF0IGFuIGltcG91bmRtZW50IOKGkiBjb250aW51ZSBhcyBvcGVuIHdhdGVyIGZyb20gdGhlXHJcbiAqICBlbnRyeSBwb2ludCwgY2xvY2sgb2Zmc2V0IGJ5IHRoZSByaXZlciBFVEEuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBydW5PcGVuV2F0ZXJDb250aW51YXRpb24ocml2ZXJSZXN1bHQsIGNvbmZpZyA9IHt9KSB7XHJcbiAgY29uc3Qgc3AgPSByaXZlclJlc3VsdC5pbXBvdW5kX3N0b3BfcG9pbnQgfHwgcml2ZXJSZXN1bHQuY29hc3RhbF9zdG9wX3BvaW50O1xyXG4gIGlmICghc3ApIHJldHVybiBudWxsO1xyXG4gIGNvbnN0IGRhdGEgPSBhd2FpdCBmZXRjaE9wZW5XYXRlckRhdGEoc3AubGF0LCBzcC5sb24sIGNvbmZpZywgcml2ZXJSZXN1bHQudGVybWluYWxfd2F0ZXJib2R5IHx8IG51bGwsIHNwLmV0YV9ocik7XHJcbiAgY29uc3Qgb3dSZXMgPSBjb21wdXRlT3BlbldhdGVyKGRhdGEsIGNvbmZpZyk7XHJcbiAgb3dSZXMuY29udGludWF0aW9uX29mID0ge1xyXG4gICAgcml2ZXI6IHJpdmVyUmVzdWx0LnJpdmVyX25hbWUsXHJcbiAgICBlbnRlcmVkOiBzcC5uYW1lLFxyXG4gICAgcml2ZXJfZXRhX2hyOiBzcC5ldGFfaHIsXHJcbiAgfTtcclxuICBvd1Jlcy53YXJuaW5ncy51bnNoaWZ0KFxyXG4gICAgYENvbnRpbnVhdGlvbjogcml2ZXIgcGx1bWUgZW50ZXJzICR7c3AubmFtZX0gYXQgfiR7c3AuZXRhX2hyfSBoOyBvcGVuLXdhdGVyIGhvdXJzIGJlbG93IGFyZSBBQlNPTFVURSBmcm9tIHRoZSBzcGlsbCAoYWJzX2hyKS5gKTtcclxuICByZXR1cm4gb3dSZXM7XHJcbn1cclxuXHJcbi8qKiBPcGVuLXdhdGVyIHJlc3VsdCBhcyBHZW9KU09OIChodWxscywgY2VudHJvaWQgdHJhY2ssIHNob3JlIGltcGFjdHMpLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gdG9PcGVuV2F0ZXJHZW9Kc29uKG93KSB7XHJcbiAgY29uc3QgZmVhdHVyZXMgPSBbe1xyXG4gICAgdHlwZTogXCJGZWF0dXJlXCIsXHJcbiAgICBwcm9wZXJ0aWVzOiB7IGtpbmQ6IFwib3dfc3BpbGxfcG9pbnRcIiwgd2F0ZXJib2R5OiBvdy53YXRlcmJvZHkubmFtZSwgaGVhZGxpbmU6IG93LmhlYWRsaW5lIH0sXHJcbiAgICBnZW9tZXRyeTogeyB0eXBlOiBcIlBvaW50XCIsIGNvb3JkaW5hdGVzOiBbb3cuc3BpbGxfcG9pbnQubG9uLCBvdy5zcGlsbF9wb2ludC5sYXRdIH0sXHJcbiAgfV07XHJcbiAgZmVhdHVyZXMucHVzaCh7XHJcbiAgICB0eXBlOiBcIkZlYXR1cmVcIixcclxuICAgIHByb3BlcnRpZXM6IHsga2luZDogXCJvd19jZW50cm9pZF90cmFja1wiIH0sXHJcbiAgICBnZW9tZXRyeTogeyB0eXBlOiBcIkxpbmVTdHJpbmdcIiwgY29vcmRpbmF0ZXM6IG93LmhvdXJseS5tYXAoKGgpID0+IFtoLmNlbnRyb2lkLmxvbiwgaC5jZW50cm9pZC5sYXRdKSB9LFxyXG4gIH0pO1xyXG4gIGZvciAoY29uc3QgaCBvZiBvdy5ob3VybHkpIHtcclxuICAgIGlmIChoLmh1bGwpIGZlYXR1cmVzLnB1c2goe1xyXG4gICAgICB0eXBlOiBcIkZlYXR1cmVcIixcclxuICAgICAgcHJvcGVydGllczogeyBraW5kOiBcIm93X2h1bGxcIiwgaG91cjogaC5ob3VyLCBhYnNfaHI6IGguYWJzX2hyLCBiZWFjaGVkX2NvdW50OiBoLmJlYWNoZWRfY291bnQgfSxcclxuICAgICAgZ2VvbWV0cnk6IHsgdHlwZTogXCJQb2x5Z29uXCIsIGNvb3JkaW5hdGVzOiBbaC5odWxsXSB9LFxyXG4gICAgfSk7XHJcbiAgfVxyXG4gIGZvciAoY29uc3QgaCBvZiBvdy51bmNlcnRhaW50eV9ob3VybHkpIHtcclxuICAgIGlmIChoLmh1bGwpIGZlYXR1cmVzLnB1c2goe1xyXG4gICAgICB0eXBlOiBcIkZlYXR1cmVcIixcclxuICAgICAgcHJvcGVydGllczogeyBraW5kOiBcIm93X3VuY2VydGFpbnR5X2h1bGxcIiwgaG91cjogaC5ob3VyIH0sXHJcbiAgICAgIGdlb21ldHJ5OiB7IHR5cGU6IFwiUG9seWdvblwiLCBjb29yZGluYXRlczogW2guaHVsbF0gfSxcclxuICAgIH0pO1xyXG4gIH1cclxuICBmb3IgKGNvbnN0IHMgb2Ygb3cuc2hvcmVfaW1wYWN0cykge1xyXG4gICAgZmVhdHVyZXMucHVzaCh7XHJcbiAgICAgIHR5cGU6IFwiRmVhdHVyZVwiLFxyXG4gICAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAga2luZDogXCJvd19zaG9yZV9pbXBhY3RcIiwgZmlyc3RfaHI6IHMuZmlyc3RfaHIsIG1lZGlhbl9ocjogcy5tZWRpYW5faHIsXHJcbiAgICAgICAgc2hhcmVfcGN0OiBzLnNoYXJlX3BjdCwgbGVuZ3RoX206IHMubGVuZ3RoX20sIGJvb21fZnQ6IHMuYm9vbSA/IHMuYm9vbS5ib29tX2Z0IDogbnVsbCxcclxuICAgICAgfSxcclxuICAgICAgZ2VvbWV0cnk6IHsgdHlwZTogXCJMaW5lU3RyaW5nXCIsIGNvb3JkaW5hdGVzOiBzLmxpbmUgfSxcclxuICAgIH0pO1xyXG4gIH1cclxuICByZXR1cm4geyB0eXBlOiBcIkZlYXR1cmVDb2xsZWN0aW9uXCIsIGZlYXR1cmVzIH07XHJcbn1cclxuIiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfR3JhcGhpY19fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2dlb21ldHJ5X1BvaW50X187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfZ2VvbWV0cnlfUG9seWxpbmVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9nZW9tZXRyeUVuZ2luZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2xheWVyc19GZWF0dXJlTGF5ZXJfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9sYXllcnNfR3JhcGhpY3NMYXllcl9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2FyY2dpc19fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2NvcmVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfX2Vtb3Rpb25fcmVhY3RfanN4X3J1bnRpbWVfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBleGlzdHMgKGRldmVsb3BtZW50IG9ubHkpXG5cdGlmIChfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXSA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0dmFyIGUgPSBuZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiICsgbW9kdWxlSWQgKyBcIidcIik7XG5cdFx0ZS5jb2RlID0gJ01PRFVMRV9OT1RfRk9VTkQnO1xuXHRcdHRocm93IGU7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsIi8qKlxyXG4gKiBTcGlsbCBUcmFqZWN0b3J5IHdpZGdldCDigJQgcnVudGltZSAoU25ha2UgSUNQIGNsb25lKS5cclxuICpcclxuICogQ2xpY2sgXCJTZXQgc3BpbGwgcG9pbnRcIiDihpIgY2xpY2sgdGhlIG1hcCDihpIgdGhlIGdvbGRlbi10ZXN0ZWQgdHJhY2UgZW5naW5lXHJcbiAqICh0cmFjZS1lbmdpbmUudHMsIHBhcml0eS12ZXJpZmllZCB2cyB0aGUgUHl0aG9uIG9yYWNsZSkgZHJhd3MgYW4gZXBoZW1lcmFsXHJcbiAqIHRpbWUtY29sb3JlZCBwbHVtZSBvbiBhIGNsaWVudC1zaWRlIEdyYXBoaWNzTGF5ZXIgd2l0aCBob3VybHkgbWFya2VycyxcclxuICogcGx1cyBhbiBFVEEtc29ydGVkIHN0cmF0ZWd5LXNpdGUgbGlzdCBhbmQgcmVjZXB0b3Igd2FybmluZ3MuIEEgY2xpY2sgb24gYVxyXG4gKiBsYWtlL3Jlc2Vydm9pciAob3IgYSByaXZlciB0cmFjZSB0aGF0IGVuZHMgaW4gb25lKSBydW5zIHRoZSBvcGVuLXdhdGVyXHJcbiAqIHBhcnRpY2xlIG1vZGVsIGluc3RlYWQgb2YgLyBhZnRlciB0aGUgcml2ZXIgdHJhY2UuXHJcbiAqIE5vdGhpbmcgaXMgcGVyc2lzdGVkIOKAlCBDbGVhciAob3Igd2lkZ2V0IHVubW91bnQpIHJlbW92ZXMgZXZlcnl0aGluZy5cclxuICpcclxuICogU25ha2UgZGVsdGFzIHZzIHRoZSBCTlNGIHNwaWxsLXRyYWNlIHdpZGdldCAoa2VlcCBib3RoIGluIHN5bmMgd2hlblxyXG4gKiBwb3J0aW5nIGVuZ2luZS9VSSB1cGRhdGVzKTogbGlzdFN5bmNTaXRlQ29kZUZpZWxkIEVUQS1iYW5kIGhpZ2hsaWdodGluZyBvZlxyXG4gKiB0aGUgYXBwJ3Mgc2l0ZS1saXN0IGNhcmRzIChvd24gc2l0ZSB0YWJsZSBoaWRkZW4pLCDim7YgZnVsbC1tYXAgQ1NTIG1heGltaXplLFxyXG4gKiBhbGwtd2hpdGUgdGV4dCBmb3IgdGhlIGRhcmsgdGhlbWUgKGV4Y2VwdCB0aGUgcGlubmVkLWJnIHdhcm5pbmcgYm94KS5cclxuICovXHJcbmltcG9ydCB7IFJlYWN0LCBnZXRBcHBTdG9yZSwgdHlwZSBBbGxXaWRnZXRQcm9wcyB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IHsgSmltdU1hcFZpZXdDb21wb25lbnQsIHR5cGUgSmltdU1hcFZpZXcgfSBmcm9tICdqaW11LWFyY2dpcydcclxuaW1wb3J0IEdyYXBoaWNzTGF5ZXIgZnJvbSAnZXNyaS9sYXllcnMvR3JhcGhpY3NMYXllcidcclxuaW1wb3J0IEZlYXR1cmVMYXllciBmcm9tICdlc3JpL2xheWVycy9GZWF0dXJlTGF5ZXInXHJcbmltcG9ydCBHcmFwaGljIGZyb20gJ2VzcmkvR3JhcGhpYydcclxuaW1wb3J0IFBvbHlsaW5lIGZyb20gJ2VzcmkvZ2VvbWV0cnkvUG9seWxpbmUnXHJcbmltcG9ydCBQb2ludCBmcm9tICdlc3JpL2dlb21ldHJ5L1BvaW50J1xyXG5pbXBvcnQgeyBnZW9kZXNpY0xlbmd0aCB9IGZyb20gJ2VzcmkvZ2VvbWV0cnkvZ2VvbWV0cnlFbmdpbmUnXHJcbmltcG9ydCB0eXBlIHsgSU1Db25maWcsIFNpdGVMYXllckNvbmZpZywgQXNzZXRMYXllckNvbmZpZyB9IGZyb20gJy4uL2NvbmZpZydcclxuaW1wb3J0IHtcclxuICBmZXRjaFRyYWNlRGF0YSwgY29tcHV0ZVRyYWNlLCBlc3RpbWF0ZUJvb21OZWVkcyxcclxuICByZXNvbHZlVHJhY2VNb2RlLCBmZXRjaE9wZW5XYXRlckRhdGEsIGNvbXB1dGVPcGVuV2F0ZXIsIHJlYmFzZU9wZW5XYXRlckRhdGEsXHJcbn0gZnJvbSAnLi4vdHJhY2UtZW5naW5lJ1xyXG5cclxuY29uc3QgeyB1c2VTdGF0ZSwgdXNlUmVmLCB1c2VDYWxsYmFjaywgdXNlRWZmZWN0IH0gPSBSZWFjdFxyXG5cclxuLy8gRVRBIGNvbG9yIGJhbmRzOiA8MyBociAvIDPigJMxMiBociAvIDEy4oCTMjQgaHJcclxuY29uc3QgQkFORF9DT0xPUlM6IEFycmF5PFtudW1iZXIsIHN0cmluZ10+ID0gW1xyXG4gIFszLCAnI2Q3MTkxYyddLFxyXG4gIFsxMiwgJyNmZGFlNjEnXSxcclxuICBbMjQsICcjMmM3YmI2J10sXHJcbl1cclxuY29uc3QgYmFuZENvbG9yID0gKGhyOiBudW1iZXIpOiBzdHJpbmcgPT4ge1xyXG4gIGZvciAoY29uc3QgW2xpbSwgY10gb2YgQkFORF9DT0xPUlMpIGlmIChociA8IGxpbSkgcmV0dXJuIGNcclxuICByZXR1cm4gJyMyYzdiYjYnXHJcbn1cclxuLy8gV1JJIDIwMjUgYnJhbmQgKHNlZSAuY2xhdWRlL3NraWxscy93cmktc3RhY2svcmVmZXJlbmNlcy9icmFuZC1zdHlsZS5tZCkuXHJcbi8vIFJhcGlkcyBHcmF5IHBhbmVsLCBNYXlkYXkgQ3JpbXNvbiBhY2NlbnQsIG5vIGJsdWUuIFRoZSBFVEEgcmFtcCBhYm92ZSBhbmRcclxuLy8gZXZlcnkgYHN5bWJvbDpgIGNvbG91ciBiZWxvdyBzdGF5IGFzIHRoZXkgYXJlOiB0aG9zZSBhcmUgbWFwIGdyYXBoaWNzLlxyXG4vLyBOT1RFIHRoaXMgZm9yayBwcmV2aW91c2x5IHNldCBjb2xvcjonI2ZmZicgd2l0aCBOTyBiYWNrZ3JvdW5kLCBpLmUuIHdoaXRlIG9uXHJcbi8vIHdoaXRlIHdoZXJldmVyIHRoZSBob3N0IGFwcCB1c2VkIGEgbGlnaHQgdGhlbWUuXHJcbmNvbnN0IFdSSSA9IHtcclxuICBzdXJmYWNlOiAnIzNBM0MzQycsXHJcbiAgYWNjZW50OiAnI0VDMjMyOScsXHJcbiAgdGV4dDogJyNlOWVhZWEnLFxyXG4gIGRpbTogJyNiOGJjYmMnLFxyXG4gIGJvcmRlcjogJyM1NTU5NWEnLFxyXG4gIHJ1bGU6ICcjNGE0ZDRkJyxcclxuICB3YXJuQmc6ICcjNGEzYTEyJyxcclxuICB3YXJuQm9yZGVyOiAnI0I4NzkxQicsXHJcbiAgd2FyblRleHQ6ICcjZjBlMmMwJyxcclxufVxyXG5cclxuLyoqXHJcbiAqIFJlcGFpbnQgdGhlIEV4QiBmbG9hdGluZy1wYW5lbCB0aXRsZSBiYXIgdG8gdGhlIGFwcCdzIG93biBoZWFkZXIgY29sb3VyLlxyXG4gKiBTYW1lIGhlbHBlciBhcyB0aGUgc3BpbGwtdHJhY2Ugd2lkZ2V0IC0gc2VlIHRoZSBjb21tZW50IHRoZXJlLiBJbmplY3RlZCBvbmNlLFxyXG4gKiBpZC1ndWFyZGVkLCBhbmQgbGVmdCBpbiBwbGFjZSBvbiB1bm1vdW50LlxyXG4gKi9cclxuY29uc3QgYXBwbHlQYW5lbEhlYWRlclRoZW1lID0gKCkgPT4ge1xyXG4gIGNvbnN0IElEID0gJ3dyaS1wYW5lbC1oZWFkZXItdGhlbWUnXHJcbiAgaWYgKHR5cGVvZiBkb2N1bWVudCA9PT0gJ3VuZGVmaW5lZCcgfHwgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoSUQpKSByZXR1cm5cclxuICBsZXQgYmcgPSAnJ1xyXG4gIGxldCBmZyA9ICcnXHJcbiAgdHJ5IHtcclxuICAgIGNvbnN0IGhlYWRlcjogYW55ID0gKGdldEFwcFN0b3JlKCk/LmdldFN0YXRlKCkgYXMgYW55KT8uYXBwQ29uZmlnPy5oZWFkZXJcclxuICAgIGJnID0gaGVhZGVyPy5iYWNrZ3JvdW5kQ29sb3IgfHwgJydcclxuICAgIGZnID0gaGVhZGVyPy50ZXh0Q29sb3IgfHwgJydcclxuICB9IGNhdGNoIChlKSB7IC8qIG5vIGFwcCBzdG9yZSAtIGxlYXZlIEV4QidzIGRlZmF1bHQgKi8gfVxyXG4gIGlmICghYmcpIHJldHVyblxyXG4gIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKVxyXG4gIGVsLmlkID0gSURcclxuICBlbC50ZXh0Q29udGVudCA9XHJcbiAgICBgLmppbXUtZmxvYXRpbmctcGFuZWwtaGVhZGVye2JhY2tncm91bmQ6JHtiZ30gIWltcG9ydGFudDt9YCArXHJcbiAgICAoZmdcclxuICAgICAgPyBgLmppbXUtZmxvYXRpbmctcGFuZWwtaGVhZGVyLC5qaW11LWZsb2F0aW5nLXBhbmVsLWhlYWRlciAudGl0bGUsYCArXHJcbiAgICAgICAgYC5qaW11LWZsb2F0aW5nLXBhbmVsLWhlYWRlciAuamltdS1idG57Y29sb3I6JHtmZ30gIWltcG9ydGFudDt9YFxyXG4gICAgICA6ICcnKVxyXG4gIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoZWwpXHJcbn1cclxuXHJcbi8vIEV4QidzIC5idG4gY2xhc3NlcyBjb21lIGZyb20gdGhlIGhvc3QgYXBwJ3MgdGhlbWUsIHdoaWNoIGlzIGxpZ2h0IG9uIHNldmVyYWxcclxuLy8gb2YgdGhlc2UgYXBwcyAtIHRoZXkgcmVuZGVyIGFzIG5lYXItd2hpdGUgc2xhYnMgb24gUmFwaWRzIEdyYXkuIE92ZXJyaWRlXHJcbi8vIGlubGluZTogY3JpbXNvbiBmaWxsIGZvciBwcmltYXJ5LCBvdXRsaW5lZCB0cmFuc3BhcmVudCBmb3Igc2Vjb25kYXJ5LlxyXG5jb25zdCBidG5QcmltYXJ5OiBhbnkgPSB7XHJcbiAgYmFja2dyb3VuZDogV1JJLmFjY2VudCwgY29sb3I6ICcjZmZmJywgYm9yZGVyOiBgMXB4IHNvbGlkICR7V1JJLmFjY2VudH1gLFxyXG59XHJcbmNvbnN0IGJ0blNlY29uZGFyeTogYW55ID0ge1xyXG4gIGJhY2tncm91bmQ6ICd0cmFuc3BhcmVudCcsIGNvbG9yOiBXUkkudGV4dCwgYm9yZGVyOiBgMXB4IHNvbGlkICR7V1JJLmJvcmRlcn1gLFxyXG59XHJcbmNvbnN0IGZpZWxkU3R5bGU6IGFueSA9IHtcclxuICBiYWNrZ3JvdW5kOiAnIzI0MjYyNicsIGNvbG9yOiBXUkkudGV4dCxcclxuICBib3JkZXI6IGAxcHggc29saWQgJHtXUkkuYm9yZGVyfWAsIGJvcmRlclJhZGl1czogMyxcclxufVxyXG5cclxuY29uc3QgaGV4VG9SZ2IgPSAoaGV4OiBzdHJpbmcpOiBudW1iZXJbXSA9PiBbXHJcbiAgcGFyc2VJbnQoaGV4LnNsaWNlKDEsIDMpLCAxNiksIHBhcnNlSW50KGhleC5zbGljZSgzLCA1KSwgMTYpLCBwYXJzZUludChoZXguc2xpY2UoNSwgNyksIDE2KSxcclxuXVxyXG5cclxuaW50ZXJmYWNlIFNpdGVSb3cge1xyXG4gIG5hbWU6IHN0cmluZ1xyXG4gIGV0YV9ocjogbnVtYmVyXHJcbiAgZGlzdF9rbTogbnVtYmVyXHJcbiAgb2Zmc2V0X206IG51bWJlclxyXG4gIHJpdmVyX3dpZHRoX20/OiBudW1iZXJcclxuICB2ZWxvY2l0eV9tcz86IG51bWJlclxyXG4gIGJvb20/OiB7IGJvb21fZnQ6IG51bWJlciwgYW5jaG9yczogbnVtYmVyLCBib29tX2FuZ2xlX2RlZz86IG51bWJlciwgY2FzY2FkZV9hZHZpc2VkPzogYm9vbGVhbiwgc291cmNlOiAnZHJhd24nIHwgJ2VzdCcgfVxyXG4gIFtrOiBzdHJpbmddOiBhbnlcclxufVxyXG5cclxuY29uc3Qgbm9ybUd1aWQgPSAodjogYW55KTogc3RyaW5nID0+IFN0cmluZyh2IHx8ICcnKS5yZXBsYWNlKC9be31dL2csICcnKS50b0xvd2VyQ2FzZSgpXHJcblxyXG5pbnRlcmZhY2UgQXNzZXRSb3cge1xyXG4gIGxhYmVsOiBzdHJpbmdcclxuICBuYW1lOiBzdHJpbmdcclxuICBzdGF0dXM/OiBzdHJpbmdcclxuICBsb2NhdGlvbj86IHN0cmluZ1xyXG4gIGxhdDogbnVtYmVyXHJcbiAgbG9uOiBudW1iZXJcclxuICBkaXN0X2ttOiBudW1iZXJcclxuICBib29tX2Z0OiBudW1iZXJcclxuICBza2ltbWVyczogbnVtYmVyXHJcbiAgZWRyY19iYmxfZGF5OiBudW1iZXJcclxuICBzdG9yYWdlX2JibDogbnVtYmVyXHJcbn1cclxuXHJcbmNvbnN0IGhhdmVyc2luZUttID0gKGFMYXQ6IG51bWJlciwgYUxvbjogbnVtYmVyLCBiTGF0OiBudW1iZXIsIGJMb246IG51bWJlcik6IG51bWJlciA9PiB7XHJcbiAgY29uc3QgdG9SID0gTWF0aC5QSSAvIDE4MFxyXG4gIGNvbnN0IGRMYXQgPSAoYkxhdCAtIGFMYXQpICogdG9SXHJcbiAgY29uc3QgZExvbiA9IChiTG9uIC0gYUxvbikgKiB0b1JcclxuICBjb25zdCBzID0gTWF0aC5zaW4oZExhdCAvIDIpICoqIDIgK1xyXG4gICAgTWF0aC5jb3MoYUxhdCAqIHRvUikgKiBNYXRoLmNvcyhiTGF0ICogdG9SKSAqIE1hdGguc2luKGRMb24gLyAyKSAqKiAyXHJcbiAgcmV0dXJuIDIgKiA2MzcxICogTWF0aC5hc2luKE1hdGguc3FydChzKSlcclxufVxyXG5cclxuY29uc3QgZm10TWkgPSAoa206IG51bWJlcik6IHN0cmluZyA9PiB7XHJcbiAgY29uc3QgbWkgPSBrbSAqIDAuNjIxMzcxXHJcbiAgcmV0dXJuIG1pID49IDEwID8gYCR7TWF0aC5yb3VuZChtaSl9IG1pYCA6IGAke21pLnRvRml4ZWQoMSl9IG1pYFxyXG59XHJcblxyXG4vKiogTmVhcmVzdCByZXNwb25zZSBhc3NldHMgKGJvb20vc2tpbW1lcnMvc3RvcmFnZSkgYnkgc3RyYWlnaHQtbGluZSBkaXN0YW5jZS4gKi9cclxuYXN5bmMgZnVuY3Rpb24gZmV0Y2hOZWFyZXN0QXNzZXRzKGNmZzogQXNzZXRMYXllckNvbmZpZywgc3BpbGw6IHsgbGF0OiBudW1iZXIsIGxvbjogbnVtYmVyIH0pOiBQcm9taXNlPEFzc2V0Um93W10+IHtcclxuICBjb25zdCBmbCA9IG5ldyBGZWF0dXJlTGF5ZXIoeyB1cmw6IGNmZy51cmwgfSlcclxuICBjb25zdCBxID0gZmwuY3JlYXRlUXVlcnkoKVxyXG4gIHEud2hlcmUgPSBjZmcud2hlcmUgfHwgJzE9MSdcclxuICBxLm91dEZpZWxkcyA9IEFycmF5LmZyb20obmV3IFNldChbXHJcbiAgICBjZmcubmFtZUZpZWxkLCBjZmcuaWRGaWVsZCwgY2ZnLmJvb21GdEZpZWxkLCBjZmcuc2tpbW1lckVkcmNGaWVsZCxcclxuICAgIGNmZy5zdG9yYWdlQmJsRmllbGQsIGNmZy5zdGF0dXNGaWVsZCwgY2ZnLmxvY2F0aW9uRmllbGQsXHJcbiAgXS5maWx0ZXIoQm9vbGVhbikpKSBhcyBzdHJpbmdbXVxyXG4gIHEucmV0dXJuR2VvbWV0cnkgPSB0cnVlXHJcbiAgcS5vdXRTcGF0aWFsUmVmZXJlbmNlID0geyB3a2lkOiA0MzI2IH0gYXMgYW55XHJcbiAgY29uc3QgZnMgPSBhd2FpdCBmbC5xdWVyeUZlYXR1cmVzKHEpXHJcbiAgY29uc3QgcGVyU2tpbW1lciA9IGNmZy5lZHJjUGVyU2tpbW1lciA/PyAyOTMxXHJcbiAgY29uc3Qgcm93czogQXNzZXRSb3dbXSA9IGZzLmZlYXR1cmVzXHJcbiAgICAuZmlsdGVyKChmKSA9PiBmLmdlb21ldHJ5ICYmIGYuZ2VvbWV0cnkudHlwZSA9PT0gJ3BvaW50JylcclxuICAgIC5tYXAoKGYpID0+IHtcclxuICAgICAgY29uc3QgYSA9IGYuYXR0cmlidXRlc1xyXG4gICAgICBjb25zdCBnID0gZi5nZW9tZXRyeSBhcyBfX2VzcmkuUG9pbnRcclxuICAgICAgY29uc3QgZWRyYyA9IChjZmcuc2tpbW1lckVkcmNGaWVsZCAmJiBhW2NmZy5za2ltbWVyRWRyY0ZpZWxkXSkgfHwgMFxyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIGxhYmVsOiAoY2ZnLmlkRmllbGQgJiYgYVtjZmcuaWRGaWVsZF0pIHx8IGFbY2ZnLm5hbWVGaWVsZF0gfHwgJz8nLFxyXG4gICAgICAgIG5hbWU6IGFbY2ZnLm5hbWVGaWVsZF0gfHwgJycsXHJcbiAgICAgICAgc3RhdHVzOiBjZmcuc3RhdHVzRmllbGQgPyBhW2NmZy5zdGF0dXNGaWVsZF0gOiB1bmRlZmluZWQsXHJcbiAgICAgICAgbG9jYXRpb246IGNmZy5sb2NhdGlvbkZpZWxkID8gYVtjZmcubG9jYXRpb25GaWVsZF0gOiB1bmRlZmluZWQsXHJcbiAgICAgICAgbGF0OiBnLnksXHJcbiAgICAgICAgbG9uOiBnLngsXHJcbiAgICAgICAgZGlzdF9rbTogaGF2ZXJzaW5lS20oc3BpbGwubGF0LCBzcGlsbC5sb24sIGcueSwgZy54KSxcclxuICAgICAgICBib29tX2Z0OiAoY2ZnLmJvb21GdEZpZWxkICYmIGFbY2ZnLmJvb21GdEZpZWxkXSkgfHwgMCxcclxuICAgICAgICBza2ltbWVyczogTWF0aC5yb3VuZChlZHJjIC8gcGVyU2tpbW1lciksXHJcbiAgICAgICAgZWRyY19iYmxfZGF5OiBlZHJjLFxyXG4gICAgICAgIHN0b3JhZ2VfYmJsOiAoY2ZnLnN0b3JhZ2VCYmxGaWVsZCAmJiBhW2NmZy5zdG9yYWdlQmJsRmllbGRdKSB8fCAwLFxyXG4gICAgICB9XHJcbiAgICB9KVxyXG4gICAgLmZpbHRlcigocikgPT4gci5kaXN0X2ttIDw9IChjZmcubWF4RGlzdGFuY2VLbSA/PyA4MDApKVxyXG4gIHJvd3Muc29ydCgoeCwgeSkgPT4geC5kaXN0X2ttIC0geS5kaXN0X2ttKVxyXG4gIHJldHVybiByb3dzLnNsaWNlKDAsIGNmZy5tYXhSZXN1bHRzID8/IDgpXHJcbn1cclxuXHJcbi8qKiBxdWVyeUZlYXR1cmVzIHdpdGggcmVzdWx0T2Zmc2V0IHBhZ2luYXRpb24g4oCUIGEgc2luZ2xlIHF1ZXJ5IGlzIGNhcHBlZCBhdCB0aGVcclxuICogIGxheWVyJ3MgbWF4UmVjb3JkQ291bnQgKG9mdGVuIDIwMDApOyBsYXJnZSBHUlAgc2V0cyAoZS5nLiBXRE9FJ3MgMiw4NzBcclxuICogIHBvaW50cykgd291bGQgc2lsZW50bHkgdHJ1bmNhdGUgd2l0aG91dCB0aGlzLiAqL1xyXG5hc3luYyBmdW5jdGlvbiBxdWVyeUFsbEZlYXR1cmVzKGZsOiBfX2VzcmkuRmVhdHVyZUxheWVyLCBxOiBfX2VzcmkuUXVlcnkpOiBQcm9taXNlPF9fZXNyaS5HcmFwaGljW10+IHtcclxuICBjb25zdCBvdXQ6IF9fZXNyaS5HcmFwaGljW10gPSBbXVxyXG4gIDsocSBhcyBhbnkpLm51bSA9IDIwMDBcclxuICBmb3IgKDs7KSB7XHJcbiAgICA7KHEgYXMgYW55KS5zdGFydCA9IG91dC5sZW5ndGhcclxuICAgIGNvbnN0IGZzID0gYXdhaXQgZmwucXVlcnlGZWF0dXJlcyhxKVxyXG4gICAgb3V0LnB1c2goLi4uZnMuZmVhdHVyZXMpXHJcbiAgICBpZiAoIWZzLmV4Y2VlZGVkVHJhbnNmZXJMaW1pdCB8fCBmcy5mZWF0dXJlcy5sZW5ndGggPT09IDAgfHwgb3V0Lmxlbmd0aCA+IDUwMDAwKSBicmVha1xyXG4gIH1cclxuICByZXR1cm4gb3V0XHJcbn1cclxuXHJcbi8qKiBTdW0gZ2VvZGVzaWMgZmVldCBvZiBkcmF3biBib29tIGxpbmVzIHBlciBzaXRlIGtleSAoZS5nLiBTbmFrZSBCb29tX0xpbmVzKS4gKi9cclxuYXN5bmMgZnVuY3Rpb24gZmV0Y2hEcmF3bkJvb20oY2ZnOiB7IHVybDogc3RyaW5nLCBzaXRlS2V5RmllbGQ6IHN0cmluZywgd2hlcmU/OiBzdHJpbmcgfSk6IFByb21pc2U8TWFwPHN0cmluZywgbnVtYmVyPj4ge1xyXG4gIGNvbnN0IGZsID0gbmV3IEZlYXR1cmVMYXllcih7IHVybDogY2ZnLnVybCB9KVxyXG4gIGNvbnN0IHEgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgcS53aGVyZSA9IGNmZy53aGVyZSB8fCAnMT0xJ1xyXG4gIHEub3V0RmllbGRzID0gW2NmZy5zaXRlS2V5RmllbGRdXHJcbiAgcS5yZXR1cm5HZW9tZXRyeSA9IHRydWVcclxuICBxLm91dFNwYXRpYWxSZWZlcmVuY2UgPSB7IHdraWQ6IDQzMjYgfSBhcyBhbnlcclxuICBjb25zdCBmZWF0dXJlcyA9IGF3YWl0IHF1ZXJ5QWxsRmVhdHVyZXMoZmwsIHEpXHJcbiAgY29uc3Qgb3V0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKVxyXG4gIGZvciAoY29uc3QgZiBvZiBmZWF0dXJlcykge1xyXG4gICAgY29uc3Qga2V5ID0gbm9ybUd1aWQoZi5hdHRyaWJ1dGVzW2NmZy5zaXRlS2V5RmllbGRdKVxyXG4gICAgaWYgKCFrZXkgfHwgIWYuZ2VvbWV0cnkpIGNvbnRpbnVlXHJcbiAgICBjb25zdCBmdCA9IGdlb2Rlc2ljTGVuZ3RoKGYuZ2VvbWV0cnkgYXMgX19lc3JpLlBvbHlsaW5lLCAnZmVldCcpXHJcbiAgICBpZiAoZnQgPiAwKSBvdXQuc2V0KGtleSwgKG91dC5nZXQoa2V5KSB8fCAwKSArIGZ0KVxyXG4gIH1cclxuICByZXR1cm4gb3V0XHJcbn1cclxuXHJcbmNvbnN0IFdpZGdldCA9IChwcm9wczogQWxsV2lkZ2V0UHJvcHM8SU1Db25maWc+KSA9PiB7XHJcbiAgY29uc3QgW2ptdiwgc2V0Sm12XSA9IHVzZVN0YXRlPEppbXVNYXBWaWV3PihudWxsKVxyXG4gIGNvbnN0IFthcm1pbmcsIHNldEFybWluZ10gPSB1c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbcnVubmluZywgc2V0UnVubmluZ10gPSB1c2VTdGF0ZShmYWxzZSlcclxuICAvLyB2MS4xMi4yOiB0aGUgc3BpbGwgcG9pbnQgb2YgYSBGQUlMRUQgcnVuIChVU0dTIG91dGFnZSwgdGltZW91dCkgc28gdGhlIHBhbmVsIGNhblxyXG4gIC8vIG9mZmVyIGEgUmV0cnkgd2l0aG91dCByZS1hcm1pbmcgdGhlIG1hcCBjbGlja1xyXG4gIGNvbnN0IFtmYWlsZWRQb2ludCwgc2V0RmFpbGVkUG9pbnRdID0gdXNlU3RhdGU8eyBsYXQ6IG51bWJlciwgbG9uOiBudW1iZXIgfSB8IG51bGw+KG51bGwpXHJcbiAgY29uc3QgW3N0YXR1cywgc2V0U3RhdHVzXSA9IHVzZVN0YXRlKCdDbGljayBcIlNldCBzcGlsbCBwb2ludFwiLCB0aGVuIGNsaWNrIHRoZSB3YXRlciAocml2ZXIsIGxha2UsIG9yIHJlc2Vydm9pcikuJylcclxuICBjb25zdCBbcmVzdWx0LCBzZXRSZXN1bHRdID0gdXNlU3RhdGU8YW55PihudWxsKVxyXG4gIGNvbnN0IFtzYWZldHksIHNldFNhZmV0eV0gPSB1c2VTdGF0ZTxudW1iZXI+KHByb3BzLmNvbmZpZy5zYWZldHlGYWN0b3IgPz8gMS41KVxyXG4gIGNvbnN0IFtkaWFnLCBzZXREaWFnXSA9IHVzZVN0YXRlPHN0cmluZ1tdPihbXSlcclxuICBjb25zdCBbaGlkZGVuLCBzZXRIaWRkZW5dID0gdXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW2Fzc2V0cywgc2V0QXNzZXRzXSA9IHVzZVN0YXRlPEFzc2V0Um93W10+KG51bGwpXHJcbiAgY29uc3QgbGF5ZXJSZWYgPSB1c2VSZWY8X19lc3JpLkdyYXBoaWNzTGF5ZXI+KG51bGwpXHJcbiAgY29uc3QgY2xpY2tIYW5kbGVSZWYgPSB1c2VSZWY8X19lc3JpLkhhbmRsZT4obnVsbClcclxuICAvLyBjYWNoZWQgaHlkcm9sb2d5IGZvciB0aGUgY3VycmVudCBzcGlsbCBwb2ludCDigJQgc2FmZXR5LWZhY3RvciBjaGFuZ2VzXHJcbiAgLy8gcmVjb21wdXRlIGZyb20gdGhpcyBpbnN0YW50bHkgaW5zdGVhZCBvZiByZS1mZXRjaGluZyBOTERJL05XSVMuXHJcbiAgLy8gbW9kZSAnb3Blbi13YXRlcicgY2FjaGVzIG93RGF0YSBpbnN0ZWFkIChTRiBkb2VzIG5vdCBhcHBseSB0aGVyZSkuXHJcbiAgY29uc3QgY2FjaGVSZWYgPSB1c2VSZWY8eyBsYXQ6IG51bWJlciwgbG9uOiBudW1iZXIsIG1vZGU/OiBzdHJpbmcsIGRhdGE/OiBhbnksIG93RGF0YT86IGFueSwgZHJhd24/OiBNYXA8c3RyaW5nLCBudW1iZXI+LCBhc3NldHM/OiBBc3NldFJvd1tdLCBmZXRjaE5vdGVzOiBzdHJpbmdbXSB9IHwgbnVsbD4obnVsbClcclxuICAvLyByZXNlcnZvaXItY29udGludWF0aW9uIGNhY2hlOiB3aW5kICsgbGFrZSBwb2x5Z29uIHBlciBpbXBvdW5kbWVudCBzdG9wXHJcbiAgLy8gcG9pbnQg4oCUIFNGIHJlLXJ1bnMgb25seSBzaGlmdCB0aGUgZW50cnkgY2xvY2sgKHJlYmFzZU9wZW5XYXRlckRhdGEpXHJcbiAgY29uc3Qgb3dDb250UmVmID0gdXNlUmVmPHsga2V5OiBzdHJpbmcsIGRhdGE6IGFueSB9IHwgbnVsbD4obnVsbClcclxuXHJcbiAgLy8gLS0tLSBJQ1AgbGlzdCBzeW5jIChTbmFrZSBjbG9uZSBvbmx5KTogdGludCB0aGUgYXBwJ3Mgc2l0ZS1saXN0IGNhcmRzIGJ5IEVUQVxyXG4gIC8vIGJhbmQgc28gdGhlIGxlZnQgcGFuZWwgbWlycm9ycyB0aGUgcGx1bWUgY29sb3JzLiBDYXJkIG1hdGNoaW5nIGlzIGJ5IHRoZSB2YWx1ZVxyXG4gIC8vIG9mIGNvbmZpZy5saXN0U3luY1NpdGVDb2RlRmllbGQgKG11c3QgYWxzbyBiZSBpbiB0aGUgc2l0ZSBsYXllcidzIGV4dHJhRmllbGRzKTtcclxuICAvLyB0aGUgZmllbGQncyB2YWx1ZSBtdXN0IGFwcGVhciB2ZXJiYXRpbSBpbiB0aGUgY2FyZCB0ZXh0IChzaXRlX2NvZGUgZG9lcykuXHJcbiAgLy8gT3Blbi13YXRlciBzaXRlIHJvd3MgY2FycnkgdGhlIHNhbWUgZXh0cmFGaWVsZHMgd2l0aCBBQlNPTFVURSBldGFfaHIsIHNvXHJcbiAgLy8gbGFrZS9jb250aW51YXRpb24gaW1wYWN0cyBoaWdobGlnaHQgdGhlIGxpc3QgaWRlbnRpY2FsbHkuXHJcbiAgY29uc3QgbGlzdFN5bmNGaWVsZDogc3RyaW5nID0gcHJvcHMuY29uZmlnLmxpc3RTeW5jU2l0ZUNvZGVGaWVsZCB8fCAnJ1xyXG4gIGNvbnN0IGxpc3RPYnNSZWYgPSB1c2VSZWY8TXV0YXRpb25PYnNlcnZlciB8IG51bGw+KG51bGwpXHJcbiAgY29uc3QgbGlzdFJvd3NSZWYgPSB1c2VSZWY8U2l0ZVJvd1tdPihbXSlcclxuICBjb25zdCBwYWludFN0YXRzUmVmID0gdXNlUmVmKCcnKVxyXG4gIGNvbnN0IFtwYWludFN0YXRzLCBzZXRQYWludFN0YXRzXSA9IHVzZVN0YXRlKCcnKVxyXG5cclxuICBjb25zdCBwYWludExpc3RDYXJkcyA9ICgpID0+IHtcclxuICAgIGlmICghbGlzdFN5bmNGaWVsZCkgcmV0dXJuXHJcbiAgICBjb25zdCBtYXJrczogQXJyYXk8W3N0cmluZywgc3RyaW5nXT4gPSBsaXN0Um93c1JlZi5jdXJyZW50XHJcbiAgICAgIC5maWx0ZXIoKHMpID0+IHNbbGlzdFN5bmNGaWVsZF0gIT0gbnVsbCAmJiBzLmV0YV9ociAhPSBudWxsKVxyXG4gICAgICAubWFwKChzKSA9PiBbU3RyaW5nKHNbbGlzdFN5bmNGaWVsZF0pLnRyaW0oKSwgYmFuZENvbG9yKHMuZXRhX2hyKV0pXHJcbiAgICAvLyB0aGUgY2FyZCBjbGFzcyBpcyBidWlsdCBkeW5hbWljYWxseSAobGlzdC1jYXJkLXZpZXdlciAvIC1lZGl0b3IgLyAtY29udGVudCk6XHJcbiAgICAvLyBtYXRjaCBhbnkgbGlzdC1jYXJkKiBlbGVtZW50IGJ1dCBwYWludCBvbmx5IHRoZSBPVVRFUk1PU1Qgb25lIHBlciBjYXJkXHJcbiAgICBjb25zdCBlbHMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbY2xhc3MqPVwibGlzdC1jYXJkXCJdJykpXHJcbiAgICAgIC5maWx0ZXIoKGVsKSA9PiAhZWwucGFyZW50RWxlbWVudD8uY2xvc2VzdCgnW2NsYXNzKj1cImxpc3QtY2FyZFwiXScpKVxyXG4gICAgbGV0IHBhaW50ZWQgPSAwXHJcbiAgICBlbHMuZm9yRWFjaCgoZWwpID0+IHtcclxuICAgICAgY29uc3QgdHh0ID0gZWwudGV4dENvbnRlbnQgfHwgJydcclxuICAgICAgY29uc3QgaGl0ID0gbWFya3MuZmluZCgoW2NvZGVdKSA9PiBjb2RlLmxlbmd0aCA+IDAgJiYgdHh0LmluZGV4T2YoY29kZSkgPj0gMClcclxuICAgICAgaWYgKGhpdCkge1xyXG4gICAgICAgIHBhaW50ZWQrK1xyXG4gICAgICAgIGVsLnN0eWxlLmJvcmRlckxlZnQgPSAnNHB4IHNvbGlkICcgKyBoaXRbMV1cclxuICAgICAgICBlbC5zdHlsZS5iYWNrZ3JvdW5kID0gaGl0WzFdICsgJzI2J1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGVsLnN0eWxlLmJvcmRlckxlZnQgPSAnJ1xyXG4gICAgICAgIGVsLnN0eWxlLmJhY2tncm91bmQgPSAnJ1xyXG4gICAgICB9XHJcbiAgICB9KVxyXG4gICAgY29uc3Qgc3RhdHMgPSBtYXJrcy5sZW5ndGggPT09IDBcclxuICAgICAgPyAnJ1xyXG4gICAgICA6IGAke3BhaW50ZWR9IG9mICR7ZWxzLmxlbmd0aH0gdmlzaWJsZSBjYXJkcyBtYXJrZWQgwrcgJHttYXJrcy5sZW5ndGh9IHNpdGVzIGluIHBhdGhgXHJcbiAgICBpZiAocGFpbnRTdGF0c1JlZi5jdXJyZW50ICE9PSBzdGF0cykge1xyXG4gICAgICBwYWludFN0YXRzUmVmLmN1cnJlbnQgPSBzdGF0c1xyXG4gICAgICBzZXRQYWludFN0YXRzKHN0YXRzKVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgY29uc3QgY2xlYXJMaXN0U3luYyA9ICgpID0+IHtcclxuICAgIGlmIChsaXN0T2JzUmVmLmN1cnJlbnQpIHsgbGlzdE9ic1JlZi5jdXJyZW50LmRpc2Nvbm5lY3QoKTsgbGlzdE9ic1JlZi5jdXJyZW50ID0gbnVsbCB9XHJcbiAgICBsaXN0Um93c1JlZi5jdXJyZW50ID0gW11cclxuICAgIHBhaW50U3RhdHNSZWYuY3VycmVudCA9ICcnXHJcbiAgICBzZXRQYWludFN0YXRzKCcnKVxyXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tjbGFzcyo9XCJsaXN0LWNhcmRcIl0nKS5mb3JFYWNoKChlbCkgPT4ge1xyXG4gICAgICBlbC5zdHlsZS5ib3JkZXJMZWZ0ID0gJydcclxuICAgICAgZWwuc3R5bGUuYmFja2dyb3VuZCA9ICcnXHJcbiAgICB9KVxyXG4gIH1cclxuXHJcbiAgY29uc3QgYXJtTGlzdFN5bmMgPSAocm93czogU2l0ZVJvd1tdKSA9PiB7XHJcbiAgICBpZiAoIWxpc3RTeW5jRmllbGQpIHJldHVyblxyXG4gICAgbGlzdFJvd3NSZWYuY3VycmVudCA9IHJvd3MgfHwgW11cclxuICAgIHBhaW50TGlzdENhcmRzKClcclxuICAgIGlmICghbGlzdE9ic1JlZi5jdXJyZW50KSB7XHJcbiAgICAgIC8vIHJlLXBhaW50IHdoZW4gdGhlIGxpc3QgcmUtcmVuZGVycyAoc2Nyb2xsL2ZpbHRlci9zZWFyY2gpOyBjaGlsZExpc3Qtb25seVxyXG4gICAgICAvLyBvYnNlcnZhdGlvbiBzbyBvdXIgb3duIHN0eWxlIHdyaXRlcyBjYW5ub3QgcmUtdHJpZ2dlciBpdFxyXG4gICAgICBsZXQgcGVuZGluZyA9IGZhbHNlXHJcbiAgICAgIGNvbnN0IG9icyA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IHtcclxuICAgICAgICBpZiAocGVuZGluZykgcmV0dXJuXHJcbiAgICAgICAgcGVuZGluZyA9IHRydWVcclxuICAgICAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4geyBwZW5kaW5nID0gZmFsc2U7IHBhaW50TGlzdENhcmRzKCkgfSlcclxuICAgICAgfSlcclxuICAgICAgb2JzLm9ic2VydmUoZG9jdW1lbnQuYm9keSwgeyBjaGlsZExpc3Q6IHRydWUsIHN1YnRyZWU6IHRydWUgfSlcclxuICAgICAgbGlzdE9ic1JlZi5jdXJyZW50ID0gb2JzXHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyBvbmUgZ3JhcGhpY3MgbGF5ZXIgcGVyIHdpZGdldCBsaWZldGltZTsgcmVtb3ZlZCBvbiB1bm1vdW50IChlcGhlbWVyYWwpXHJcbiAgdXNlRWZmZWN0KCgpID0+IHsgYXBwbHlQYW5lbEhlYWRlclRoZW1lKCkgfSwgW10pXHJcblxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICByZXR1cm4gKCkgPT4ge1xyXG4gICAgICBpZiAoY2xpY2tIYW5kbGVSZWYuY3VycmVudCkgY2xpY2tIYW5kbGVSZWYuY3VycmVudC5yZW1vdmUoKVxyXG4gICAgICBpZiAobGF5ZXJSZWYuY3VycmVudCAmJiBqbXYpIGptdi52aWV3Lm1hcC5yZW1vdmUobGF5ZXJSZWYuY3VycmVudClcclxuICAgICAgY2xlYXJMaXN0U3luYygpXHJcbiAgICAgIGlmIChtYXhlZFJlZi5jdXJyZW50KSBzZXRNYXBNYXhpbWl6ZWQoZmFsc2UpXHJcbiAgICB9XHJcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvZXhoYXVzdGl2ZS1kZXBzXHJcbiAgfSwgW2ptdl0pXHJcblxyXG4gIGNvbnN0IGVuc3VyZUxheWVyID0gKHZpZXc6IF9fZXNyaS5NYXBWaWV3KTogX19lc3JpLkdyYXBoaWNzTGF5ZXIgPT4ge1xyXG4gICAgaWYgKCFsYXllclJlZi5jdXJyZW50KSB7XHJcbiAgICAgIGxheWVyUmVmLmN1cnJlbnQgPSBuZXcgR3JhcGhpY3NMYXllcih7IHRpdGxlOiAnU3BpbGwgdHJhamVjdG9yeSAoZXBoZW1lcmFsKScsIGxpc3RNb2RlOiAnaGlkZScgfSlcclxuICAgICAgdmlldy5tYXAuYWRkKGxheWVyUmVmLmN1cnJlbnQpXHJcbiAgICB9XHJcbiAgICByZXR1cm4gbGF5ZXJSZWYuY3VycmVudFxyXG4gIH1cclxuXHJcbiAgLy8gLS0tLSBwcm92aWRlcnM6IHdyYXAgY29uZmlndXJlZCBsYXllcnMgZm9yIHRoZSBlbmdpbmUgLS0tLVxyXG4gIC8vIEZhaWx1cmVzIGFyZSByZXBvcnRlZCB0byB0aGUgZGlhZ25vc3RpY3MgbGlzdCBpbnN0ZWFkIG9mIGtpbGxpbmcgdGhlIHRyYWNlLlxyXG4gIGNvbnN0IG1ha2VTaXRlUHJvdmlkZXIgPSAobGM6IFNpdGVMYXllckNvbmZpZywgZGVmYXVsdEJ1ZmZlcjogbnVtYmVyLCBsYWJlbDogc3RyaW5nLCBub3Rlczogc3RyaW5nW10pID0+ICh7XHJcbiAgICBidWZmZXJfbTogbGMuYnVmZmVyTSA/PyBkZWZhdWx0QnVmZmVyLFxyXG4gICAgZmV0Y2g6IGFzeW5jICgpID0+IHtcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zdCBmbCA9IG5ldyBGZWF0dXJlTGF5ZXIoeyB1cmw6IGxjLnVybCB9KVxyXG4gICAgICAgIGNvbnN0IHEgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgICAgICAgcS53aGVyZSA9IGxjLndoZXJlIHx8ICcxPTEnXHJcbiAgICAgICAgY29uc3QgbmUgPSAobGMgYXMgYW55KS5ub0VxdWlwbWVudFxyXG4gICAgICAgIHEub3V0RmllbGRzID0gQXJyYXkuZnJvbShuZXcgU2V0KFtsYy5uYW1lRmllbGQsIC4uLihsYy5leHRyYUZpZWxkcyB8fCBbXSksIC4uLihuZT8uZmllbGQgPyBbbmUuZmllbGRdIDogW10pXSkpXHJcbiAgICAgICAgcS5yZXR1cm5HZW9tZXRyeSA9IHRydWVcclxuICAgICAgICBxLm91dFNwYXRpYWxSZWZlcmVuY2UgPSB7IHdraWQ6IDQzMjYgfSBhcyBhbnlcclxuICAgICAgICBjb25zdCBmZWF0cyA9IGF3YWl0IHF1ZXJ5QWxsRmVhdHVyZXMoZmwsIHEpXHJcbiAgICAgICAgY29uc3Qgcm93cyA9IGZlYXRzXHJcbiAgICAgICAgICAuZmlsdGVyKChmKSA9PiBmLmdlb21ldHJ5ICYmIGYuZ2VvbWV0cnkudHlwZSA9PT0gJ3BvaW50JylcclxuICAgICAgICAgIC5tYXAoKGYpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgZyA9IGYuZ2VvbWV0cnkgYXMgX19lc3JpLlBvaW50XHJcbiAgICAgICAgICAgIGNvbnN0IHJvdzogYW55ID0geyBuYW1lOiBmLmF0dHJpYnV0ZXNbbGMubmFtZUZpZWxkXSwgbGF0OiBnLnksIGxvbjogZy54IH1cclxuICAgICAgICAgICAgZm9yIChjb25zdCBlZiBvZiBsYy5leHRyYUZpZWxkcyB8fCBbXSkgcm93W2VmXSA9IGYuYXR0cmlidXRlc1tlZl1cclxuICAgICAgICAgICAgaWYgKG5lPy5maWVsZCAmJiBuZS52YWx1ZXM/Lmxlbmd0aCkge1xyXG4gICAgICAgICAgICAgIGNvbnN0IHYgPSBTdHJpbmcoZi5hdHRyaWJ1dGVzW25lLmZpZWxkXSA/PyAnJykudHJpbSgpLnRvVXBwZXJDYXNlKClcclxuICAgICAgICAgICAgICBpZiAobmUudmFsdWVzLnNvbWUoKHg6IHN0cmluZykgPT4gU3RyaW5nKHgpLnRyaW0oKS50b1VwcGVyQ2FzZSgpID09PSB2KSkgcm93Ll9fbm9Cb29tID0gdHJ1ZVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHJldHVybiByb3dcclxuICAgICAgICAgIH0pXHJcbiAgICAgICAgbm90ZXMucHVzaChgJHtsYWJlbH06ICR7cm93cy5sZW5ndGh9IHBvaW50IGZlYXR1cmVzIGxvYWRlZCAoYnVmZmVyICR7bGMuYnVmZmVyTSA/PyBkZWZhdWx0QnVmZmVyfSBtKWApXHJcbiAgICAgICAgcmV0dXJuIHJvd3NcclxuICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgIG5vdGVzLnB1c2goYCR7bGFiZWx9IEZBSUxFRDogJHtTdHJpbmcoZSkuc2xpY2UoMCwgMTAwKX1gKVxyXG4gICAgICAgIHJldHVybiBbXVxyXG4gICAgICB9XHJcbiAgICB9LFxyXG4gIH0pXHJcblxyXG4gIGNvbnN0IG1ha2VXaWR0aFByb3ZpZGVyID0gKCkgPT4ge1xyXG4gICAgY29uc3Qgd2wgPSBwcm9wcy5jb25maWcud2lkdGhMYXllclxyXG4gICAgaWYgKCF3bCB8fCAhd2wudXJsKSByZXR1cm4gbnVsbFxyXG4gICAgY29uc3QgZmwgPSBuZXcgRmVhdHVyZUxheWVyKHsgdXJsOiB3bC51cmwgfSlcclxuICAgIHJldHVybiBhc3luYyAoZW52OiB7IHhtaW46IG51bWJlciwgeW1pbjogbnVtYmVyLCB4bWF4OiBudW1iZXIsIHltYXg6IG51bWJlciB9KSA9PiB7XHJcbiAgICAgIGNvbnN0IHEgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgICAgIHEud2hlcmUgPSB3bC53aGVyZSB8fCAnMT0xJ1xyXG4gICAgICBxLmdlb21ldHJ5ID0geyB0eXBlOiAnZXh0ZW50JywgLi4uZW52LCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSB9IGFzIGFueVxyXG4gICAgICBxLnNwYXRpYWxSZWxhdGlvbnNoaXAgPSAnaW50ZXJzZWN0cydcclxuICAgICAgcS5vdXRGaWVsZHMgPSBbd2wud2lkdGhGaWVsZF1cclxuICAgICAgcS5yZXR1cm5HZW9tZXRyeSA9IHRydWVcclxuICAgICAgcS5vdXRTcGF0aWFsUmVmZXJlbmNlID0geyB3a2lkOiA0MzI2IH0gYXMgYW55XHJcbiAgICAgIGNvbnN0IGZzID0gYXdhaXQgZmwucXVlcnlGZWF0dXJlcyhxKVxyXG4gICAgICBjb25zdCBtaWRzOiBBcnJheTx7IGxhdDogbnVtYmVyLCBsb246IG51bWJlciwgd2lkdGg6IG51bWJlciB9PiA9IFtdXHJcbiAgICAgIGZvciAoY29uc3QgZiBvZiBmcy5mZWF0dXJlcykge1xyXG4gICAgICAgIGNvbnN0IGcgPSBmLmdlb21ldHJ5IGFzIF9fZXNyaS5Qb2x5bGluZVxyXG4gICAgICAgIGlmIChnICYmIGcucGF0aHMgJiYgZy5wYXRocy5sZW5ndGgpIHtcclxuICAgICAgICAgIGNvbnN0IHAgPSBnLnBhdGhzWzBdXHJcbiAgICAgICAgICBjb25zdCBtID0gcFtNYXRoLmZsb29yKHAubGVuZ3RoIC8gMildXHJcbiAgICAgICAgICBtaWRzLnB1c2goeyBsYXQ6IG1bMV0sIGxvbjogbVswXSwgd2lkdGg6IGYuYXR0cmlidXRlc1t3bC53aWR0aEZpZWxkXSB8fCAwIH0pXHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICAgIHJldHVybiBtaWRzXHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyAtLS0tIGRyYXdpbmcgLS0tLVxyXG4gIGNvbnN0IGRyYXcgPSAodmlldzogX19lc3JpLk1hcFZpZXcsIHJlczogYW55LCBzcGlsbDogeyBsYXQ6IG51bWJlciwgbG9uOiBudW1iZXIgfSkgPT4ge1xyXG4gICAgY29uc3QgbGF5ZXIgPSBlbnN1cmVMYXllcih2aWV3KVxyXG4gICAgbGF5ZXIucmVtb3ZlQWxsKClcclxuXHJcbiAgICAvLyBzcGlsbCBwb2ludFxyXG4gICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgZ2VvbWV0cnk6IG5ldyBQb2ludCh7IGxhdGl0dWRlOiBzcGlsbC5sYXQsIGxvbmdpdHVkZTogc3BpbGwubG9uIH0pLFxyXG4gICAgICBzeW1ib2w6IHtcclxuICAgICAgICB0eXBlOiAnc2ltcGxlLW1hcmtlcicsIHN0eWxlOiAneCcsIHNpemU6IDE0LFxyXG4gICAgICAgIG91dGxpbmU6IHsgY29sb3I6ICcjMDAwJywgd2lkdGg6IDMgfSxcclxuICAgICAgfSBhcyBhbnksXHJcbiAgICAgIHBvcHVwVGVtcGxhdGU6IHsgdGl0bGU6ICdTcGlsbCBwb2ludCcsIGNvbnRlbnQ6IGAke3NwaWxsLmxhdC50b0ZpeGVkKDUpfSwgJHtzcGlsbC5sb24udG9GaXhlZCg1KX1gIH0gYXMgYW55LFxyXG4gICAgfSkpXHJcblxyXG4gICAgLy8gdHJhY2UgcG9seWxpbmUsIHNwbGl0IGludG8gRVRBIGNvbG9yIGJhbmRzXHJcbiAgICBjb25zdCByb3dzOiBhbnlbXSA9IHJlcy50cmFjZVxyXG4gICAgbGV0IGJhbmRTdGFydCA9IDBcclxuICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IHJvd3MubGVuZ3RoOyBpKyspIHtcclxuICAgICAgY29uc3QgZG9uZSA9IGkgPT09IHJvd3MubGVuZ3RoXHJcbiAgICAgIGNvbnN0IGJhbmRDaGFuZ2VkID0gIWRvbmUgJiYgYmFuZENvbG9yKHJvd3NbaV0uY3VtX3RpbWUpICE9PSBiYW5kQ29sb3Iocm93c1tiYW5kU3RhcnRdLmN1bV90aW1lKVxyXG4gICAgICBpZiAoZG9uZSB8fCBiYW5kQ2hhbmdlZCkge1xyXG4gICAgICAgIGNvbnN0IHNlZyA9IHJvd3Muc2xpY2UoYmFuZFN0YXJ0LCBNYXRoLm1pbihpICsgMSwgcm93cy5sZW5ndGgpKVxyXG4gICAgICAgIGxheWVyLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgICBnZW9tZXRyeTogbmV3IFBvbHlsaW5lKHsgcGF0aHM6IFtzZWcubWFwKChyKSA9PiBbci5sb24sIHIubGF0XSldIGFzIGFueSwgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH0gYXMgYW55IH0pLFxyXG4gICAgICAgICAgc3ltYm9sOiB7IHR5cGU6ICdzaW1wbGUtbGluZScsIGNvbG9yOiBiYW5kQ29sb3Iocm93c1tiYW5kU3RhcnRdLmN1bV90aW1lKSwgd2lkdGg6IDQgfSBhcyBhbnksXHJcbiAgICAgICAgfSkpXHJcbiAgICAgICAgYmFuZFN0YXJ0ID0gaVxyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gSm9ic29uIHVuY2VydGFpbnR5IGJhbmRzOiB0cmFuc2x1Y2VudCB1bmRlcmxheSBmcm9tIGJ1bGsgKHBlYWspIHBvc2l0aW9uXHJcbiAgICAvLyB0byBmYXJ0aGVzdCBjcmVkaWJsZSAoOTklIGxlYWRpbmcpIHBvc2l0aW9uIGF0IGVhY2ggaG91clxyXG4gICAgZm9yIChjb25zdCBoIG9mIHJlcy5ob3VybHkpIHtcclxuICAgICAgaWYgKCFoLmJhbmQpIGNvbnRpbnVlXHJcbiAgICAgIGNvbnN0IGkwID0gTWF0aC5taW4oaC5iYW5kLnBlYWsuaSwgaC5iYW5kLmZhc3Rlc3QuaSlcclxuICAgICAgY29uc3QgaTEgPSBNYXRoLm1heChoLmJhbmQucGVhay5pLCBoLmJhbmQuZmFzdGVzdC5pKVxyXG4gICAgICBpZiAoaTEgPD0gaTApIGNvbnRpbnVlXHJcbiAgICAgIGNvbnN0IHNlZyA9IHJvd3Muc2xpY2UoaTAsIGkxICsgMSlcclxuICAgICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgICBnZW9tZXRyeTogbmV3IFBvbHlsaW5lKHsgcGF0aHM6IFtzZWcubWFwKChyOiBhbnkpID0+IFtyLmxvbiwgci5sYXRdKV0gYXMgYW55LCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSBhcyBhbnkgfSksXHJcbiAgICAgICAgc3ltYm9sOiB7IHR5cGU6ICdzaW1wbGUtbGluZScsIGNvbG9yOiBbLi4uaGV4VG9SZ2IoYmFuZENvbG9yKGguaG91cikpLCAwLjI4XSwgd2lkdGg6IDE0LCBjYXA6ICdyb3VuZCcgfSBhcyBhbnksXHJcbiAgICAgIH0pKVxyXG4gICAgfVxyXG4gICAgLy8gaG91cmx5IG1hcmtlcnMgKyBsYWJlbHNcclxuICAgIGZvciAoY29uc3QgaCBvZiByZXMuaG91cmx5KSB7XHJcbiAgICAgIGxheWVyLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBQb2ludCh7IGxhdGl0dWRlOiBoLmxhdCwgbG9uZ2l0dWRlOiBoLmxvbiB9KSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICdzaW1wbGUtbWFya2VyJywgc2l6ZTogNywgY29sb3I6IGJhbmRDb2xvcihoLmhvdXIpLFxyXG4gICAgICAgICAgb3V0bGluZTogeyBjb2xvcjogJyNmZmYnLCB3aWR0aDogMSB9LFxyXG4gICAgICAgIH0gYXMgYW55LFxyXG4gICAgICAgIHBvcHVwVGVtcGxhdGU6IHtcclxuICAgICAgICAgIHRpdGxlOiBgSG91ciAke2guaG91cn1gLFxyXG4gICAgICAgICAgY29udGVudDogYCR7aC5jdW1fZGlzdF9rbS50b0ZpeGVkKDEpfSBrbSBkb3duc3RyZWFtIMK3ICR7aC52ZWxvY2l0eV9tcGgudG9GaXhlZCgxKX0gbXBoYCxcclxuICAgICAgICB9IGFzIGFueSxcclxuICAgICAgfSkpXHJcbiAgICAgIGxheWVyLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBQb2ludCh7IGxhdGl0dWRlOiBoLmxhdCwgbG9uZ2l0dWRlOiBoLmxvbiB9KSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICd0ZXh0JyxcclxuICAgICAgICAgIHRleHQ6IGAke2guaG91cn0gaHJgLFxyXG4gICAgICAgICAgY29sb3I6IGJhbmRDb2xvcihoLmhvdXIpLFxyXG4gICAgICAgICAgaGFsb0NvbG9yOiAnI2ZmZmZmZicsXHJcbiAgICAgICAgICBoYWxvU2l6ZTogMS41LFxyXG4gICAgICAgICAgeW9mZnNldDogOSxcclxuICAgICAgICAgIGZvbnQ6IHsgc2l6ZTogMTAsIHdlaWdodDogJ2JvbGQnLCBmYW1pbHk6ICdzYW5zLXNlcmlmJyB9LFxyXG4gICAgICAgIH0gYXMgYW55LFxyXG4gICAgICB9KSlcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8vIC0tLS0gbmVhcmVzdCByZXNwb25zZSBhc3NldHMgKGJvb20vc2tpbW1lcnMvc3RvcmFnZSkgLS0tLVxyXG4gIGNvbnN0IGRyYXdBc3NldHMgPSAodmlldzogX19lc3JpLk1hcFZpZXcsIHJvd3M6IEFzc2V0Um93W10pID0+IHtcclxuICAgIGNvbnN0IGxheWVyID0gZW5zdXJlTGF5ZXIodmlldylcclxuICAgIGZvciAoY29uc3QgciBvZiByb3dzKSB7XHJcbiAgICAgIGxheWVyLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBQb2ludCh7IGxhdGl0dWRlOiByLmxhdCwgbG9uZ2l0dWRlOiByLmxvbiB9KSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICdzaW1wbGUtbWFya2VyJywgc3R5bGU6ICdkaWFtb25kJywgc2l6ZTogMTEsIGNvbG9yOiAnI2Y1YTYyMycsXHJcbiAgICAgICAgICBvdXRsaW5lOiB7IGNvbG9yOiAnIzAwMCcsIHdpZHRoOiAxLjUgfSxcclxuICAgICAgICB9IGFzIGFueSxcclxuICAgICAgICBwb3B1cFRlbXBsYXRlOiB7XHJcbiAgICAgICAgICB0aXRsZTogci5sYWJlbCxcclxuICAgICAgICAgIGNvbnRlbnQ6IGAke3IubmFtZX08YnI+JHtyLmxvY2F0aW9uIHx8ICcnfWAgK1xyXG4gICAgICAgICAgICBgPGJyPkJvb20gJHtyLmJvb21fZnQudG9Mb2NhbGVTdHJpbmcoKX0gZnQgwrcgJHtyLnNraW1tZXJzfSBkcnVtIHNraW1tZXIocykgwrcgc3RvcmFnZSAke01hdGgucm91bmQoci5zdG9yYWdlX2JibCl9IGJibGAgK1xyXG4gICAgICAgICAgICBgPGJyPiR7Zm10TWkoci5kaXN0X2ttKX0gc3RyYWlnaHQtbGluZSBmcm9tIHNwaWxsIHBvaW50YCArXHJcbiAgICAgICAgICAgIChyLnN0YXR1cyA/IGA8YnI+U3RhdHVzOiAke3Iuc3RhdHVzfWAgOiAnJyksXHJcbiAgICAgICAgfSBhcyBhbnksXHJcbiAgICAgIH0pKVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgY29uc3QgbG9hZEFzc2V0cyA9IChsYXQ6IG51bWJlciwgbG9uOiBudW1iZXIpID0+IHtcclxuICAgIGNvbnN0IGFjID0gcHJvcHMuY29uZmlnLmFzc2V0TGF5ZXIgYXMgYW55XHJcbiAgICBpZiAoIWFjPy51cmwpIHJldHVyblxyXG4gICAgY29uc3QgYyA9IGNhY2hlUmVmLmN1cnJlbnRcclxuICAgIGZldGNoTmVhcmVzdEFzc2V0cyhhYy5hc011dGFibGU/Lih7IGRlZXA6IHRydWUgfSkgPz8gYWMsIHsgbGF0LCBsb24gfSkudGhlbigocm93cykgPT4ge1xyXG4gICAgICBpZiAoY2FjaGVSZWYuY3VycmVudCAhPT0gYyB8fCAham12KSByZXR1cm4gLy8gc3VwZXJzZWRlZCBieSBhIG5ld2VyIHJ1blxyXG4gICAgICBpZiAoYykgYy5hc3NldHMgPSByb3dzXHJcbiAgICAgIHNldEFzc2V0cyhyb3dzKVxyXG4gICAgICBkcmF3QXNzZXRzKGptdi52aWV3IGFzIF9fZXNyaS5NYXBWaWV3LCByb3dzKVxyXG4gICAgICBzZXREaWFnKChkKSA9PiBbLi4uZCwgYFJlc3BvbnNlIGFzc2V0czogJHtyb3dzLmxlbmd0aH0gbmVhcmVzdCBvaWwtc3BpbGwgYXNzZXQocykgbG9hZGVkLmBdKVxyXG4gICAgfSkuY2F0Y2goKGUpID0+IHtcclxuICAgICAgaWYgKGNhY2hlUmVmLmN1cnJlbnQgIT09IGMpIHJldHVyblxyXG4gICAgICBzZXREaWFnKChkKSA9PiBbLi4uZCwgYEFzc2V0IGxheWVyIEZBSUxFRDogJHtTdHJpbmcoZSkuc2xpY2UoMCwgMTAwKX1gXSlcclxuICAgIH0pXHJcbiAgfVxyXG5cclxuICAvLyAtLS0tIG9wZW4td2F0ZXIgZHJhd2luZyAoZW5naW5lIHYxLjc6IGxha2VzL3Jlc2Vydm9pcnMsIEdOT01FLWNsYXNzKSAtLS0tXHJcbiAgY29uc3Qgb3dIdWxsSG91cnMgPSAob3c6IGFueSk6IG51bWJlcltdID0+IHtcclxuICAgIGNvbnN0IGF2YWlsID0gb3cuaG91cmx5Lm1hcCgoaDogYW55KSA9PiBoLmhvdXIpXHJcbiAgICBjb25zdCB3YW50ID0gWzMsIDYsIDEyLCBvdy5kdXJhdGlvbl9ocl0uZmlsdGVyKChoKSA9PiBhdmFpbC5pbmNsdWRlcyhoKSlcclxuICAgIGlmICghd2FudC5sZW5ndGggJiYgYXZhaWwubGVuZ3RoKSB3YW50LnB1c2goYXZhaWxbYXZhaWwubGVuZ3RoIC0gMV0pXHJcbiAgICByZXR1cm4gd2FudFxyXG4gIH1cclxuXHJcbiAgY29uc3QgZHJhd09wZW5XYXRlciA9ICh2aWV3OiBfX2VzcmkuTWFwVmlldywgb3c6IGFueSwgYXBwZW5kID0gZmFsc2UpID0+IHtcclxuICAgIGNvbnN0IGxheWVyID0gZW5zdXJlTGF5ZXIodmlldylcclxuICAgIGlmICghYXBwZW5kKSBsYXllci5yZW1vdmVBbGwoKVxyXG4gICAgY29uc3QgYWJzSHIgPSAoaDogbnVtYmVyKSA9PiAob3cuc3RhcnRfb2Zmc2V0X2hyIHx8IDApICsgaFxyXG4gICAgLy8gbWluaW11bS1yZWdyZXQgZW52ZWxvcGUgKGZpbmFsIHVuY2VydGFpbnR5IGh1bGwpIHVuZGVyIGV2ZXJ5dGhpbmdcclxuICAgIGNvbnN0IGxhc3RVID0gb3cudW5jZXJ0YWludHlfaG91cmx5W293LnVuY2VydGFpbnR5X2hvdXJseS5sZW5ndGggLSAxXVxyXG4gICAgaWYgKGxhc3RVPy5odWxsKSB7XHJcbiAgICAgIGxheWVyLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgZ2VvbWV0cnk6IHsgdHlwZTogJ3BvbHlnb24nLCByaW5nczogW2xhc3RVLmh1bGxdLCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSB9IGFzIGFueSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICdzaW1wbGUtZmlsbCcsIGNvbG9yOiBbMTIwLCAxMjAsIDEyMCwgMC4wOF0sXHJcbiAgICAgICAgICBvdXRsaW5lOiB7IGNvbG9yOiBbOTAsIDkwLCA5MCwgMC44XSwgd2lkdGg6IDEuNSwgc3R5bGU6ICdkYXNoJyB9LFxyXG4gICAgICAgIH0gYXMgYW55LFxyXG4gICAgICAgIHBvcHVwVGVtcGxhdGU6IHtcclxuICAgICAgICAgIHRpdGxlOiAnVW5jZXJ0YWludHkgZW52ZWxvcGUnLFxyXG4gICAgICAgICAgY29udGVudDogYE1pbmltdW0tcmVncmV0IGZvb3RwcmludCBhdCBob3VyICR7bGFzdFUuaG91cn0g4oCUIHBsYW4gdG8gdGhpcyBvdXRsaW5lLCBub3QgdGhlIGJlc3QgZ3Vlc3MuYCxcclxuICAgICAgICB9IGFzIGFueSxcclxuICAgICAgfSkpXHJcbiAgICB9XHJcbiAgICAvLyBiZXN0LWd1ZXNzIGh1bGxzLCBsYXRlc3QgZmlyc3Qgc28gZWFybHkgKHNtYWxsKSBodWxscyBzdGF5IG9uIHRvcFxyXG4gICAgY29uc3QgaHJzID0gb3dIdWxsSG91cnMob3cpXHJcbiAgICBmb3IgKGNvbnN0IGhyIG9mIFsuLi5ocnNdLnJldmVyc2UoKSkge1xyXG4gICAgICBjb25zdCBoID0gb3cuaG91cmx5LmZpbmQoKHg6IGFueSkgPT4geC5ob3VyID09PSBocilcclxuICAgICAgaWYgKCFoPy5odWxsKSBjb250aW51ZVxyXG4gICAgICBjb25zdCBjID0gYmFuZENvbG9yKGFic0hyKGhyKSlcclxuICAgICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgICBnZW9tZXRyeTogeyB0eXBlOiAncG9seWdvbicsIHJpbmdzOiBbaC5odWxsXSwgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH0gfSBhcyBhbnksXHJcbiAgICAgICAgc3ltYm9sOiB7IHR5cGU6ICdzaW1wbGUtZmlsbCcsIGNvbG9yOiBbLi4uaGV4VG9SZ2IoYyksIDAuMTVdLCBvdXRsaW5lOiB7IGNvbG9yOiBjLCB3aWR0aDogMiB9IH0gYXMgYW55LFxyXG4gICAgICAgIHBvcHVwVGVtcGxhdGU6IHtcclxuICAgICAgICAgIHRpdGxlOiBgSG91ciAke2Fic0hyKGhyKX0ke293LnN0YXJ0X29mZnNldF9ociA/ICcgKGFic29sdXRlIGZyb20gc3BpbGwpJyA6ICcnfWAsXHJcbiAgICAgICAgICBjb250ZW50OiBgQmVzdC1ndWVzcyBwbHVtZSBmb290cHJpbnQgwrcgJHtoLmJlYWNoZWRfY291bnR9LyR7b3cuc3RhdHMubl9wYXJ0aWNsZXN9IHBhcnRpY2xlcyBhc2hvcmVgXHJcbiAgICAgICAgICAgICsgKGguZXhpdGVkX2NvdW50ID8gYCDCtyAke2guZXhpdGVkX2NvdW50fSBsZWZ0IHRoZSBtb2RlbGVkIGFyZWEgKHBhc3QgdGhlIGludGVybmF0aW9uYWwvZGF0YSBib3VuZGFyeSlgIDogJycpLFxyXG4gICAgICAgIH0gYXMgYW55LFxyXG4gICAgICB9KSlcclxuICAgIH1cclxuICAgIC8vIGNlbnRyb2lkIGRyaWZ0IHRyYWNrICsgbGFiZWxzIGF0IGRyYXduIGh1bGxzXHJcbiAgICBpZiAob3cuaG91cmx5Lmxlbmd0aCA+IDEpIHtcclxuICAgICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgICBnZW9tZXRyeTogbmV3IFBvbHlsaW5lKHtcclxuICAgICAgICAgIHBhdGhzOiBbb3cuaG91cmx5Lm1hcCgoaDogYW55KSA9PiBbaC5jZW50cm9pZC5sb24sIGguY2VudHJvaWQubGF0XSldIGFzIGFueSxcclxuICAgICAgICAgIHNwYXRpYWxSZWZlcmVuY2U6IHsgd2tpZDogNDMyNiB9IGFzIGFueSxcclxuICAgICAgICB9KSxcclxuICAgICAgICBzeW1ib2w6IHsgdHlwZTogJ3NpbXBsZS1saW5lJywgY29sb3I6IFs0MCwgNDAsIDQwLCAwLjldLCB3aWR0aDogMiwgc3R5bGU6ICdzaG9ydC1kb3QnIH0gYXMgYW55LFxyXG4gICAgICB9KSlcclxuICAgICAgZm9yIChjb25zdCBociBvZiBocnMpIHtcclxuICAgICAgICBjb25zdCBoID0gb3cuaG91cmx5LmZpbmQoKHg6IGFueSkgPT4geC5ob3VyID09PSBocilcclxuICAgICAgICBpZiAoIWgpIGNvbnRpbnVlXHJcbiAgICAgICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgICAgIGdlb21ldHJ5OiBuZXcgUG9pbnQoeyBsYXRpdHVkZTogaC5jZW50cm9pZC5sYXQsIGxvbmdpdHVkZTogaC5jZW50cm9pZC5sb24gfSksXHJcbiAgICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgICAgdHlwZTogJ3RleHQnLCB0ZXh0OiBgJHthYnNIcihocil9IGhyYCwgY29sb3I6IGJhbmRDb2xvcihhYnNIcihocikpLFxyXG4gICAgICAgICAgICBoYWxvQ29sb3I6ICcjZmZmZmZmJywgaGFsb1NpemU6IDEuNSwgeW9mZnNldDogOCxcclxuICAgICAgICAgICAgZm9udDogeyBzaXplOiAxMCwgd2VpZ2h0OiAnYm9sZCcsIGZhbWlseTogJ3NhbnMtc2VyaWYnIH0sXHJcbiAgICAgICAgICB9IGFzIGFueSxcclxuICAgICAgICB9KSlcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgLy8gc2hvcmVsaW5lIGltcGFjdHMg4oCUIHRoZSBhY3Rpb25hYmxlIG91dHB1dFxyXG4gICAgZm9yIChjb25zdCBzIG9mIG93LnNob3JlX2ltcGFjdHMpIHtcclxuICAgICAgY29uc3QgYyA9IGJhbmRDb2xvcihzLmZpcnN0X2Fic19ociA/PyBzLmZpcnN0X2hyKVxyXG4gICAgICBsYXllci5hZGQobmV3IEdyYXBoaWMoe1xyXG4gICAgICAgIGdlb21ldHJ5OiBuZXcgUG9seWxpbmUoeyBwYXRoczogW3MubGluZV0gYXMgYW55LCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSBhcyBhbnkgfSksXHJcbiAgICAgICAgc3ltYm9sOiB7IHR5cGU6ICdzaW1wbGUtbGluZScsIGNvbG9yOiBjLCB3aWR0aDogNiwgY2FwOiAncm91bmQnIH0gYXMgYW55LFxyXG4gICAgICAgIHBvcHVwVGVtcGxhdGU6IHtcclxuICAgICAgICAgIHRpdGxlOiBgU2hvcmVsaW5lIGltcGFjdCDigJQgZmlyc3QgYXJyaXZhbCB+JHtzLmZpcnN0X2Fic19ociA/PyBzLmZpcnN0X2hyfSBocmAsXHJcbiAgICAgICAgICBjb250ZW50OiBgJHtzLnNoYXJlX3BjdH0lIG9mIHNwaWxsICgke3MuY291bnR9IHBhcnRpY2xlcykgwrcgbWVkaWFuIGFycml2YWwgJHtzLm1lZGlhbl9ocn0gaHIgwrcgYCArXHJcbiAgICAgICAgICAgIGAkeyhzLmxlbmd0aF9tIC8gMTAwMCkudG9GaXhlZCgxKX0ga20gb2Ygc2hvcmVgICtcclxuICAgICAgICAgICAgKHMuYm9vbSA/IGAgwrcgcHJvdGVjdGl2ZSBib29tIH4ke3MuYm9vbS5ib29tX2Z0LnRvTG9jYWxlU3RyaW5nKCl9IGZ0ICgke3MuYm9vbS5hbmNob3JzfSBhbmNob3Igc2V0cylgIDogJycpLFxyXG4gICAgICAgIH0gYXMgYW55LFxyXG4gICAgICB9KSlcclxuICAgIH1cclxuICAgIC8vIGVudHJ5L3NwaWxsIHBvaW50XHJcbiAgICBsYXllci5hZGQobmV3IEdyYXBoaWMoe1xyXG4gICAgICBnZW9tZXRyeTogbmV3IFBvaW50KHsgbGF0aXR1ZGU6IG93LnNwaWxsX3BvaW50LmxhdCwgbG9uZ2l0dWRlOiBvdy5zcGlsbF9wb2ludC5sb24gfSksXHJcbiAgICAgIHN5bWJvbDogeyB0eXBlOiAnc2ltcGxlLW1hcmtlcicsIHN0eWxlOiAneCcsIHNpemU6IDE0LCBvdXRsaW5lOiB7IGNvbG9yOiAnIzAwMCcsIHdpZHRoOiAzIH0gfSBhcyBhbnksXHJcbiAgICAgIHBvcHVwVGVtcGxhdGU6IHtcclxuICAgICAgICB0aXRsZTogYXBwZW5kID8gJ1dhdGVyIGVudHJ5IHBvaW50JyA6ICdTcGlsbCBwb2ludCcsXHJcbiAgICAgICAgY29udGVudDogYCR7b3cuc3BpbGxfcG9pbnQubGF0LnRvRml4ZWQoNSl9LCAke293LnNwaWxsX3BvaW50Lmxvbi50b0ZpeGVkKDUpfWAgK1xyXG4gICAgICAgICAgKG93LnN0YXJ0X29mZnNldF9ociA/IGAgwrcgcml2ZXIgcGx1bWUgYXJyaXZlcyB+JHtvdy5zdGFydF9vZmZzZXRfaHJ9IGhyYCA6ICcnKSxcclxuICAgICAgfSBhcyBhbnksXHJcbiAgICB9KSlcclxuICB9XHJcblxyXG4gIGNvbnN0IG93Q29uZmlnID0gKCkgPT4gKHtcclxuICAgIHZlcmJvc2U6IGZhbHNlLFxyXG4gICAgb3BlbldhdGVyOiAocHJvcHMuY29uZmlnLm9wZW5XYXRlciBhcyBhbnkpPy5hc011dGFibGU/Lih7IGRlZXA6IHRydWUgfSkgPz8gcHJvcHMuY29uZmlnLm9wZW5XYXRlciA/PyB7fSxcclxuICB9KVxyXG5cclxuICAvLyByZXNlcnZvaXIgY29udGludWF0aW9uOiByaXZlciB0cmFjZSBlbmRlZCBpbiBhIGxha2Ug4oaSIGtlZXAgZ29pbmcgYXMgb3BlbiB3YXRlclxyXG4gIGNvbnN0IGNvbnRpbnVhdGlvbkZvciA9IGFzeW5jIChyZXM6IGFueSk6IFByb21pc2U8YW55PiA9PiB7XHJcbiAgICBjb25zdCBzcCA9IHJlcy5pbXBvdW5kX3N0b3BfcG9pbnQgfHwgcmVzLmNvYXN0YWxfc3RvcF9wb2ludFxyXG4gICAgY29uc3Qga2V5ID0gYCR7c3AubGF0LnRvRml4ZWQoNCl9LCR7c3AubG9uLnRvRml4ZWQoNCl9YFxyXG4gICAgaWYgKCFvd0NvbnRSZWYuY3VycmVudCB8fCBvd0NvbnRSZWYuY3VycmVudC5rZXkgIT09IGtleSkge1xyXG4gICAgICAvLyByZXVzZSB0aGUgcml2ZXIgcnVuJ3MgYWxyZWFkeS1mZXRjaGVkIHNpdGUgZmVhdHVyZXMgKG5vIHNlY29uZCBsYXllciBxdWVyeSlcclxuICAgICAgY29uc3QgY2FjaGVkUHJvdmlkZXJzID0gKGNhY2hlUmVmLmN1cnJlbnQ/LmRhdGE/LnNpdGVTZXRzIHx8IFtdKS5tYXAoKHM6IGFueSkgPT4gKHtcclxuICAgICAgICBuYW1lOiBzLm5hbWUsIGJ1ZmZlcl9tOiBzLmJ1ZmZlcl9tLCBmZXRjaDogYXN5bmMgKCkgPT4gcy5mZWF0cyxcclxuICAgICAgfSkpXHJcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBmZXRjaE9wZW5XYXRlckRhdGEoXHJcbiAgICAgICAgc3AubGF0LCBzcC5sb24sIHsgLi4ub3dDb25maWcoKSwgc2l0ZVByb3ZpZGVyczogY2FjaGVkUHJvdmlkZXJzIH0sXHJcbiAgICAgICAgKHJlcy50ZXJtaW5hbF93YXRlcmJvZHkgYXMgYW55KSB8fCBudWxsLCBzcC5ldGFfaHIpXHJcbiAgICAgIG93Q29udFJlZi5jdXJyZW50ID0geyBrZXksIGRhdGEgfVxyXG4gICAgfVxyXG4gICAgY29uc3Qgb3cgPSBjb21wdXRlT3BlbldhdGVyKHJlYmFzZU9wZW5XYXRlckRhdGEob3dDb250UmVmLmN1cnJlbnQuZGF0YSwgc3AuZXRhX2hyKSwgb3dDb25maWcoKSlcclxuICAgIG93LmNvbnRpbnVhdGlvbl9vZiA9IHsgcml2ZXI6IHJlcy5yaXZlcl9uYW1lLCBlbnRlcmVkOiBzcC5uYW1lLCByaXZlcl9ldGFfaHI6IHNwLmV0YV9ociB9XHJcbiAgICBvdy53YXJuaW5ncy51bnNoaWZ0KFxyXG4gICAgICBgQ29udGludWF0aW9uOiByaXZlciBwbHVtZSBlbnRlcnMgJHtzcC5uYW1lfSBhdCB+JHtzcC5ldGFfaHJ9IGgg4oCUIG9wZW4td2F0ZXIgaG91cnMgYXJlIEFCU09MVVRFIGZyb20gdGhlIHNwaWxsLmApXHJcbiAgICByZXR1cm4gb3dcclxuICB9XHJcblxyXG4gIC8vIC0tLS0gbW9kZWwgY29uZmlnICsgZXF1aXBtZW50ICsgY29tcHV0ZS9yZW5kZXIgKHB1cmUsIHJldXNhYmxlIG9uIGNhY2hlZCBkYXRhKSAtLS0tXHJcbiAgY29uc3QgbW9kZWxDZmcgPSAoc2Y6IG51bWJlcikgPT4gKHtcclxuICAgIHNhZmV0eUZhY3Rvcjogc2YsXHJcbiAgICB0aW1pbmdNb2RlbDogcHJvcHMuY29uZmlnLnRpbWluZ01vZGVsID8/ICdoeWRyYXVsaWMnLFxyXG4gICAgbWluU3RyZWFtT3JkZXI6IHByb3BzLmNvbmZpZy5taW5TdHJlYW1PcmRlciA/PyA0LFxyXG4gICAgbWF4SG91cnM6IHByb3BzLmNvbmZpZy5tYXhIb3VycyA/PyAyNCxcclxuICAgIG1heERpc3RhbmNlS206IHByb3BzLmNvbmZpZy5tYXhEaXN0YW5jZUttID8/IDMwMCxcclxuICAgIC8vIENhbmFkaWFuIGNvcnJpZG9yIGZpbGVzIChlbmdpbmUgdjEuNikg4oCUIFVSTHMgb3IgaW5saW5lIGRvY3NcclxuICAgIGNvcnJpZG9yczogKHByb3BzLmNvbmZpZy5jb3JyaWRvcnMgYXMgYW55KT8uYXNNdXRhYmxlPy4oeyBkZWVwOiB0cnVlIH0pID8/IHByb3BzLmNvbmZpZy5jb3JyaWRvcnMgPz8gW10sXHJcbiAgICB2ZXJib3NlOiBmYWxzZSxcclxuICB9KVxyXG5cclxuICBjb25zdCBhcHBseUVxdWlwbWVudCA9IChyZXM6IGFueSwgZHJhd246IE1hcDxzdHJpbmcsIG51bWJlcj4pID0+IHtcclxuICAgIGNvbnN0IGVxID0gcHJvcHMuY29uZmlnLmVxdWlwbWVudFxyXG4gICAgaWYgKGVxPy5lbmFibGVkID09PSBmYWxzZSkgcmV0dXJuXHJcbiAgICBjb25zdCBydWxlcyA9IHtcclxuICAgICAgZW50cmFpbm1lbnRNczogZXE/LmVudHJhaW5tZW50TXMgPz8gMC4zNSxcclxuICAgICAgYW5jaG9yU3BhY2luZ0Z0OiBlcT8uYW5jaG9yU3BhY2luZ0Z0ID8/IDEwMCxcclxuICAgICAgcmVzZXJ2ZVBjdDogZXE/LnJlc2VydmVQY3QgPz8gMjAsXHJcbiAgICB9XHJcbiAgICBmb3IgKGNvbnN0IHMgb2YgcmVzLnNpdGVzKSB7XHJcbiAgICAgIGlmIChzLl9fbm9Cb29tKSBjb250aW51ZSAvLyBub3RpZmljYXRpb24tb25seSBwb2ludCDigJQgbGlzdCBpdCwgbm8gYm9vbVxyXG4gICAgICBjb25zdCBrZXkgPSBub3JtR3VpZChzLkdsb2JhbElEID8/IHMuZ2xvYmFsaWQgPz8gcy5HTE9CQUxJRClcclxuICAgICAgY29uc3QgZHJhd25GdCA9IGtleSA/IGRyYXduLmdldChrZXkpIDogdW5kZWZpbmVkXHJcbiAgICAgIGlmIChkcmF3bkZ0KSB7XHJcbiAgICAgICAgY29uc3QgYm9vbUZ0ID0gTWF0aC5jZWlsKGRyYXduRnQgLyA1MCkgKiA1MFxyXG4gICAgICAgIHMuYm9vbSA9IHtcclxuICAgICAgICAgIGJvb21fZnQ6IGJvb21GdCxcclxuICAgICAgICAgIGFuY2hvcnM6IE1hdGgubWF4KDIsIE1hdGguY2VpbChib29tRnQgLyBydWxlcy5hbmNob3JTcGFjaW5nRnQpICsgMSksXHJcbiAgICAgICAgICBzb3VyY2U6ICdkcmF3bicsXHJcbiAgICAgICAgfVxyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIGNvbnN0IGVzdCA9IGVzdGltYXRlQm9vbU5lZWRzKHMucml2ZXJfd2lkdGhfbSwgcy52ZWxvY2l0eV9tcywgcnVsZXMpXHJcbiAgICAgICAgaWYgKGVzdCkgcy5ib29tID0geyAuLi5lc3QsIHNvdXJjZTogJ2VzdCcgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBjb25zdCBjb21wdXRlQW5kUmVuZGVyID0gKHNmOiBudW1iZXIsIGZyb21DYWNoZSA9IGZhbHNlKSA9PiB7XHJcbiAgICBjb25zdCBjID0gY2FjaGVSZWYuY3VycmVudFxyXG4gICAgaWYgKCFjIHx8ICFqbXYpIHJldHVyblxyXG4gICAgY29uc3QgcmVzID0gY29tcHV0ZVRyYWNlKGMuZGF0YSwgbW9kZWxDZmcoc2YpKVxyXG4gICAgYXBwbHlFcXVpcG1lbnQocmVzLCBjLmRyYXduKVxyXG4gICAgZHJhdyhqbXYudmlldyBhcyBfX2VzcmkuTWFwVmlldywgcmVzLCB7IGxhdDogYy5sYXQsIGxvbjogYy5sb24gfSlcclxuICAgIGlmIChjLmFzc2V0cykgZHJhd0Fzc2V0cyhqbXYudmlldyBhcyBfX2VzcmkuTWFwVmlldywgYy5hc3NldHMpIC8vIGRyYXcoKSB3aXBlZCB0aGUgbGF5ZXJcclxuICAgIGlmIChsYXllclJlZi5jdXJyZW50KSBsYXllclJlZi5jdXJyZW50LnZpc2libGUgPSB0cnVlXHJcbiAgICBzZXRIaWRkZW4oZmFsc2UpXHJcbiAgICBzZXRSZXN1bHQocmVzKVxyXG4gICAgYXJtTGlzdFN5bmMocmVzLnNpdGVzIHx8IFtdKVxyXG4gICAgc2V0RGlhZyhbLi4uYy5mZXRjaE5vdGVzLCBgJHtyZXMuc2l0ZXMubGVuZ3RofSBzaXRlKHMpIHdpdGhpbiBidWZmZXIgb2YgdGhlIHRyYWNlLmBdKVxyXG4gICAgc2V0U3RhdHVzKFxyXG4gICAgICBgJHtyZXMucml2ZXJfbmFtZSB8fCAnVHJhY2UnfSDigJQgJHtyZXMuZGlzdGFuY2Vfa21fMjRoLnRvRml4ZWQoMSl9IGttIGluIOKJpCAke3Byb3BzLmNvbmZpZy5tYXhIb3VycyA/PyAyNH0gaGAgK1xyXG4gICAgICAoZnJvbUNhY2hlID8gJyDCtyByZWNvbXB1dGVkIGluc3RhbnRseSBmcm9tIGNhY2hlZCBoeWRyb2xvZ3knIDogJycpLFxyXG4gICAgKVxyXG4gICAgLy8gcmVzZXJ2b2lyIGNvbnRpbnVhdGlvbiAoYXN5bmMg4oCUIHJpdmVyIHJlc3VsdCBpcyBhbHJlYWR5IG9uIHNjcmVlbilcclxuICAgIGNvbnN0IG93Q2ZnID0gKHByb3BzLmNvbmZpZy5vcGVuV2F0ZXIgYXMgYW55KSB8fCB7fVxyXG4gICAgaWYgKChyZXMuaW1wb3VuZF9zdG9wX3BvaW50IHx8IHJlcy5jb2FzdGFsX3N0b3BfcG9pbnQpICYmIChvd0NmZy5lbmFibGVkID8/IHRydWUpICYmIChvd0NmZy5jb250aW51ZUF0SW1wb3VuZG1lbnQgPz8gdHJ1ZSkpIHtcclxuICAgICAgY29udGludWF0aW9uRm9yKHJlcykudGhlbigob3cpID0+IHtcclxuICAgICAgICBpZiAoY2FjaGVSZWYuY3VycmVudCAhPT0gYykgcmV0dXJuIC8vIHN1cGVyc2VkZWQgYnkgYSBuZXdlciBydW5cclxuICAgICAgICByZXMub3Blbl93YXRlciA9IG93XHJcbiAgICAgICAgZHJhd09wZW5XYXRlcihqbXYudmlldyBhcyBfX2VzcmkuTWFwVmlldywgb3csIHRydWUpXHJcbiAgICAgICAgc2V0UmVzdWx0KHsgLi4ucmVzIH0pXHJcbiAgICAgICAgLy8gcml2ZXIgc2l0ZXMgZmlyc3Qgc28gYW4gZWFybGllciByaXZlciBFVEEgd2lucyBmb3IgZHVwbGljYXRlIHNpdGVzXHJcbiAgICAgICAgYXJtTGlzdFN5bmMoWy4uLihyZXMuc2l0ZXMgfHwgW10pLCAuLi4ob3cuc2l0ZXMgfHwgW10pXSlcclxuICAgICAgICBzZXRTdGF0dXMoKHMpID0+IGAke3N9IMK3IGNvbnRpbnVlcyBpbnRvICR7b3cud2F0ZXJib2R5Lm5hbWV9YClcclxuICAgICAgfSkuY2F0Y2goKGUpID0+IHtcclxuICAgICAgICBpZiAoY2FjaGVSZWYuY3VycmVudCAhPT0gYykgcmV0dXJuXHJcbiAgICAgICAgc2V0U3RhdHVzKChzKSA9PiBgJHtzfSDCtyBjb250aW51YXRpb24gdW5hdmFpbGFibGUgKCR7U3RyaW5nKGUpLnNsaWNlKDAsIDYwKX0pYClcclxuICAgICAgfSlcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8vIC0tLS0gcnVuIC0tLS1cclxuICAvLyB2MS4xMi4yOiB0aGUgcnVuIGlzIHNlcGFyYXRlIGZyb20gdGhlIG1hcCBjbGljayBzbyBhIGZhaWxlZCBydW4gY2FuIGJlIHJldHJpZWRcclxuICAvLyBmcm9tIHRoZSBwYW5lbCAoc2FtZSBwb2ludCkgd2l0aG91dCByZS1hcm1pbmcgdGhlIGNsaWNrXHJcbiAgY29uc3QgcnVuQXQgPSB1c2VDYWxsYmFjayhhc3luYyAobGF0OiBudW1iZXIsIGxvbjogbnVtYmVyKSA9PiB7XHJcbiAgICBpZiAoIWptdiB8fCBydW5uaW5nKSByZXR1cm5cclxuICAgIHNldFJ1bm5pbmcodHJ1ZSlcclxuICAgIHNldEZhaWxlZFBvaW50KG51bGwpXHJcbiAgICBzZXRSZXN1bHQobnVsbClcclxuICAgIHNldERpYWcoW10pXHJcbiAgICBzZXRBc3NldHMobnVsbClcclxuICAgIHNldFN0YXR1cyhgVHJhY2luZyBmcm9tICR7bGF0LnRvRml4ZWQoNCl9LCAke2xvbi50b0ZpeGVkKDQpfeKApmApXHJcbiAgICAvLyB2MS4xMi4yOiB0aGUgZW5naW5lIHJlcG9ydHMgZWFjaCBuZXR3b3JrIHBoYXNlIOKAlCBzaG93IGl0IGluc3RlYWQgb2YgYSBzaWxlbnQgc3Bpbm5lclxyXG4gICAgY29uc3Qgb25Qcm9ncmVzcyA9IChtc2c6IHN0cmluZykgPT4gc2V0U3RhdHVzKG1zZylcclxuICAgIGNvbnN0IG5vdGVzOiBzdHJpbmdbXSA9IFtdXHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBjZmcgPSBwcm9wcy5jb25maWdcclxuICAgICAgY29uc3Qgc2l0ZUxheWVycyA9IChjZmcuc2l0ZUxheWVycyB8fCBbXSkgYXMgYW55XHJcbiAgICAgIGNvbnN0IHJlY2VwdG9yTGF5ZXJzID0gKGNmZy5yZWNlcHRvckxheWVycyB8fCBbXSkgYXMgYW55XHJcbiAgICAgIGlmICghc2l0ZUxheWVycy5sZW5ndGgpIG5vdGVzLnB1c2goJ05vIHNpdGUgbGF5ZXJzIGNvbmZpZ3VyZWQg4oCUIGFkZCB0aGVtIGluIHRoZSB3aWRnZXQgc2V0dGluZ3MgKFNpdGUgbGF5ZXJzIEpTT04pLicpXHJcblxyXG4gICAgICAvLyB2MS43IGRpc3BhdGNoOiBhIGNsaWNrIGluc2lkZSBhIGxha2UvcmVzZXJ2b2lyIHJ1bnMgdGhlIG9wZW4td2F0ZXJcclxuICAgICAgLy8gcGFydGljbGUgbW9kZWwgKGRhbSB0YWlscmFjZXMgc3RpbGwgcm91dGUgdG8gdGhlIHJpdmVyKVxyXG4gICAgICBjb25zdCBkaXNwID0gYXdhaXQgcmVzb2x2ZVRyYWNlTW9kZShsYXQsIGxvbiwgeyAuLi5tb2RlbENmZygxKSwgLi4ub3dDb25maWcoKSwgb25Qcm9ncmVzcyB9KVxyXG4gICAgICBpZiAoZGlzcC5wcm9iZV9mYWlsZWQpIG5vdGVzLnB1c2goYOKaoCAke2Rpc3AucHJvYmVfZmFpbGVkfWApXHJcbiAgICAgIGlmIChkaXNwLnNvdXJjZV9ub3RlKSBub3Rlcy5wdXNoKGRpc3Auc291cmNlX25vdGUpXHJcbiAgICAgIGlmIChkaXNwLm1vZGUgPT09ICdvcGVuLXdhdGVyJykge1xyXG4gICAgICAgIHNldFN0YXR1cyhgT3BlbiB3YXRlciAoJHtkaXNwLndhdGVyYm9keS5uYW1lfSkg4oCUIHJ1bm5pbmcgd2luZC1kcmlmdCBwYXJ0aWNsZSBtb2RlbOKApmApXHJcbiAgICAgICAgY29uc3Qgb3dEYXRhID0gYXdhaXQgZmV0Y2hPcGVuV2F0ZXJEYXRhKGxhdCwgbG9uLCB7XHJcbiAgICAgICAgICAuLi5vd0NvbmZpZygpLFxyXG4gICAgICAgICAgb25Qcm9ncmVzcyxcclxuICAgICAgICAgIHNpdGVQcm92aWRlcnM6IHNpdGVMYXllcnMubWFwKChsYywgaSkgPT4gbWFrZVNpdGVQcm92aWRlcihsYywgNTAwLCBgU2l0ZSBsYXllciAke2kgKyAxfWAsIG5vdGVzKSksXHJcbiAgICAgICAgfSwgZGlzcC53YXRlcmJvZHkpXHJcbiAgICAgICAgY29uc3Qgb3dSZXMgPSBjb21wdXRlT3BlbldhdGVyKG93RGF0YSwgb3dDb25maWcoKSlcclxuICAgICAgICBjYWNoZVJlZi5jdXJyZW50ID0geyBsYXQsIGxvbiwgbW9kZTogJ29wZW4td2F0ZXInLCBvd0RhdGEsIGZldGNoTm90ZXM6IG5vdGVzLnNsaWNlKCkgfVxyXG4gICAgICAgIGRyYXdPcGVuV2F0ZXIoam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXcsIG93UmVzKVxyXG4gICAgICAgIGlmIChsYXllclJlZi5jdXJyZW50KSBsYXllclJlZi5jdXJyZW50LnZpc2libGUgPSB0cnVlXHJcbiAgICAgICAgc2V0SGlkZGVuKGZhbHNlKVxyXG4gICAgICAgIHNldFJlc3VsdChvd1JlcylcclxuICAgICAgICBhcm1MaXN0U3luYyhvd1Jlcy5zaXRlcyB8fCBbXSlcclxuICAgICAgICBzZXREaWFnKFsuLi5ub3RlcyxcclxuICAgICAgICAgIGAke293UmVzLnN0YXRzLm5fcGFydGljbGVzfSBwYXJ0aWNsZXMgwrcgJHtvd1Jlcy5ydW5SZWNvcmQuc2hvcmVsaW5lX3NlZ21lbnRzfSBzaG9yZWxpbmUgc2VnbWVudHMgwrcgJHtvd1Jlcy5zdGF0cy5jb21wdXRlX21zfSBtc2BdKVxyXG4gICAgICAgIHNldFN0YXR1cyhgJHtkaXNwLndhdGVyYm9keS5uYW1lfSDigJQgb3Blbi13YXRlciBkcmlmdCwgJHtvd1Jlcy5kdXJhdGlvbl9ocn0gaCDCtyAke293UmVzLnNob3JlX2ltcGFjdHMubGVuZ3RofSBzaG9yZWxpbmUgaW1wYWN0KHMpYClcclxuICAgICAgICBsb2FkQXNzZXRzKGxhdCwgbG9uKVxyXG4gICAgICAgIHJldHVyblxyXG4gICAgICB9XHJcblxyXG4gICAgICAvLyBmZXRjaCBldmVyeXRoaW5nIG9uY2UgKHRyYWNlLCBmbG93cywgd2lkdGhzLCBzaXRlL3JlY2VwdG9yIGZlYXR1cmVzKVxyXG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgZmV0Y2hUcmFjZURhdGEobGF0LCBsb24sIHtcclxuICAgICAgICAuLi5tb2RlbENmZyhzYWZldHkpLFxyXG4gICAgICAgIG9uUHJvZ3Jlc3MsXHJcbiAgICAgICAgd2lkdGhQcm92aWRlcjogbWFrZVdpZHRoUHJvdmlkZXIoKSxcclxuICAgICAgICBzaXRlUHJvdmlkZXJzOiBzaXRlTGF5ZXJzLm1hcCgobGMsIGkpID0+IG1ha2VTaXRlUHJvdmlkZXIobGMsIDUwMCwgYFNpdGUgbGF5ZXIgJHtpICsgMX1gLCBub3RlcykpLFxyXG4gICAgICAgIHJlY2VwdG9yUHJvdmlkZXJzOiByZWNlcHRvckxheWVycy5tYXAoKGxjLCBpKSA9PiBtYWtlU2l0ZVByb3ZpZGVyKGxjLCA4MDAsIGBSZWNlcHRvciBsYXllciAke2kgKyAxfWAsIG5vdGVzKSksXHJcbiAgICAgIH0pXHJcblxyXG4gICAgICAvLyBkcmF3biBib29tIGxpbmVzOiBwZXItc2l0ZS1sYXllciBib29tTGF5ZXIgKCsgbGVnYWN5IGdsb2JhbCBlcXVpcG1lbnQuYm9vbUxheWVyKVxyXG4gICAgICBjb25zdCBkcmF3biA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KClcclxuICAgICAgY29uc3QgZXEgPSBjZmcuZXF1aXBtZW50XHJcbiAgICAgIGlmIChlcT8uZW5hYmxlZCAhPT0gZmFsc2UpIHtcclxuICAgICAgICBjb25zdCBib29tQ2ZnczogYW55W10gPSBbXVxyXG4gICAgICAgIGZvciAoY29uc3QgbGMgb2Ygc2l0ZUxheWVycykgaWYgKGxjLmJvb21MYXllcj8udXJsKSBib29tQ2Zncy5wdXNoKGxjLmJvb21MYXllcilcclxuICAgICAgICBpZiAoZXE/LmJvb21MYXllcj8udXJsKSBib29tQ2Zncy5wdXNoKGVxLmJvb21MYXllcilcclxuICAgICAgICBjb25zdCBzZWVuID0gbmV3IFNldDxzdHJpbmc+KClcclxuICAgICAgICBmb3IgKGNvbnN0IGJjIG9mIGJvb21DZmdzKSB7XHJcbiAgICAgICAgICBjb25zdCBzaWcgPSBgJHtiYy51cmx9fCR7YmMuc2l0ZUtleUZpZWxkfWBcclxuICAgICAgICAgIGlmIChzZWVuLmhhcyhzaWcpKSBjb250aW51ZVxyXG4gICAgICAgICAgc2Vlbi5hZGQoc2lnKVxyXG4gICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgY29uc3QgbSA9IGF3YWl0IGZldGNoRHJhd25Cb29tKGJjIGFzIGFueSlcclxuICAgICAgICAgICAgbS5mb3JFYWNoKCh2LCBrKSA9PiBkcmF3bi5zZXQoaywgKGRyYXduLmdldChrKSB8fCAwKSArIHYpKVxyXG4gICAgICAgICAgICBub3Rlcy5wdXNoKGBCb29tIGxpbmVzICgke3NpZy5zcGxpdCgnLycpLnNsaWNlKC0yKVswXX0pOiBkcmF3biBmb290YWdlIGZvciAke20uc2l6ZX0gc2l0ZShzKWApXHJcbiAgICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgIG5vdGVzLnB1c2goYEJvb20gbGF5ZXIgRkFJTEVEOiAke1N0cmluZyhlKS5zbGljZSgwLCA5MCl9YClcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNhY2hlUmVmLmN1cnJlbnQgPSB7IGxhdCwgbG9uLCBkYXRhLCBkcmF3biwgZmV0Y2hOb3Rlczogbm90ZXMuc2xpY2UoKSB9XHJcbiAgICAgIGNvbXB1dGVBbmRSZW5kZXIoc2FmZXR5KVxyXG4gICAgICBsb2FkQXNzZXRzKGxhdCwgbG9uKVxyXG4gICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICBzZXRTdGF0dXMoYFRyYWNlIGZhaWxlZDogJHtTdHJpbmcoZSkuc2xpY2UoMCwgMTIwKX1gKVxyXG4gICAgICBzZXREaWFnKG5vdGVzKVxyXG4gICAgICBzZXRGYWlsZWRQb2ludCh7IGxhdCwgbG9uIH0pXHJcbiAgICB9IGZpbmFsbHkge1xyXG4gICAgICBzZXRSdW5uaW5nKGZhbHNlKVxyXG4gICAgfVxyXG4gIH0sIFtqbXYsIHJ1bm5pbmcsIHNhZmV0eSwgcHJvcHMuY29uZmlnXSlcclxuXHJcbiAgY29uc3QgYXJtQ2xpY2sgPSB1c2VDYWxsYmFjaygoKSA9PiB7XHJcbiAgICBpZiAoIWptdiB8fCBhcm1pbmcgfHwgcnVubmluZykgcmV0dXJuXHJcbiAgICBzZXRBcm1pbmcodHJ1ZSlcclxuICAgIHNldFN0YXR1cygnQ2xpY2sgdGhlIHNwaWxsIGxvY2F0aW9uIG9uIHRoZSBtYXDigKYnKVxyXG4gICAgY2xpY2tIYW5kbGVSZWYuY3VycmVudCA9IGptdi52aWV3Lm9uKCdjbGljaycsIChldnQpID0+IHtcclxuICAgICAgY2xpY2tIYW5kbGVSZWYuY3VycmVudC5yZW1vdmUoKVxyXG4gICAgICBjbGlja0hhbmRsZVJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgICBzZXRBcm1pbmcoZmFsc2UpXHJcbiAgICAgIGNvbnN0IG1wID0gZXZ0Lm1hcFBvaW50XHJcbiAgICAgIHJ1bkF0KG1wLmxhdGl0dWRlLCBtcC5sb25naXR1ZGUpXHJcbiAgICB9KVxyXG4gIH0sIFtqbXYsIGFybWluZywgcnVubmluZywgcnVuQXRdKVxyXG5cclxuICBjb25zdCBjbGVhckFsbCA9ICgpID0+IHtcclxuICAgIGlmIChjbGlja0hhbmRsZVJlZi5jdXJyZW50KSB7IGNsaWNrSGFuZGxlUmVmLmN1cnJlbnQucmVtb3ZlKCk7IGNsaWNrSGFuZGxlUmVmLmN1cnJlbnQgPSBudWxsIH1cclxuICAgIGlmIChsYXllclJlZi5jdXJyZW50KSBsYXllclJlZi5jdXJyZW50LnJlbW92ZUFsbCgpXHJcbiAgICBjbGVhckxpc3RTeW5jKClcclxuICAgIGNhY2hlUmVmLmN1cnJlbnQgPSBudWxsXHJcbiAgICBvd0NvbnRSZWYuY3VycmVudCA9IG51bGxcclxuICAgIHNldEFybWluZyhmYWxzZSlcclxuICAgIHNldEZhaWxlZFBvaW50KG51bGwpXHJcbiAgICBzZXRSZXN1bHQobnVsbClcclxuICAgIHNldERpYWcoW10pXHJcbiAgICBzZXRBc3NldHMobnVsbClcclxuICAgIHNldEhpZGRlbihmYWxzZSlcclxuICAgIHNldFN0YXR1cygnQ2xlYXJlZC4gQ2xpY2sgXCJTZXQgc3BpbGwgcG9pbnRcIiB0byBydW4gYWdhaW4uJylcclxuICB9XHJcblxyXG4gIC8vIGZ1bGwtcGFnZSBtYXA6IENTUyBtYXhpbWl6ZSBpbnN0ZWFkIG9mIHRoZSBGdWxsc2NyZWVuIEFQSSDigJQgZXZlcnl0aGluZyBzdGF5c1xyXG4gIC8vIG1vdW50ZWQgKHBsdW1lLCBwYW5lbHMsIHBvcHVwcykgYW5kIHRoaXMgZmxvYXRpbmcgcGFuZWwgcmVtYWlucyBvbiB0b3A7XHJcbiAgLy8gRXNjIG9yIHRoZSBidXR0b24gZXhpdHNcclxuICBjb25zdCBbbWF4ZWQsIHNldE1heGVkXSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IG1heGVkUmVmID0gdXNlUmVmKGZhbHNlKVxyXG4gIGNvbnN0IGVzY0hhbmRsZXJSZWYgPSB1c2VSZWY8KGU6IEtleWJvYXJkRXZlbnQpID0+IHZvaWQ+KG51bGwpXHJcbiAgY29uc3Qgc2V0TWFwTWF4aW1pemVkID0gKG9uOiBib29sZWFuKSA9PiB7XHJcbiAgICBjb25zdCBlbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTEVsZW1lbnQ+KFxyXG4gICAgICAnW2RhdGEtd2lkZ2V0aWQ9XCInICsgKHByb3BzLnVzZU1hcFdpZGdldElkcz8uWzBdIHx8ICcnKSArICdcIl0nKVxyXG4gICAgaWYgKCFlbCkgcmV0dXJuXHJcbiAgICBpZiAob24pIHtcclxuICAgICAgZWwuc3R5bGUucG9zaXRpb24gPSAnZml4ZWQnXHJcbiAgICAgIGVsLnN0eWxlLmluc2V0ID0gJzAnXHJcbiAgICAgIGVsLnN0eWxlLndpZHRoID0gJzEwMHZ3J1xyXG4gICAgICBlbC5zdHlsZS5oZWlnaHQgPSAnMTAwdmgnXHJcbiAgICAgIGVsLnN0eWxlLnpJbmRleCA9ICc5OTknXHJcbiAgICAgIGNvbnN0IGVzYyA9IChlOiBLZXlib2FyZEV2ZW50KSA9PiB7IGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIHNldE1hcE1heGltaXplZChmYWxzZSkgfVxyXG4gICAgICBlc2NIYW5kbGVyUmVmLmN1cnJlbnQgPSBlc2NcclxuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIGVzYylcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIGVsLnN0eWxlLnBvc2l0aW9uID0gJydcclxuICAgICAgZWwuc3R5bGUuaW5zZXQgPSAnJ1xyXG4gICAgICBlbC5zdHlsZS53aWR0aCA9ICcnXHJcbiAgICAgIGVsLnN0eWxlLmhlaWdodCA9ICcnXHJcbiAgICAgIGVsLnN0eWxlLnpJbmRleCA9ICcnXHJcbiAgICAgIGlmIChlc2NIYW5kbGVyUmVmLmN1cnJlbnQpIHtcclxuICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgZXNjSGFuZGxlclJlZi5jdXJyZW50KVxyXG4gICAgICAgIGVzY0hhbmRsZXJSZWYuY3VycmVudCA9IG51bGxcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgbWF4ZWRSZWYuY3VycmVudCA9IG9uXHJcbiAgICBzZXRNYXhlZChvbilcclxuICAgIHdpbmRvdy5kaXNwYXRjaEV2ZW50KG5ldyBFdmVudCgncmVzaXplJykpXHJcbiAgfVxyXG4gIGNvbnN0IHRvZ2dsZUZ1bGxNYXAgPSAoKSA9PiBzZXRNYXBNYXhpbWl6ZWQoIW1heGVkUmVmLmN1cnJlbnQpXHJcblxyXG4gIC8vIGJyaWVmaW5nIHRvZ2dsZTogaGlkZS9zaG93IHRoZSB0cmFqZWN0b3J5IGdyYXBoaWNzIFdJVEhPVVQgdG91Y2hpbmcgdGhlXHJcbiAgLy8gY2FjaGVkIHJ1biDigJQgcHJlc2VudGVyIGNhbiBmbGlwIHRoZSBtb2RlbCBvZmYgZHVyaW5nIGEgc2xpZGUgYW5kIGJhY2tcclxuICBjb25zdCB0b2dnbGVWaXNpYmxlID0gKCkgPT4ge1xyXG4gICAgaWYgKCFsYXllclJlZi5jdXJyZW50KSByZXR1cm5cclxuICAgIGNvbnN0IHYgPSAhbGF5ZXJSZWYuY3VycmVudC52aXNpYmxlXHJcbiAgICBsYXllclJlZi5jdXJyZW50LnZpc2libGUgPSB2XHJcbiAgICBzZXRIaWRkZW4oIXYpXHJcbiAgfVxyXG5cclxuICBjb25zdCBpc09wZW5XYXRlciA9IHJlc3VsdD8ubW9kZSA9PT0gJ29wZW4td2F0ZXInXHJcbiAgY29uc3Qgc2l0ZXM6IFNpdGVSb3dbXSA9IChpc09wZW5XYXRlciA/IFtdIDogcmVzdWx0Py5zaXRlcykgfHwgW11cclxuICBjb25zdCB3YXJuaW5nczogc3RyaW5nW10gPSByZXN1bHQ/Lndhcm5pbmdzIHx8IFtdXHJcblxyXG4gIC8vIGNvbXBhY3QgcGVyLXJ1biBzdW1tYXJ5IHdoZW4gdGhlIGFwcCBsaXN0IGNhcnJpZXMgdGhlIHNpdGUgZGlzcGxheVxyXG4gIGNvbnN0IExpc3RTeW5jU3VtbWFyeSA9ICh7IHJvd3MsIGxhYmVsIH06IHsgcm93czogU2l0ZVJvd1tdLCBsYWJlbDogc3RyaW5nIH0pID0+IChcclxuICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luOiAnNnB4IDAnLCBmb250U2l6ZTogMTIgfX0+XHJcbiAgICAgIDxiPntyb3dzLmxlbmd0aH0gc2l0ZXtyb3dzLmxlbmd0aCA+IDEgPyAncycgOiAnJ30ge2xhYmVsfTwvYj4g4oCUIGhpZ2hsaWdodGVkIGluIHRoZSBzaXRlIGxpc3QgYnkgRVRBIGJhbmQuXHJcbiAgICAgIHtyb3dzLnNvbWUoKHMpID0+IHMuYm9vbSkgJiYgKFxyXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luVG9wOiAyIH19PlxyXG4gICAgICAgICAgQm9vbSB0b3RhbHMgKHtyb3dzLmZpbHRlcigocykgPT4gcy5ib29tPy5zb3VyY2UgPT09ICdkcmF3bicpLmxlbmd0aH0gZHJhd24g4pyTIC97JyAnfVxyXG4gICAgICAgICAge3Jvd3MuZmlsdGVyKChzKSA9PiBzLmJvb20/LnNvdXJjZSA9PT0gJ2VzdCcpLmxlbmd0aH0gZXN0KTp7JyAnfVxyXG4gICAgICAgICAge3Jvd3MucmVkdWNlKCh0LCBzKSA9PiB0ICsgKHMuYm9vbT8uYm9vbV9mdCB8fCAwKSwgMCkudG9Mb2NhbGVTdHJpbmcoKX0gZnQgwrd7JyAnfVxyXG4gICAgICAgICAge3Jvd3MucmVkdWNlKCh0LCBzKSA9PiB0ICsgKHMuYm9vbT8uYW5jaG9ycyB8fCAwKSwgMCl9IGFuY2hvcnNcclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKX1cclxuICAgICAge3BhaW50U3RhdHMgJiYgKFxyXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luVG9wOiAyLCBvcGFjaXR5OiAwLjcgfX0+bGlzdCBzeW5jOiB7cGFpbnRTdGF0c308L2Rpdj5cclxuICAgICAgKX1cclxuICAgIDwvZGl2PlxyXG4gIClcclxuXHJcbiAgLy8gc2hhcmVkIHBhbmVsIGZvciBhIGxha2UvcmVzZXJ2b2lyIHJlc3VsdCAocHJpbWFyeSBydW4gb3IgY29udGludWF0aW9uKVxyXG4gIGNvbnN0IE9wZW5XYXRlclBhbmVsID0gKHsgb3cgfTogeyBvdzogYW55IH0pID0+IChcclxuICAgIDxkaXY+XHJcbiAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luQm90dG9tOiA2IH19PjxiPntvdy5oZWFkbGluZX08L2I+PC9kaXY+XHJcbiAgICAgIHtvdy5zaG9yZV9pbXBhY3RzLmxlbmd0aCA+IDBcclxuICAgICAgICA/IDx0YWJsZSBzdHlsZT17eyB3aWR0aDogJzEwMCUnLCBib3JkZXJDb2xsYXBzZTogJ2NvbGxhcHNlJyB9fT5cclxuICAgICAgICAgICAgPHRoZWFkPlxyXG4gICAgICAgICAgICAgIDx0ciBzdHlsZT17eyB0ZXh0QWxpZ246ICdsZWZ0JywgYm9yZGVyQm90dG9tOiBgMXB4IHNvbGlkICR7V1JJLmJvcmRlcn1gIH19PlxyXG4gICAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5GaXJzdCBhcnJpdmFsPC90aD5cclxuICAgICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+U2hvcmU8L3RoPlxyXG4gICAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT4lPC90aD5cclxuICAgICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+Qm9vbSAocHJvdGVjdGl2ZSk8L3RoPlxyXG4gICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgIDwvdGhlYWQ+XHJcbiAgICAgICAgICAgIDx0Ym9keT5cclxuICAgICAgICAgICAgICB7b3cuc2hvcmVfaW1wYWN0cy5tYXAoKHM6IGFueSwgaTogbnVtYmVyKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBociA9IHMuZmlyc3RfYWJzX2hyID8/IHMuZmlyc3RfaHJcclxuICAgICAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICAgIDx0ciBrZXk9e2l9IHN0eWxlPXt7IGJvcmRlckJvdHRvbTogYDFweCBzb2xpZCAke1dSSS5ydWxlfWAgfX1cclxuICAgICAgICAgICAgICAgICAgICB0aXRsZT17YCR7cy5jb3VudH0gcGFydGljbGVzIMK3IG1lZGlhbiBhcnJpdmFsICR7cy5tZWRpYW5faHJ9IGhyYH0+XHJcbiAgICAgICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4Jywgd2hpdGVTcGFjZTogJ25vd3JhcCcgfX0+XHJcbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17e1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnaW5saW5lLWJsb2NrJywgd2lkdGg6IDEwLCBoZWlnaHQ6IDEwLCBib3JkZXJSYWRpdXM6IDUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmQ6IGJhbmRDb2xvcihociksIG1hcmdpblJpZ2h0OiA0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgfX0gLz5cclxuICAgICAgICAgICAgICAgICAgICAgIHtocn0gaHJcclxuICAgICAgICAgICAgICAgICAgICA8L3RkPlxyXG4gICAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+eyhzLmxlbmd0aF9tIC8gMTAwMCkudG9GaXhlZCgxKX0ga208L3RkPlxyXG4gICAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+e3Muc2hhcmVfcGN0fSU8L3RkPlxyXG4gICAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19PlxyXG4gICAgICAgICAgICAgICAgICAgICAge3MuYm9vbSA/IGAke3MuYm9vbS5ib29tX2Z0LnRvTG9jYWxlU3RyaW5nKCl9IGZ0YCA6ICfigJQnfVxyXG4gICAgICAgICAgICAgICAgICAgIDwvdGQ+XHJcbiAgICAgICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgICAgICApXHJcbiAgICAgICAgICAgICAgfSl9XHJcbiAgICAgICAgICAgIDwvdGJvZHk+XHJcbiAgICAgICAgICA8L3RhYmxlPlxyXG4gICAgICAgIDogPGRpdiBzdHlsZT17eyBjb2xvcjogV1JJLmRpbSB9fT5cclxuICAgICAgICAgICAgTm8gc2hvcmVsaW5lIGFycml2YWwgd2l0aGluIHtvdy5kdXJhdGlvbl9ocn0gaCAoYmVzdCBndWVzcykg4oCUIHdhdGNoIHRoZSB1bmNlcnRhaW50eSBlbnZlbG9wZS5cclxuICAgICAgICAgIDwvZGl2Pn1cclxuICAgICAge2xpc3RTeW5jRmllbGQgJiYgb3cuc2l0ZXMubGVuZ3RoID4gMCAmJiAoXHJcbiAgICAgICAgPExpc3RTeW5jU3VtbWFyeSByb3dzPXtvdy5zaXRlc30gbGFiZWw9XCJpbiB0aGUgZHJpZnQgcGF0aFwiIC8+XHJcbiAgICAgICl9XHJcbiAgICAgIHshbGlzdFN5bmNGaWVsZCAmJiBvdy5zaXRlcy5sZW5ndGggPiAwICYmIChcclxuICAgICAgICA8dGFibGUgc3R5bGU9e3sgd2lkdGg6ICcxMDAlJywgYm9yZGVyQ29sbGFwc2U6ICdjb2xsYXBzZScsIG1hcmdpblRvcDogNiB9fT5cclxuICAgICAgICAgIDx0aGVhZD5cclxuICAgICAgICAgICAgPHRyIHN0eWxlPXt7IHRleHRBbGlnbjogJ2xlZnQnLCBib3JkZXJCb3R0b206IGAxcHggc29saWQgJHtXUkkuYm9yZGVyfWAgfX0+XHJcbiAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5FVEE8L3RoPlxyXG4gICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+U2l0ZTwvdGg+XHJcbiAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICA8L3RoZWFkPlxyXG4gICAgICAgICAgPHRib2R5PlxyXG4gICAgICAgICAgICB7b3cuc2l0ZXMubWFwKChzOiBhbnksIGk6IG51bWJlcikgPT4gKFxyXG4gICAgICAgICAgICAgIDx0ciBrZXk9e2l9IHN0eWxlPXt7IGJvcmRlckJvdHRvbTogYDFweCBzb2xpZCAke1dSSS5ydWxlfWAgfX0+XHJcbiAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5cclxuICAgICAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9e3tcclxuICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnaW5saW5lLWJsb2NrJywgd2lkdGg6IDEwLCBoZWlnaHQ6IDEwLCBib3JkZXJSYWRpdXM6IDUsXHJcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogYmFuZENvbG9yKHMuZXRhX2hyKSwgbWFyZ2luUmlnaHQ6IDQsXHJcbiAgICAgICAgICAgICAgICAgIH19IC8+XHJcbiAgICAgICAgICAgICAgICAgIHtzLmV0YV9oci50b0ZpeGVkKDEpfSBoclxyXG4gICAgICAgICAgICAgICAgPC90ZD5cclxuICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+e3MubmFtZX08L3RkPlxyXG4gICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgICkpfVxyXG4gICAgICAgICAgPC90Ym9keT5cclxuICAgICAgICA8L3RhYmxlPlxyXG4gICAgICApfVxyXG4gICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBXUkkuZGltLCBtYXJnaW5Ub3A6IDQgfX0+XHJcbiAgICAgICAgRmlsbGVkIG91dGxpbmVzID0gYmVzdC1ndWVzcyBwbHVtZSBhdCBsYWJlbGVkIGhvdXJzIMK3IGRhc2hlZCBncmV5ID0gbWluaW11bS1yZWdyZXQgZW52ZWxvcGUgKHBsYW4gdG8gdGhpcykgwrdcclxuICAgICAgICB0aGljayBzaG9yZSBsaW5lcyA9IHByZWRpY3RlZCBpbXBhY3RzIMK3IHByb3RlY3RpdmUgYm9vbSA9IHNob3JlIGxlbmd0aCArMjAlLCA1MC1mdCBzdGlja3MuXHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgKVxyXG5cclxuICByZXR1cm4gKFxyXG4gICAgPGRpdiBjbGFzc05hbWU9XCJqaW11LXdpZGdldFwiIHN0eWxlPXt7XHJcbiAgICAgIHBhZGRpbmc6IDEwLCBvdmVyZmxvdzogJ2F1dG8nLCBmb250U2l6ZTogMTMsXHJcbiAgICAgIGNvbG9yOiBXUkkudGV4dCwgYmFja2dyb3VuZDogV1JJLnN1cmZhY2UsIGhlaWdodDogJzEwMCUnLFxyXG4gICAgfX0+XHJcbiAgICAgIHtwcm9wcy51c2VNYXBXaWRnZXRJZHM/Lmxlbmd0aCA+IDAgJiYgKFxyXG4gICAgICAgIDxKaW11TWFwVmlld0NvbXBvbmVudFxyXG4gICAgICAgICAgdXNlTWFwV2lkZ2V0SWQ9e3Byb3BzLnVzZU1hcFdpZGdldElkc1swXX1cclxuICAgICAgICAgIG9uQWN0aXZlVmlld0NoYW5nZT17KHYpID0+IHNldEptdih2KX1cclxuICAgICAgICAvPlxyXG4gICAgICApfVxyXG4gICAgICB7IXByb3BzLnVzZU1hcFdpZGdldElkcz8ubGVuZ3RoICYmIChcclxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiAnI2ZmOGE4MCcgfX0+U2VsZWN0IGEgTWFwIHdpZGdldCBpbiB0aGlzIHdpZGdldCdzIHNldHRpbmdzLjwvZGl2PlxyXG4gICAgICApfVxyXG5cclxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiwgbWFyZ2luQm90dG9tOiA4IH19PlxyXG4gICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1zbVwiIHN0eWxlPXtidG5QcmltYXJ5fSBkaXNhYmxlZD17IWptdiB8fCBhcm1pbmcgfHwgcnVubmluZ30gb25DbGljaz17YXJtQ2xpY2t9PlxyXG4gICAgICAgICAge2FybWluZyA/ICdDbGljayB0aGUgbWFw4oCmJyA6IHJ1bm5pbmcgPyAnVHJhY2luZ+KApicgOiAnU2V0IHNwaWxsIHBvaW50J31cclxuICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImJ0biBidG4tc2Vjb25kYXJ5IGJ0bi1zbVwiIHN0eWxlPXtidG5TZWNvbmRhcnl9IGRpc2FibGVkPXtydW5uaW5nfSBvbkNsaWNrPXtjbGVhckFsbH0+Q2xlYXI8L2J1dHRvbj5cclxuICAgICAgICA8YnV0dG9uIGNsYXNzTmFtZT1cImJ0biBidG4tc2Vjb25kYXJ5IGJ0bi1zbVwiIHN0eWxlPXtidG5TZWNvbmRhcnl9XHJcbiAgICAgICAgICB0aXRsZT1cIlRvZ2dsZSBmdWxsLXBhZ2UgbWFwIChwbHVtZSBzdGF5cyB2aXNpYmxlOyB0aGlzIHBhbmVsIHN0YXlzIG9uIHRvcDsgRXNjIGV4aXRzKVwiXHJcbiAgICAgICAgICBvbkNsaWNrPXt0b2dnbGVGdWxsTWFwfT5cclxuICAgICAgICAgIHttYXhlZCA/ICfim7YgRXhpdCBmdWxsJyA6ICfim7YgRnVsbCBtYXAnfVxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiYnRuIGJ0bi1zZWNvbmRhcnkgYnRuLXNtXCIgc3R5bGU9e2J0blNlY29uZGFyeX0gZGlzYWJsZWQ9eyFyZXN1bHR9IG9uQ2xpY2s9e3RvZ2dsZVZpc2libGV9XHJcbiAgICAgICAgICB0aXRsZT1cIkhpZGUvc2hvdyB0aGUgdHJhamVjdG9yeSBvbiB0aGUgbWFwIHdpdGhvdXQgbG9zaW5nIHRoZSBydW4gKGJyaWVmaW5ncylcIj5cclxuICAgICAgICAgIHtoaWRkZW4gPyAn8J+RgSBTaG93JyA6ICfwn5GBIEhpZGUnfVxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIDxidXR0b24gY2xhc3NOYW1lPVwiYnRuIGJ0bi1zZWNvbmRhcnkgYnRuLXNtXCIgc3R5bGU9e2J0blNlY29uZGFyeX0gZGlzYWJsZWQ9eyFyZXN1bHR9IHRpdGxlPVwiQ29weSBydW4gcHJvdmVuYW5jZSByZWNvcmQgKEpTT04pIGZvciBhZnRlci1hY3Rpb24gZG9jdW1lbnRhdGlvbiDigJQgaW5jbHVkZXMgYSByZXBsYXkgVVJMXCJcclxuICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHtcclxuICAgICAgICAgICAgaWYgKCFyZXN1bHQ/LnJ1blJlY29yZCB8fCAhY2FjaGVSZWYuY3VycmVudCkgcmV0dXJuXHJcbiAgICAgICAgICAgIGNvbnN0IHJlYzogYW55ID0geyAuLi5yZXN1bHQucnVuUmVjb3JkIH1cclxuICAgICAgICAgICAgY29uc3QgdSA9IG5ldyBVUkwoJ2h0dHBzOi8vd2hpdGV3YXRlcnJlc2N1ZS5naXRodWIuaW8vd3JpLWV4Yi13aWRnZXRzL2VtYmVkLycpXHJcbiAgICAgICAgICAgIHUuc2VhcmNoUGFyYW1zLnNldCgnY29uZmlnJywgJ3NuYWtlJylcclxuICAgICAgICAgICAgdS5zZWFyY2hQYXJhbXMuc2V0KCdsYXQnLCBjYWNoZVJlZi5jdXJyZW50LmxhdC50b0ZpeGVkKDUpKVxyXG4gICAgICAgICAgICB1LnNlYXJjaFBhcmFtcy5zZXQoJ2xvbicsIGNhY2hlUmVmLmN1cnJlbnQubG9uLnRvRml4ZWQoNSkpXHJcbiAgICAgICAgICAgIGlmIChyZWMuYXNfb2YpIHUuc2VhcmNoUGFyYW1zLnNldCgnYXNPZicsIHJlYy5hc19vZiAhPT0gJ2xpdmUnID8gcmVjLmFzX29mIDogcmVjLmdlbmVyYXRlZF9hdC5zbGljZSgwLCAxMCkpXHJcbiAgICAgICAgICAgIHUuc2VhcmNoUGFyYW1zLnNldCgnc2YnLCBTdHJpbmcoc2FmZXR5KSlcclxuICAgICAgICAgICAgcmVjLnJlcGxheV91cmwgPSB1LnRvU3RyaW5nKClcclxuICAgICAgICAgICAgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQoSlNPTi5zdHJpbmdpZnkocmVjLCBudWxsLCAxKSkudGhlbigoKSA9PiBzZXRTdGF0dXMoJ1J1biByZWNvcmQgY29waWVkIChpbmNsdWRlcyByZXBsYXlfdXJsKS4nKSlcclxuICAgICAgICAgIH19PlxyXG4gICAgICAgICAg4o6YIFJlY29yZFxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIDxsYWJlbCBzdHlsZT17eyBtYXJnaW5MZWZ0OiAnYXV0bycsIGRpc3BsYXk6ICdmbGV4JywgYWxpZ25JdGVtczogJ2NlbnRlcicsIGdhcDogNCB9fVxyXG4gICAgICAgICAgdGl0bGU9XCJTYWZldHkgZmFjdG9yIOKAlCBjaGFuZ2luZyBpdCByZS1ydW5zIGluc3RhbnRseSBmcm9tIGNhY2hlZCBoeWRyb2xvZ3lcIj5cclxuICAgICAgICAgIFNGXHJcbiAgICAgICAgICA8c2VsZWN0IHZhbHVlPXtzYWZldHl9IGRpc2FibGVkPXtydW5uaW5nfSBzdHlsZT17ZmllbGRTdHlsZX1cclxuICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB7XHJcbiAgICAgICAgICAgICAgY29uc3QgdiA9IHBhcnNlRmxvYXQoZS50YXJnZXQudmFsdWUpXHJcbiAgICAgICAgICAgICAgc2V0U2FmZXR5KHYpXHJcbiAgICAgICAgICAgICAgaWYgKCFjYWNoZVJlZi5jdXJyZW50IHx8IHJ1bm5pbmcpIHJldHVyblxyXG4gICAgICAgICAgICAgIGlmIChjYWNoZVJlZi5jdXJyZW50Lm1vZGUgPT09ICdvcGVuLXdhdGVyJykge1xyXG4gICAgICAgICAgICAgICAgc2V0U3RhdHVzKCdTYWZldHkgZmFjdG9yIGRvZXMgbm90IGFwcGx5IHRvIG9wZW4td2F0ZXIgKHdpbmQtZHJpZnQpIHJ1bnMg4oCUIHVuY2VydGFpbnR5IGlzIHRoZSBkYXNoZWQgZW52ZWxvcGUuJylcclxuICAgICAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICBjb21wdXRlQW5kUmVuZGVyKHYsIHRydWUpXHJcbiAgICAgICAgICAgIH19PlxyXG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPXsxLjB9PjEuMDwvb3B0aW9uPlxyXG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPXsxLjI1fT4xLjI1PC9vcHRpb24+XHJcbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9ezEuNX0+MS41PC9vcHRpb24+XHJcbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9ezIuMH0+Mi4wPC9vcHRpb24+XHJcbiAgICAgICAgICA8L3NlbGVjdD5cclxuICAgICAgICA8L2xhYmVsPlxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luQm90dG9tOiA4LCBtaW5IZWlnaHQ6IDE4IH19PntydW5uaW5nICYmIDxzcGFuIGNsYXNzTmFtZT1cImppbXUtc2Vjb25kYXJ5LWxvYWRpbmdcIiAvPn0ge3N0YXR1c31cclxuICAgICAgICB7ZmFpbGVkUG9pbnQgJiYgIXJ1bm5pbmcgJiYgKFxyXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzc05hbWU9XCJidG4gYnRuLXNlY29uZGFyeSBidG4tc21cIiBzdHlsZT17eyAuLi5idG5TZWNvbmRhcnksIG1hcmdpbkxlZnQ6IDggfX1cclxuICAgICAgICAgICAgdGl0bGU9XCJSdW4gdGhlIHNhbWUgc3BpbGwgcG9pbnQgYWdhaW4uIFVTR1Mgc2VydmljZXMgcmVjb3ZlciBvbiB0aGVpciBvd247IHdoZW4gdGhlIE5hdGlvbmFsIE1hcCBOSEQgaXMgZG93biB0aGUgZW5naW5lIHN3aXRjaGVzIHRvIHRoZSBOSERQbHVzIG1pcnJvciBhZnRlciAxNSBzLlwiXHJcbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHJ1bkF0KGZhaWxlZFBvaW50LmxhdCwgZmFpbGVkUG9pbnQubG9uKX0+4oa7IFJldHJ5PC9idXR0b24+XHJcbiAgICAgICAgKX1cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICB7ZGlhZy5sZW5ndGggPiAwICYmIChcclxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBXUkkuZGltLCBmb250U2l6ZTogMTEsIG1hcmdpbkJvdHRvbTogOCB9fT5cclxuICAgICAgICAgIHtkaWFnLm1hcCgoZCwgaSkgPT4gPGRpdiBrZXk9e2l9PntkfTwvZGl2Pil9XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcblxyXG4gICAgICB7d2FybmluZ3MubGVuZ3RoID4gMCAmJiAoXHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBiYWNrZ3JvdW5kOiBXUkkud2FybkJnLCBjb2xvcjogV1JJLndhcm5UZXh0LCBib3JkZXI6IGAxcHggc29saWQgJHtXUkkud2FybkJvcmRlcn1gLCBwYWRkaW5nOiA2LCBtYXJnaW5Cb3R0b206IDgsIGJvcmRlclJhZGl1czogNCB9fT5cclxuICAgICAgICAgIHt3YXJuaW5ncy5tYXAoKHcsIGkpID0+IDxkaXYga2V5PXtpfSBzdHlsZT17eyBtYXJnaW5Cb3R0b206IDIgfX0+4pqgIHt3fTwvZGl2Pil9XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcblxyXG4gICAgICB7cmVzdWx0ICYmICFpc09wZW5XYXRlciAmJiAoXHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBtYXJnaW5Cb3R0b206IDgsIGNvbG9yOiBXUkkuZGltIH19PlxyXG4gICAgICAgICAgRVRBcyBhcmUgZXN0aW1hdGVzICjCsTIwJSksIHNhZmV0eSBmYWN0b3Igw5d7cmVzdWx0LnNhZmV0eV9mYWN0b3J9IGFwcGxpZWQg4oCUIHRyZWF0IGFzIGJhbmRzLCBub3QgYXBwb2ludG1lbnRzLlxyXG4gICAgICAgICAge3Jlc3VsdC5nYXVnZXNfdXNlZC5sZW5ndGhcclxuICAgICAgICAgICAgPyBgIEZsb3dzOiAke3Jlc3VsdC5nYXVnZXNfdXNlZC5tYXAoKGc6IGFueSkgPT4gZy5zdGF0aW9uX2lkKS5qb2luKCcsICcpfS5gXHJcbiAgICAgICAgICAgIDogJyBObyBsaXZlIGdhdWdlcyBmb3VuZCDigJQgZHJhaW5hZ2UtYXJlYSBmbG93IGVzdGltYXRlLid9XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcblxyXG4gICAgICB7aXNPcGVuV2F0ZXIgJiYgPE9wZW5XYXRlclBhbmVsIG93PXtyZXN1bHR9IC8+fVxyXG5cclxuICAgICAge2xpc3RTeW5jRmllbGQgJiYgc2l0ZXMubGVuZ3RoID4gMCAmJiAoXHJcbiAgICAgICAgPExpc3RTeW5jU3VtbWFyeSByb3dzPXtzaXRlc30gbGFiZWw9XCJpbiB0aGUgcGx1bWUgcGF0aFwiIC8+XHJcbiAgICAgICl9XHJcbiAgICAgIHshbGlzdFN5bmNGaWVsZCAmJiBzaXRlcy5sZW5ndGggPiAwICYmIChcclxuICAgICAgICA8dGFibGUgc3R5bGU9e3sgd2lkdGg6ICcxMDAlJywgYm9yZGVyQ29sbGFwc2U6ICdjb2xsYXBzZScgfX0+XHJcbiAgICAgICAgICA8dGhlYWQ+XHJcbiAgICAgICAgICAgIDx0ciBzdHlsZT17eyB0ZXh0QWxpZ246ICdsZWZ0JywgYm9yZGVyQm90dG9tOiBgMXB4IHNvbGlkICR7V1JJLmJvcmRlcn1gIH19PlxyXG4gICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+RVRBPC90aD5cclxuICAgICAgICAgICAgICA8dGggc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnIH19PlNpdGU8L3RoPlxyXG4gICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+a208L3RoPlxyXG4gICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+Qm9vbTwvdGg+XHJcbiAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICA8L3RoZWFkPlxyXG4gICAgICAgICAgPHRib2R5PlxyXG4gICAgICAgICAgICB7c2l0ZXMubWFwKChzLCBpKSA9PiAoXHJcbiAgICAgICAgICAgICAgPHRyIGtleT17aX0gc3R5bGU9e3sgYm9yZGVyQm90dG9tOiBgMXB4IHNvbGlkICR7V1JJLnJ1bGV9YCB9fT5cclxuICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19XHJcbiAgICAgICAgICAgICAgICAgIHRpdGxlPXtzLmV0YV9lYXJseV9ociAhPT0gdW5kZWZpbmVkXHJcbiAgICAgICAgICAgICAgICAgICAgPyBgZWFybGllc3QgY3JlZGlibGUgJHtzLmV0YV9lYXJseV9ocn0gaHIgwrcgZmlyc3QgYXJyaXZhbCAke3MuZXRhX2hyfSBociDCtyBwZWFrICR7cy5ldGFfcGVha19ocn0gaHIke3MuY2xlYXJfaHIgPyBgIMK3IGNsZWFyIH4ke3MuY2xlYXJfaHJ9IGhyYCA6ICcnfWBcclxuICAgICAgICAgICAgICAgICAgICA6ICcnfT5cclxuICAgICAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9e3tcclxuICAgICAgICAgICAgICAgICAgICBkaXNwbGF5OiAnaW5saW5lLWJsb2NrJywgd2lkdGg6IDEwLCBoZWlnaHQ6IDEwLCBib3JkZXJSYWRpdXM6IDUsXHJcbiAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZDogYmFuZENvbG9yKHMuZXRhX2hyKSwgbWFyZ2luUmlnaHQ6IDQsXHJcbiAgICAgICAgICAgICAgICAgIH19IC8+XHJcbiAgICAgICAgICAgICAgICAgIHtzLmV0YV9lYXJseV9ociAhPT0gdW5kZWZpbmVkXHJcbiAgICAgICAgICAgICAgICAgICAgPyBgJHtzLmV0YV9lYXJseV9oci50b0ZpeGVkKDEpfeKAkyR7cy5ldGFfaHIudG9GaXhlZCgxKX0gaHJgXHJcbiAgICAgICAgICAgICAgICAgICAgOiBzLmV0YV9ociA8IDEgPyBgJHtNYXRoLnJvdW5kKHMuZXRhX2hyICogNjApfSBtaW5gIDogYCR7cy5ldGFfaHIudG9GaXhlZCgxKX0gaHJgfVxyXG4gICAgICAgICAgICAgICAgPC90ZD5cclxuICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+e3MubmFtZX08L3RkPlxyXG4gICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT57cy5kaXN0X2ttLnRvRml4ZWQoMSl9PC90ZD5cclxuICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcsIHdoaXRlU3BhY2U6ICdub3dyYXAnIH19IHRpdGxlPXtzLmJvb21cclxuICAgICAgICAgICAgICAgICAgPyBgJHtzLmJvb20uYW5jaG9yc30gYW5jaG9yIHNldHMke3MuYm9vbS5ib29tX2FuZ2xlX2RlZyA/IGAgwrcgJHtzLmJvb20uYm9vbV9hbmdsZV9kZWd9wrAgZGVwbG95bWVudGAgOiAnJ30ke3MuYm9vbS5jYXNjYWRlX2FkdmlzZWQgPyAnIMK3IGZhc3Qgd2F0ZXI6IGNhc2NhZGUgbXVsdGlwbGUgYm9vbXMnIDogJyd9ICgke3MuYm9vbS5zb3VyY2UgPT09ICdkcmF3bicgPyAnZnJvbSBkcmF3biBib29tIGxpbmVzJyA6ICdlc3RpbWF0ZWQgZnJvbSBtb2RlbGVkIHdpZHRoL3ZlbG9jaXR5J30pYFxyXG4gICAgICAgICAgICAgICAgICA6ICcnfT5cclxuICAgICAgICAgICAgICAgICAge3MuYm9vbVxyXG4gICAgICAgICAgICAgICAgICAgID8gPD5cclxuICAgICAgICAgICAgICAgICAgICAgICAge3MuYm9vbS5ib29tX2Z0LnRvTG9jYWxlU3RyaW5nKCl9IGZ0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHtzLmJvb20uY2FzY2FkZV9hZHZpc2VkICYmICcg4pqhJ31cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9e3sgY29sb3I6IFdSSS5kaW0gfX0+IHtzLmJvb20uc291cmNlID09PSAnZHJhd24nID8gJ+KckycgOiAnZXN0Lid9PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICAgICAgPC8+XHJcbiAgICAgICAgICAgICAgICAgICAgOiAn4oCUJ31cclxuICAgICAgICAgICAgICAgIDwvdGQ+XHJcbiAgICAgICAgICAgICAgPC90cj5cclxuICAgICAgICAgICAgKSl9XHJcbiAgICAgICAgICA8L3Rib2R5PlxyXG4gICAgICAgICAge3NpdGVzLnNvbWUoKHMpID0+IHMuYm9vbSkgJiYgKFxyXG4gICAgICAgICAgICA8dGZvb3Q+XHJcbiAgICAgICAgICAgICAgPHRyIHN0eWxlPXt7IGJvcmRlclRvcDogYDJweCBzb2xpZCAke1dSSS5ib3JkZXJ9YCwgZm9udFdlaWdodDogNjAwIH19PlxyXG4gICAgICAgICAgICAgICAgPHRkIGNvbFNwYW49ezN9IHN0eWxlPXt7IHBhZGRpbmc6ICczcHggNHB4JyB9fT5cclxuICAgICAgICAgICAgICAgICAgVG90YWxzICh7c2l0ZXMuZmlsdGVyKChzKSA9PiBzLmJvb20pLmxlbmd0aH0gYm9vbSBzaXRlcylcclxuICAgICAgICAgICAgICAgIDwvdGQ+XHJcbiAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzNweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5cclxuICAgICAgICAgICAgICAgICAge3NpdGVzLnJlZHVjZSgodCwgcykgPT4gdCArIChzLmJvb20/LmJvb21fZnQgfHwgMCksIDApLnRvTG9jYWxlU3RyaW5nKCl9IGZ0IMK3eycgJ31cclxuICAgICAgICAgICAgICAgICAge3NpdGVzLnJlZHVjZSgodCwgcykgPT4gdCArIChzLmJvb20/LmFuY2hvcnMgfHwgMCksIDApfSBhbmNob3JzXHJcbiAgICAgICAgICAgICAgICA8L3RkPlxyXG4gICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgIDwvdGZvb3Q+XHJcbiAgICAgICAgICApfVxyXG4gICAgICAgIDwvdGFibGU+XHJcbiAgICAgICl9XHJcbiAgICAgIHshbGlzdFN5bmNGaWVsZCAmJiByZXN1bHQgJiYgc2l0ZXMuc29tZSgocykgPT4gcy5ib29tKSAmJiAoXHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogV1JJLmRpbSwgbWFyZ2luVG9wOiA0IH19PlxyXG4gICAgICAgICAg4pyTID0gZHJhd24gYm9vbSBsaW5lcyDCtyBlc3QuID0gc2l6ZWQgZnJvbSBtb2RlbGVkIHdpZHRoL3ZlbG9jaXR5XHJcbiAgICAgICAgICAoYm9vbSBhbmdsZWQgdG8ga2VlcCBub3JtYWwgZmxvdyDiiaQgeyhwcm9wcy5jb25maWcuZXF1aXBtZW50Py5lbnRyYWlubWVudE1zID8/IDAuMzUpfSBtL3MsXHJcbiAgICAgICAgICAre3Byb3BzLmNvbmZpZy5lcXVpcG1lbnQ/LnJlc2VydmVQY3QgPz8gMjB9JSByZXNlcnZlKSDCtyDimqEgPSBmYXN0IHdhdGVyLCBjYXNjYWRlIGJvb21zXHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcbiAgICAgIHtyZXN1bHQgJiYgIWlzT3BlbldhdGVyICYmIHNpdGVzLmxlbmd0aCA9PT0gMCAmJiA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBXUkkuZGltIH19Pk5vIGNvbmZpZ3VyZWQgc2l0ZXMgd2l0aGluIHJlYWNoIG9mIHRoaXMgdHJhY2UuPC9kaXY+fVxyXG5cclxuICAgICAge3Jlc3VsdD8ub3Blbl93YXRlciAmJiAoXHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBtYXJnaW5Ub3A6IDEwLCBwYWRkaW5nVG9wOiA2LCBib3JkZXJUb3A6IGAycHggc29saWQgJHtXUkkuYm9yZGVyfWAgfX0+XHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IG1hcmdpbkJvdHRvbTogNCB9fT48Yj5JbnRvIHtyZXN1bHQub3Blbl93YXRlci53YXRlcmJvZHkubmFtZX0gKG9wZW4gd2F0ZXIpPC9iPjwvZGl2PlxyXG4gICAgICAgICAge3Jlc3VsdC5vcGVuX3dhdGVyLndhcm5pbmdzLm1hcCgodzogc3RyaW5nLCBpOiBudW1iZXIpID0+IChcclxuICAgICAgICAgICAgPGRpdiBrZXk9e2l9IHN0eWxlPXt7IGJhY2tncm91bmQ6IFdSSS53YXJuQmcsIGNvbG9yOiBXUkkud2FyblRleHQsIGJvcmRlcjogYDFweCBzb2xpZCAke1dSSS53YXJuQm9yZGVyfWAsIHBhZGRpbmc6IDQsIG1hcmdpbkJvdHRvbTogNCwgYm9yZGVyUmFkaXVzOiA0IH19PuKaoCB7d308L2Rpdj5cclxuICAgICAgICAgICkpfVxyXG4gICAgICAgICAgPE9wZW5XYXRlclBhbmVsIG93PXtyZXN1bHQub3Blbl93YXRlcn0gLz5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIHtyZXN1bHQgJiYgYXNzZXRzPy5sZW5ndGggPiAwICYmIChcclxuICAgICAgICA8ZGl2IHN0eWxlPXt7IG1hcmdpblRvcDogMTAsIHBhZGRpbmdUb3A6IDYsIGJvcmRlclRvcDogYDJweCBzb2xpZCAke1dSSS5ib3JkZXJ9YCB9fT5cclxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgbWFyZ2luQm90dG9tOiA0IH19PjxiPk5lYXJlc3Qgb2lsLXNwaWxsIGFzc2V0czwvYj4gPHNwYW4gc3R5bGU9e3sgY29sb3I6IFdSSS5kaW0gfX0+KOKXhiBvbiBtYXApPC9zcGFuPjwvZGl2PlxyXG4gICAgICAgICAgPHRhYmxlIHN0eWxlPXt7IHdpZHRoOiAnMTAwJScsIGJvcmRlckNvbGxhcHNlOiAnY29sbGFwc2UnIH19PlxyXG4gICAgICAgICAgICA8dGhlYWQ+XHJcbiAgICAgICAgICAgICAgPHRyIHN0eWxlPXt7IHRleHRBbGlnbjogJ2xlZnQnLCBib3JkZXJCb3R0b206IGAxcHggc29saWQgJHtXUkkuYm9yZGVyfWAgfX0+XHJcbiAgICAgICAgICAgICAgICA8dGggc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnIH19PkFzc2V0PC90aD5cclxuICAgICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+RGlzdDwvdGg+XHJcbiAgICAgICAgICAgICAgICA8dGggc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnIH19PkJvb208L3RoPlxyXG4gICAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5Ta2ltPC90aD5cclxuICAgICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+U3RvcjwvdGg+XHJcbiAgICAgICAgICAgICAgPC90cj5cclxuICAgICAgICAgICAgPC90aGVhZD5cclxuICAgICAgICAgICAgPHRib2R5PlxyXG4gICAgICAgICAgICAgIHthc3NldHMubWFwKChyLCBpKSA9PiAoXHJcbiAgICAgICAgICAgICAgICA8dHIga2V5PXtpfSBzdHlsZT17eyBib3JkZXJCb3R0b206IGAxcHggc29saWQgJHtXUkkucnVsZX1gIH19XHJcbiAgICAgICAgICAgICAgICAgIHRpdGxlPXtgJHtyLm5hbWV9JHtyLmxvY2F0aW9uID8gYCDCtyAke3IubG9jYXRpb259YCA6ICcnfSR7ci5zdGF0dXMgPyBgIMK3ICR7ci5zdGF0dXN9YCA6ICcnfWAgK1xyXG4gICAgICAgICAgICAgICAgICAgIChyLnNraW1tZXJzID8gYCDCtyBFRFJDICR7ci5lZHJjX2JibF9kYXkudG9Mb2NhbGVTdHJpbmcoKX0gYmJsL2RheWAgOiAnJyl9PlxyXG4gICAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT57ci5sYWJlbH08L3RkPlxyXG4gICAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT57Zm10TWkoci5kaXN0X2ttKX08L3RkPlxyXG4gICAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzJweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT57ci5ib29tX2Z0ID8gYCR7ci5ib29tX2Z0LnRvTG9jYWxlU3RyaW5nKCl9IGZ0YCA6ICfigJQnfTwvdGQ+XHJcbiAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+e3Iuc2tpbW1lcnMgfHwgJ+KAlCd9PC90ZD5cclxuICAgICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4Jywgd2hpdGVTcGFjZTogJ25vd3JhcCcgfX0+e3Iuc3RvcmFnZV9iYmwgPyBgJHtNYXRoLnJvdW5kKHIuc3RvcmFnZV9iYmwpfSBiYmxgIDogJ+KAlCd9PC90ZD5cclxuICAgICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgICAgKSl9XHJcbiAgICAgICAgICAgIDwvdGJvZHk+XHJcbiAgICAgICAgICAgIDx0Zm9vdD5cclxuICAgICAgICAgICAgICA8dHIgc3R5bGU9e3sgYm9yZGVyVG9wOiBgMnB4IHNvbGlkICR7V1JJLmJvcmRlcn1gLCBmb250V2VpZ2h0OiA2MDAgfX0+XHJcbiAgICAgICAgICAgICAgICA8dGQgY29sU3Bhbj17Mn0gc3R5bGU9e3sgcGFkZGluZzogJzNweCA0cHgnIH19Pkxpc3RlZCB0b3RhbDwvdGQ+XHJcbiAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzNweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5cclxuICAgICAgICAgICAgICAgICAge2Fzc2V0cy5yZWR1Y2UoKHQsIHIpID0+IHQgKyByLmJvb21fZnQsIDApLnRvTG9jYWxlU3RyaW5nKCl9IGZ0XHJcbiAgICAgICAgICAgICAgICA8L3RkPlxyXG4gICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt7IHBhZGRpbmc6ICczcHggNHB4JyB9fT57YXNzZXRzLnJlZHVjZSgodCwgcikgPT4gdCArIHIuc2tpbW1lcnMsIDApfTwvdGQ+XHJcbiAgICAgICAgICAgICAgICA8dGQgc3R5bGU9e3sgcGFkZGluZzogJzNweCA0cHgnLCB3aGl0ZVNwYWNlOiAnbm93cmFwJyB9fT5cclxuICAgICAgICAgICAgICAgICAge01hdGgucm91bmQoYXNzZXRzLnJlZHVjZSgodCwgcikgPT4gdCArIHIuc3RvcmFnZV9iYmwsIDApKX0gYmJsXHJcbiAgICAgICAgICAgICAgICA8L3RkPlxyXG4gICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgIDwvdGZvb3Q+XHJcbiAgICAgICAgICA8L3RhYmxlPlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogV1JJLmRpbSwgbWFyZ2luVG9wOiA0IH19PlxyXG4gICAgICAgICAgICBTdHJhaWdodC1saW5lIGRpc3RhbmNlIGZyb20gdGhlIHNwaWxsIHBvaW50IOKAlCBub3QgZHJpdmUgdGltZS4gU2tpbSA9IGRydW0gc2tpbW1lcnNcclxuICAgICAgICAgICAgKEVEUkMgeygocHJvcHMuY29uZmlnLmFzc2V0TGF5ZXIgYXMgYW55KT8uZWRyY1BlclNraW1tZXIgPz8gMjkzMSkudG9Mb2NhbGVTdHJpbmcoKX0gYmJsL2RheSBlYWNoKSDCt1xyXG4gICAgICAgICAgICBTdG9yID0gZmFzdC10YW5rIHN0b3JhZ2UuIEhvdmVyIGEgcm93IGZvciB3YXJlaG91c2UgJmFtcDsgc3RhdHVzLlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICl9XHJcbiAgICAgIHtyZXN1bHQgJiYgYXNzZXRzICYmIGFzc2V0cy5sZW5ndGggPT09IDAgJiYgKFxyXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgY29sb3I6IFdSSS5kaW0sIG1hcmdpblRvcDogNiB9fT5ObyBvaWwtc3BpbGwgYXNzZXRzIHdpdGhpbiByYW5nZSBvZiB0aGlzIHNwaWxsIHBvaW50LjwvZGl2PlxyXG4gICAgICApfVxyXG4gICAgPC9kaXY+XHJcbiAgKVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBXaWRnZXRcclxuXG4gZXhwb3J0IGZ1bmN0aW9uIF9fc2V0X3dlYnBhY2tfcHVibGljX3BhdGhfXyh1cmwpIHsgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB1cmwgfSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==