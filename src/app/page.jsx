'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, Film, Play, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import MovieCard from '@/components/MovieCard';
import TrailerModal from '@/components/TrailerModal';
import { CINEMA_ERAS } from '@/lib/tmdb';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedEra, setSelectedEra] = useState('all');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        era: selectedEra,
        genre: selectedGenre,
        sortBy,
        page: String(page),
        query: activeQuery,
      });

      const res = await fetch(`/api/movies?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to load catalog');

      setMovies(data.results || []);
      setTotalPages(data.totalPages || 1);
      setTotalResults(data.totalResults || 0);
      if (data.genres?.length) setGenres(data.genres);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedEra, selectedGenre, sortBy, page, activeQuery]);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setActiveQuery(searchInput);
  };

  const handleEraChange = (eraId) => {
    setActiveQuery('');
    setSearchInput('');
    setSelectedEra(eraId);
    setPage(1);
  };

  const heroMovie = movies[0];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <button
            onClick={() => handleEraChange('all')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-zinc-950">
              <Film className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-wider text-white">
                IMYT
              </span>
              <span className="ml-2 hidden rounded-full bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-amber-400 md:inline-block">
                100,000+ Trailers • 1890–2026+
              </span>
            </div>
          </button>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="relative flex w-full max-w-md items-center"
          >
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search silent classics to 2026+ releases..."
              className="w-full rounded-full border border-zinc-800 bg-zinc-900 py-2 pl-10 pr-20 text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-500 focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-1.5 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-semibold text-zinc-950 hover:bg-amber-400 transition"
            >
              Search
            </button>
          </form>
        </div>
      </header>

      {/* Featured Hero Banner */}
      {heroMovie && !activeQuery && page === 1 && (
        <section className="relative overflow-hidden border-b border-zinc-800/80">
          {heroMovie.backdrop_path && (
            <img
              src={`https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`}
              alt={heroMovie.title}
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Spotlight
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {heroMovie.title}
              </h1>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {heroMovie.overview}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setSelectedMovieId(heroMovie.id)}
                  className="flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Play Trailer & View Cast
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Era Timeline Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-3">
          {CINEMA_ERAS.map((era) => (
            <button
              key={era.id}
              onClick={() => handleEraChange(era.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedEra === era.id && !activeQuery
                  ? 'bg-amber-500 text-zinc-950'
                  : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
              }`}
            >
              {era.label}
            </button>
          ))}
        </div>

        {/* Secondary Controls: Genre, Sort & Result Count */}
        <div className="mt-4 flex flex-col gap-3 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-400 sm:text-sm">
            {activeQuery ? (
              <>
                Showing search results for{' '}
                <span className="font-semibold text-white">“{activeQuery}”</span> (
                {totalResults.toLocaleString()} titles)
              </>
            ) : (
              <>
                Browsing{' '}
                <span className="font-semibold text-amber-400">
                  {totalResults.toLocaleString()}
                </span>{' '}
                indexed films & trailers
              </>
            )}
          </p>

          {!activeQuery && (
            <div className="flex flex-wrap gap-2.5">
              <select
                value={selectedGenre}
                onChange={(e) => {
                  setSelectedGenre(e.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-200 focus:border-amber-500 focus:outline-none sm:text-sm"
              >
                <option value="">All Genres</option>
                {genres.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-200 focus:border-amber-500 focus:outline-none sm:text-sm"
              >
                <option value="popularity.desc">Most Popular</option>
                <option value="primary_release_date.desc">Newest (2026+ First)</option>
                <option value="primary_release_date.asc">Oldest (Silent Era First)</option>
                <option value="vote_average.desc">Highest Rated</option>
              </select>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-300">
            {error} — Ensure <code className="font-mono">TMDB_API_KEY</code> is set in{' '}
            <code className="font-mono">.env.local</code>.
          </div>
        )}

        {/* Responsive Poster Grid */}
        {loading ? (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[2/3] animate-pulse rounded-xl bg-zinc-900"
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onSelect={(id) => setSelectedMovieId(id)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              disabled={page <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 disabled:opacity-40 hover:border-amber-500"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>

            <span className="text-xs text-zinc-400 sm:text-sm">
              Page <strong className="text-white">{page}</strong> of{' '}
              <strong className="text-white">{totalPages}</strong>
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 disabled:opacity-40 hover:border-amber-500"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </main>

      {/* Footer Attribution */}
      <footer className="mt-16 border-t border-zinc-900 py-8 text-center text-xs text-zinc-500">
        IMYT Trailer Archive • Powered by the{' '}
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noreferrer"
          className="text-zinc-400 underline hover:text-amber-400"
        >
          TMDB API
        </a>
      </footer>

      {/* Trailer & Cast/Crew Modal */}
      <TrailerModal
        movieId={selectedMovieId}
        onClose={() => setSelectedMovieId(null)}
      />
    </div>
  );
}