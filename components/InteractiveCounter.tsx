'use client';

import { useState, useEffect } from 'react';

/**
 * Interactive Counter Component
 * 
 * WHY 'use client' IS REQUIRED:
 * 
 * 1. useState Hook: This component uses React's useState hook to manage
 *    component state. State management requires client-side JavaScript.
 * 
 * 2. Event Handlers: The onClick handlers need to run in the browser
 *    to respond to user interactions (button clicks).
 * 
 * 3. useEffect Hook: The useEffect hook runs side effects (like logging)
 *    that need to execute in the browser environment.
 * 
 * 4. Browser APIs: Any browser-specific APIs (localStorage, window, etc.)
 *    require client-side execution.
 * 
 * Without 'use client', Next.js would try to render this on the server,
 * which doesn't have access to browser APIs or user interactions.
 */

export default function InteractiveCounter() {
  const [count, setCount] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    // This effect runs in the browser only
    setLastUpdated(new Date().toLocaleTimeString());
  }, [count]);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => prev - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="space-y-4">
      <div className="card">
        <h3 className="text-xl font-semibold text-primary mb-2.5">Interactive Counter</h3>
        <div className="flex items-center gap-4 mb-3">
          <button
            onClick={decrement}
            className="px-4 py-2 rounded"
            style={{ background: 'var(--button-bg)', color: 'var(--button-text)' }}
          >
            -
          </button>
          <span className="text-2xl font-bold min-w-[60px] text-center" style={{ color: 'var(--foreground)' }}>
            {count}
          </span>
          <button
            onClick={increment}
            className="px-4 py-2 rounded"
            style={{ background: 'var(--button-bg)', color: 'var(--button-text)' }}
          >
            +
          </button>
        </div>
        <button
          onClick={reset}
          className="px-4 py-2 rounded text-sm"
          style={{ background: 'var(--card-text-secondary)', color: 'var(--foreground)' }}
        >
          Reset
        </button>
        {lastUpdated && (
          <p className="text-sm text-secondary mt-3">
            Last updated: {lastUpdated}
          </p>
        )}
      </div>

      <div className="card-info">
        <h4 className="font-semibold mb-1.5 text-sm">Why 'use client' is needed:</h4>
        <ul className="text-sm space-y-0.5 list-disc list-inside">
          <li>Uses useState for component state management</li>
          <li>Uses onClick event handlers for user interactions</li>
          <li>Uses useEffect for side effects (updating timestamp)</li>
          <li>Requires browser environment to function</li>
        </ul>
      </div>
    </div>
  );
}

