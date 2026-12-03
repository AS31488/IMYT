module.exports=["[project]/src/app/api/movies/[id]/route.js [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/tmdb.js [app-route] (ecmascript)");
;
;
async function GET(request, { params }) {
    try {
        const { id } = await params;
        const movie = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tmdb$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchFromTMDB"])(`/movie/${id}`, {
            append_to_response: 'videos,credits'
        });
        // Filter YouTube videos and prioritize official Trailers -> Teasers -> Clips
        const allVideos = (movie.videos?.results || []).filter((v)=>v.site === 'YouTube');
        const priority = {
            Trailer: 1,
            Teaser: 2,
            Clip: 3,
            Featurette: 4
        };
        const trailers = allVideos.sort((a, b)=>(priority[a.type] || 99) - (priority[b.type] || 99));
        // Extract top 18 cast members
        const cast = (movie.credits?.cast || []).slice(0, 18).map((person)=>({
                id: person.id,
                name: person.name,
                character: person.character,
                profilePath: person.profile_path
            }));
        // Extract key crew roles
        const keyJobs = [
            'Director',
            'Screenplay',
            'Writer',
            'Producer',
            'Director of Photography',
            'Original Music Composer'
        ];
        const crew = (movie.credits?.crew || []).filter((member)=>keyJobs.includes(member.job)).slice(0, 12).map((member)=>({
                creditId: member.credit_id,
                name: member.name,
                job: member.job,
                profilePath: member.profile_path
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            id: movie.id,
            title: movie.title,
            tagline: movie.tagline,
            overview: movie.overview,
            releaseDate: movie.release_date,
            runtime: movie.runtime,
            voteAverage: movie.vote_average,
            genres: movie.genres || [],
            backdropPath: movie.backdrop_path,
            posterPath: movie.poster_path,
            trailers,
            cast,
            crew
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Failed to fetch movie details'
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

//# sourceMappingURL=%5Broot-of-the-server%5D__00j6vcn8_zu09._.js.map