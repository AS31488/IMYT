import { NextResponse } from 'next/server';
import { CINEMA_ERAS, fetchFromTMDB } from '@/lib/tmdb';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query')?.trim() || '';
    const eraId = searchParams.get('era') || 'all';
    const genre = searchParams.get('genre') || '';
    const sortBy = searchParams.get('sortBy') || 'popularity.desc';
    const page = searchParams.get('page') || '1';

    let data;

    if (query) {
      data = await fetchFromTMDB('/search/movie', {
        query,
        page,
        include_adult: 'false',
      });
    } else {
      const selectedEra = CINEMA_ERAS.find((e) => e.id === eraId) || CINEMA_ERAS[0];
      data = await fetchFromTMDB('/discover/movie', {
        page,
        sort_by: sortBy,
        'primary_release_date.gte': selectedEra.gte,
        'primary_release_date.lte': selectedEra.lte,
        with_genres: genre,
        include_adult: 'false',
        include_video: 'true',
      });
    }

    // Also fetch official genre list for the filter dropdown
    const genreData = await fetchFromTMDB('/genre/movie/list');

    return NextResponse.json({
      results: data.results || [],
      page: data.page || 1,
      totalPages: Math.min(data.total_pages || 1, 500),
      totalResults: data.total_results || 0,
      genres: genreData.genres || [],
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to load movies' },
      { status: 500 }
    );
  }
}