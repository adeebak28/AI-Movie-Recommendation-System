import { useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { PreferenceForm } from './components/PreferenceForm';
import { Results } from './components/Results';
import { useRecommendations } from './hooks/useRecommendations';
import type { Preferences } from './types';

export default function App() {
  const { state, submit, retry } = useRecommendations();
  const results = useRef<HTMLElement>(null);

  function handleSubmit(prefs: Preferences) {
    void submit(prefs);
    // On phones the results sit below the form, so bring them into view
    if (window.matchMedia('(max-width: 860px)').matches) {
      results.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <main>
      <header>
        <span className="logo"><Sparkles size={48} aria-hidden /></span>
        <h1>AI Movie Picks</h1>
      </header>
      <div className="layout">
        <PreferenceForm loading={state.status === 'loading'} onSubmit={handleSubmit} />
        <section ref={results} aria-live="polite"><Results state={state} onRetry={retry} /></section>
      </div>
    </main>
  );
}
