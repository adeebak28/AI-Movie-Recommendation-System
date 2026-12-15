import { Film, Star, Users } from 'lucide-react';
import type { Movie } from '../types';

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3>{movie.title}</h3>
        <span className="rating" aria-label={`Rating ${movie.rating} out of 10`}>
          <Star size={16} fill="currentColor" aria-hidden /> {movie.rating.toFixed(1)}
        </span>
      </div>
      <p className="meta"><Film size={18} aria-hidden /> {movie.year}</p>
      <ul className="tags">{movie.genre.map((g) => <li key={g}>{g}</li>)}</ul>
      <p className="meta"><Users size={18} aria-hidden /> {movie.cast.join(' · ')}</p>
      <div className="reason">
        <h4>Why this matches you</h4>
        <p>{movie.reason}</p>
      </div>
    </article>
  );
}
