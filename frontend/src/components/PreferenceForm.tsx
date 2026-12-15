import { useState, type FormEvent } from 'react';
import { Clapperboard, LoaderCircle, WandSparkles } from 'lucide-react';
import type { Preferences } from '../types';

const GENRES = ['Thriller', 'Drama', 'Comedy', 'Action', 'Romance', 'Horror', 'Sci-Fi', 'Mystery', 'Animation', 'Documentary'];
const MOODS = ['Relaxed', 'Happy', 'Excited', 'Romantic', 'Thoughtful', 'Nostalgic', 'Adventurous', 'Sad'];
const MAX_LENGTH = 300;

interface Props {
  loading: boolean;
  onSubmit: (prefs: Preferences) => void;
}

export function PreferenceForm({ loading, onSubmit }: Props) {
  const [prefs, setPrefs] = useState<Preferences>({
    userPrompt: 'Suggest movies for a rainy night', genre: 'Thriller', mood: 'Relaxed', count: 3,
  });
  const [error, setError] = useState('');
  const update = (patch: Partial<Preferences>) => setPrefs((p) => ({ ...p, ...patch }));

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const userPrompt = prefs.userPrompt.trim();
    if (!userPrompt) return setError('Describe what you want to watch.');
    setError('');
    onSubmit({ ...prefs, userPrompt });
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2><Clapperboard size={24} aria-hidden /> Your preferences</h2>
      <label>
        What are you in the mood for?
        <textarea rows={3} maxLength={MAX_LENGTH} value={prefs.userPrompt}
          aria-invalid={!!error} onChange={(e) => update({ userPrompt: e.target.value })} />
      </label>
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="row">
        <label>
          Genre
          <select value={prefs.genre} onChange={(e) => update({ genre: e.target.value })}>
            {GENRES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label>
          Mood
          <select value={prefs.mood} onChange={(e) => update({ mood: e.target.value })}>
            {MOODS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
      </div>
      <label>
        How many movies?
        <select value={prefs.count} onChange={(e) => update({ count: Number(e.target.value) })}>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'movie' : 'movies'}</option>)}
        </select>
      </label>
      <button className="primary" disabled={loading}>
        {loading ? <LoaderCircle className="spin" size={20} aria-hidden /> : <WandSparkles size={20} aria-hidden />}
        {loading ? 'Finding movies…' : 'Get recommendations'}
      </button>
    </form>
  );
}
