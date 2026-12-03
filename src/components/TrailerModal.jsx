'use client';

import { useEffect, useState } from 'react';
import { X, Play, Clock, Calendar, Star, Users, Clapperboard, Film } from 'lucide-react';

export default function TrailerModal({ movieId, onClose }) {
    const [movie, setMovie] = useState(null);
    const [activeVideo, setActiveVideo] = useState(null);
    const [activeTab, setActiveTab] = useState('cast');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!movieId) return;
        setLoading(true);

        fetch(`/api/movies/${movieId}`)
            .then((res) => res.json())
            .then((data) => {
                setMovie(data);
                setActiveVideo(data.trailers?.[0] || null);
            })
            .finally(() => setLoading(false));
    }, [movieId]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!movieId) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md overflow-y-auto"
            onClick={onClose}
        >
            <div
                className="relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute top-3 right-3 z-20 rounded-full bg-black/70 p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
                >
                    <X className="h-5 w-5" />
                </button>

                {loading || !movie ? (
                    <div className="flex h-96 items-center justify-center">
                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
                    </div>
                ) : (
                    <div className="max-h-[90vh] overflow-y-auto">
                        {/* 16:9 Video Player */}
                        <div className="relative aspect-video w-full bg-black">
                            {activeVideo ? (
                                <iframe
                                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.key}?autoplay=1&rel=0`}
                                    title={activeVideo.name || movie.title}
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                    className="h-full w-full border-0"
                                />
                            ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-zinc-900 p-6 text-center text-zinc-400">
                                    <Film className="h-12 w-12 text-zinc-600" />
                                    <p className="text-sm sm:text-base">
                                        No playable YouTube trailer indexed on TMDB for this title yet.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Multiple Trailers / Teasers Switcher */}
                        {movie.trailers?.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto border-b border-zinc-800 bg-zinc-900/70 px-4 py-3 sm:px-6">
                                {movie.trailers.map((video) => (
                                    <button
                                        key={video.id}
                                        onClick={() => setActiveVideo(video)}
                                        className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${activeVideo?.id === video.id
                                                ? 'bg-amber-500 text-zinc-950'
                                                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                                            }`}
                                    >
                                        <Play className="h-3 w-3 fill-current" />
                                        {video.type}: {video.name}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Movie Metadata & Synopsis */}
                        <div className="p-5 sm:p-8">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div>
                                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                        {movie.title}
                                    </h2>
                                    {movie.tagline && (
                                        <p className="mt-1 text-sm italic text-amber-400/90">
                                            “{movie.tagline}”
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-300">
                                    {movie.releaseDate && (
                                        <span className="flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1 border border-zinc-800">
                                            <Calendar className="h-3.5 w-3.5 text-amber-400" />
                                            {movie.releaseDate}
                                        </span>
                                    )}
                                    {movie.runtime > 0 && (
                                        <span className="flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1 border border-zinc-800">
                                            <Clock className="h-3.5 w-3.5 text-amber-400" />
                                            {movie.runtime} min
                                        </span>
                                    )}
                                    {movie.voteAverage > 0 && (
                                        <span className="flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1 border border-zinc-800 font-semibold text-amber-400">
                                            <Star className="h-3.5 w-3.5 fill-amber-400" />
                                            {movie.voteAverage.toFixed(1)}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Genres */}
                            {movie.genres?.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {movie.genres.map((g) => (
                                        <span
                                            key={g.id}
                                            className="rounded-md bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-300"
                                        >
                                            {g.name}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                                {movie.overview || 'No synopsis available for this film.'}
                            </p>

                            {/* Cast & Crew Tabs */}
                            <div className="mt-8 border-t border-zinc-800 pt-6">
                                <div className="flex gap-4 border-b border-zinc-800 pb-3">
                                    <button
                                        onClick={() => setActiveTab('cast')}
                                        className={`flex items-center gap-2 text-sm font-semibold transition ${activeTab === 'cast'
                                                ? 'text-amber-400'
                                                : 'text-zinc-400 hover:text-zinc-200'
                                            }`}
                                    >
                                        <Users className="h-4 w-4" />
                                        Cast ({movie.cast?.length || 0})
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('crew')}
                                        className={`flex items-center gap-2 text-sm font-semibold transition ${activeTab === 'crew'
                                                ? 'text-amber-400'
                                                : 'text-zinc-400 hover:text-zinc-200'
                                            }`}
                                    >
                                        <Clapperboard className="h-4 w-4" />
                                        Crew ({movie.crew?.length || 0})
                                    </button>
                                </div>

                                {activeTab === 'cast' ? (
                                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                                        {movie.cast?.length > 0 ? (
                                            movie.cast.map((person) => (
                                                <div
                                                    key={`${person.id}-${person.character}`}
                                                    className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/60"
                                                >
                                                    {person.profilePath ? (
                                                        <img
                                                            src={`https://image.tmdb.org/t/p/w185${person.profilePath}`}
                                                            alt={person.name}
                                                            className="aspect-[3/4] w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex aspect-[3/4] w-full items-center justify-center bg-zinc-800 text-lg font-bold text-zinc-500">
                                                            {person.name.charAt(0)}
                                                        </div>
                                                    )}
                                                    <div className="p-2.5">
                                                        <p className="line-clamp-1 text-xs font-semibold text-zinc-100">
                                                            {person.name}
                                                        </p>
                                                        <p className="line-clamp-1 text-[11px] text-zinc-400">
                                                            {person.character || 'Cast'}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="col-span-full text-sm text-zinc-500">
                                                No cast information listed.
                                            </p>
                                        )}
                                    </div>
                                ) : (
                                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                                        {movie.crew?.length > 0 ? (
                                            movie.crew.map((member) => (
                                                <div
                                                    key={member.creditId}
                                                    className="flex items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3"
                                                >
                                                    {member.profilePath ? (
                                                        <img
                                                            src={`https://image.tmdb.org/t/p/w185${member.profilePath}`}
                                                            alt={member.name}
                                                            className="h-12 w-12 rounded-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-sm font-bold text-zinc-400">
                                                            {member.name.charAt(0)}
                                                        </div>
                                                    )}
                                                    <div>
                                                        <p className="text-sm font-semibold text-zinc-100">
                                                            {member.name}
                                                        </p>
                                                        <p className="text-xs text-amber-400/90">{member.job}</p>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="col-span-full text-sm text-zinc-500">
                                                No crew information listed.
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}