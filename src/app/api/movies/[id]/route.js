import { NextResponse } from 'next/server';
import { fetchFromTMDB } from '@/lib/tmdb';

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const movie = await fetchFromTMDB(`/movie/${id}`, {
      append_to_response: 'videos,credits',
    });

    // Filter YouTube videos and prioritize official Trailers -> Teasers -> Clips
    const allVideos = (movie.videos?.results || []).filter(
      (v) => v.site === 'YouTube'
    );

    const priority = { Trailer: 1, Teaser: 2, Clip: 3, Featurette: 4 };
    const trailers = allVideos.sort(
      (a, b) => (priority[a.type] || 99) - (priority[b.type] || 99)
    );

    // Extract top 18 cast members
    const cast = (movie.credits?.cast || []).slice(0, 18).map((person) => ({
      id: person.id,
      name: person.name,
      character: person.character,
      profilePath: person.profile_path,
    }));

    // Extract key crew roles
    const keyJobs = [
      'Director',
      'Screenplay',
      'Writer',
      'Producer',
      'Director of Photography',
      'Original Music Composer',
    ];
    const crew = (movie.credits?.crew || [])
      .filter((member) => keyJobs.includes(member.job))
      .slice(0, 12)
      .map((member) => ({
        creditId: member.credit_id,
        name: member.name,
        job: member.job,
        profilePath: member.profile_path,
      }));

    return NextResponse.json({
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
      crew,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch movie details' },
      { status: 500 }
    );
  }
}