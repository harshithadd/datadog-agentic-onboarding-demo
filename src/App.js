import React from 'react';
import { ErrorBoundary } from '@datadog/browser-rum-react';

function ErrorFallback({ resetError, error }) {
  return (
    <p>
      Oops, something went wrong! <strong>{String(error)}</strong> <button onClick={resetError}>Retry</button>
    </p>
  );
}

function App() {
  return (
    <ErrorBoundary fallback={ErrorFallback}>
      <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
        <h1>Test React App</h1>
        <p>A minimal app for testing Datadog Agentic Onboarding.</p>
        <button
          type="button"
          onClick={() => {
            throw new Error('Datadog Setup Verification Test Error');
          }}
        >
          Datadog Test Error
        </button>
      </div>
    </ErrorBoundary>
  );
}

export default App;
