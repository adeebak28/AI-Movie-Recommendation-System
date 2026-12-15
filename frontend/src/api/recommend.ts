import type { Movie, Preferences } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL ?? '';
const TIMEOUT_MS = 60_000;

const isStrings = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((item) => typeof item === 'string');

function isMovie(value: unknown): value is Movie {
  const m = value as Partial<Movie> | null;
  return !!m && typeof m.title === 'string' && typeof m.year === 'number' &&
    typeof m.rating === 'number' && typeof m.reason === 'string' &&
    isStrings(m.genre) && isStrings(m.cast);
}

export async function fetchRecommendations(prefs: Preferences, signal: AbortSignal): Promise<Movie[]> {
  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), TIMEOUT_MS);
  const abort = () => timeout.abort();
  signal.addEventListener('abort', abort);

  try {
    const res = await fetch(`${BASE_URL}/api/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(prefs),
      signal: timeout.signal,
    });
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      throw new Error(data?.error
        ? 'The server could not create recommendations. Check the backend terminal for the cause, then try again.'
        : `The backend did not respond properly (status ${res.status}). Make sure it is running on port 9000.`);
    }
    if (!Array.isArray(data?.movies) || !data.movies.every(isMovie)) {
      throw new Error('The server sent an unreadable answer. Try again.');
    }
    return data.movies;
  } catch (error) {
    if (signal.aborted) throw error;
    if (timeout.signal.aborted) throw new Error('The request took too long. Try again or ask for fewer movies.');
    if (error instanceof TypeError) throw new Error('Could not reach the server. Check your connection and try again.');
    throw error;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', abort);
  }
}
