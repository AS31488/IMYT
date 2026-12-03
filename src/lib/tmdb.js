const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export const CINEMA_ERAS = [
  { id: 'all', label: 'All Eras (1890–2026+)', gte: '1890-01-01', lte: '2027-12-31' },
  { id: 'silent', label: 'Silent Era (1890–1929)', gte: '1890-01-01', lte: '1929-12-31' },
  { id: 'golden', label: 'Golden Age (1930–1959)', gte: '1930-01-01', lte: '1959-12-31' },
  { id: 'newhollywood', label: 'New Hollywood (1960–1979)', gte: '1960-01-01', lte: '1979-12-31' },
  { id: 'blockbuster', label: 'Blockbuster Era (1980–1999)', gte: '1980-01-01', lte: '1999-12-31' },
  { id: 'modern', label: '2000s–2019', gte: '2000-01-01', lte: '2019-12-31' },
  { id: 'current', label: '2020–2026+', gte: '2020-01-01', lte: '2027-12-31' },
];

export async function fetchFromTMDB(endpoint, params = {}) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error('Missing TMDB_API_KEY in environment variables.');
  }

  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.set('api_key', apiKey);
  url.searchParams.set('language', 'en-US');

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  const res = await fetch(url.toString(), {
    next: { revalidate: 3600 }, // Cache responses for 1 hour
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}