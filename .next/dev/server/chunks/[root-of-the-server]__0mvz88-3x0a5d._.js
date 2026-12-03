module.exports=["[project]/src/app/api/movies/route.js [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/tmdb.js [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('query')?.trim() || '';
        const eraId = searchParams.get('era') || 'all';
        const genre = searchParams.get('genre') || '';
        const sortBy = searchParams.get('sortBy') || 'popularity.desc';
        const page = searchParams.get('page') || '1';
        let data;
        if (query) {
            data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchFromTMDB"])('/search/movie', {
                query,
                page,
                include_adult: 'false'
            });
        } else {
            const selectedEra = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CINEMA_ERAS"].find((e)=>e.id === eraId) || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CINEMA_ERAS"][0];
            data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchFromTMDB"])('/discover/movie', {
                page,
                sort_by: sortBy,
                'primary_release_date.gte': selectedEra.gte,
                'primary_release_date.lte': selectedEra.lte,
                with_genres: genre,
                include_adult: 'false',
                include_video: 'true'
            });
        }
        // Also fetch official genre list for the filter dropdown
        const genreData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchFromTMDB"])('/genre/movie/list');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            results: data.results || [],
            page: data.page || 1,
            totalPages: Math.min(data.total_pages || 1, 500),
            totalResults: data.total_results || 0,
            genres: genreData.genres || []
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Failed to load movies'
        }, {
            status: 500
        });
    }
}
}),"[project]/src/lib/tmdb.js [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CINEMA_ERAS",
    ()=>CINEMA_ERAS,
    "fetchFromTMDB",
    ()=>fetchFromTMDB
]);
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const CINEMA_ERAS = [
    {
        id: 'all',
        label: 'All Eras (1890–2026+)',
        gte: '1890-01-01',
        lte: '2027-12-31'
    },
    {
        id: 'silent',
        label: 'Silent Era (1890–1929)',
        gte: '1890-01-01',
        lte: '1929-12-31'
    },
    {
        id: 'golden',
        label: 'Golden Age (1930–1959)',
        gte: '1930-01-01',
        lte: '1959-12-31'
    },
    {
        id: 'newhollywood',
        label: 'New Hollywood (1960–1979)',
        gte: '1960-01-01',
        lte: '1979-12-31'
    },
    {
        id: 'blockbuster',
        label: 'Blockbuster Era (1980–1999)',
        gte: '1980-01-01',
        lte: '1999-12-31'
    },
    {
        id: 'modern',
        label: '2000s–2019',
        gte: '2000-01-01',
        lte: '2019-12-31'
    },
    {
        id: 'current',
        label: '2020–2026+',
        gte: '2020-01-01',
        lte: '2027-12-31'
    }
];
async function fetchFromTMDB(endpoint, params = {}) {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
        throw new Error('Missing TMDB_API_KEY in environment variables.');
    }
    const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
    url.searchParams.set('api_key', apiKey);
    url.searchParams.set('language', 'en-US');
    Object.entries(params).forEach(([key, value])=>{
        if (value !== undefined && value !== null && value !== '') {
            url.searchParams.set(key, String(value));
        }
    });
    const res = await fetch(url.toString(), {
        next: {
            revalidate: 3600
        }
    });
    if (!res.ok) {
        throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
    }
    return res.json();
}
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0mvz88-3x0a5d._.js.map