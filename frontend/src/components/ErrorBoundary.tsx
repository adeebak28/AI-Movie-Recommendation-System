import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="placeholder" role="alert">
        <h2>The page stopped working</h2>
        <button className="primary" onClick={() => location.reload()}>Reload page</button>
      </div>
    );
  }
}
