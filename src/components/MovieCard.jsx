'use client';

import { Play, Star, Film } from 'lucide-react';

export default function MovieCard({ movie, onSelect }) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'TBA';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'NR';
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <button
      onClick={() => onSelect(movie.id)}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-zinc-900/90 border border-zinc-800/80 text-left transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-xl hover:shadow-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-500"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-800">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-zinc-500">
            <Film className="h-10 w-10" />
            <span className="text-xs font-medium">{movie.title}</span>
          </div>
        )}

        {/* Hover Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-lg">
            <Play className="h-4 w-4 fill-current" />
            Watch Trailer
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-xs font-semibold text-amber-400 backdrop-blur-md">
          <Star className="h-3 w-3 fill-amber-400" />
          {rating}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5">
        <h3 className="line-clamp-1 text-sm font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
          {movie.title}
        </h3>
        <div className="mt-1.5 flex items-center justify-between text-xs text-zinc-400">
          <span>{year}</span>
          <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[11px] text-zinc-300">
            Trailer
          </span>
        </div>
      </div>
    </button>
  );
}