import { CircleAlert, Clapperboard } from 'lucide-react';
import type { State } from '../hooks/useRecommendations';
import { MovieCard } from './MovieCard';

export function Results({ state, onRetry }: { state: State; onRetry: () => void }) {
  if (state.status === 'loading') {
    return (
      <div className="grid" role="status" aria-label="Loading recommendations">
        <div className="card skeleton" /><div className="card skeleton" />
      </div>
    );
  }
  if (state.status === 'success' && state.movies.length > 0) {
    return <div className="grid">{state.movies.map((m, i) => <MovieCard key={`${m.title}-${i}`} movie={m} />)}</div>;
  }
  if (state.status === 'error') {
    return (
      <div className="placeholder" role="alert">
        <span className="badge danger"><CircleAlert size={40} aria-hidden /></span>
        <h2>No picks this time</h2>
        <p>{state.message}</p>
        <button className="primary" onClick={onRetry}>Try again</button>
      </div>
    );
  }
  const empty = state.status === 'success';
  return (
    <div className="placeholder">
      <span className="badge"><Clapperboard size={40} aria-hidden /></span>
      <h2>{empty ? 'No movies found' : 'Your picks will appear here'}</h2>
      <p>{empty ? 'Change your description, genre or mood and try again.'
        : 'Set your genre, mood, and describe what you want — then hit Get recommendations.'}</p>
    </div>
  );
}
