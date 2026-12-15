import { useEffect, useRef, useState } from 'react';
import { fetchRecommendations } from '../api/recommend';
import type { Movie, Preferences } from '../types';

export type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; movies: Movie[] }
  | { status: 'error'; message: string };

export function useRecommendations() {
  const [state, setState] = useState<State>({ status: 'idle' });
  const controller = useRef<AbortController | null>(null);
  const last = useRef<Preferences | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  async function submit(prefs: Preferences) {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    last.current = prefs;
    setState({ status: 'loading' });

    try {
      const movies = await fetchRecommendations(prefs, current.signal);
      if (!current.signal.aborted) setState({ status: 'success', movies });
    } catch (error) {
      if (current.signal.aborted) return;
      setState({ status: 'error', message: error instanceof Error ? error.message : 'Something went wrong. Try again.' });
    }
  }

  const retry = () => { if (last.current) void submit(last.current); };
  return { state, submit, retry };
}
