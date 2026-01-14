'use client';

import { useState } from 'react';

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

  const increment = () => {
    setCount((prev) => prev + 1);
    setLastUpdated(new Date().toLocaleTimeString());
  };

  const decrement = () => {
    setCount((prev) => prev - 1);
    setLastUpdated(new Date().toLocaleTimeString());
  };

  const reset = () => {
    setCount(0);
    setLastUpdated(new Date().toLocaleTimeString());
  };

  return (
    <div className="space-y-4">
      <div className="card">
        <h3 className="text-xl font-semibold text-primary mb-2.5">Interactive Counter</h3>
        <div className="flex items-center gap-4 mb-3">
          <button
            onClick={decrement}
            className="btn"
            aria-label="Decrement"
          >
            -
          </button>
          <span className="text-2xl font-bold min-w-[60px] text-center" style={{ color: 'var(--foreground)' }}>
            {count}
          </span>
          <button
            onClick={increment}
            className="btn"
            aria-label="Increment"
          >
            +
          </button>
        </div>
        <button
          onClick={reset}
          className="btn btn-sm"
          aria-label="Reset counter"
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
        <h4 className="font-semibold mb-1.5 text-sm">Why &apos;use client&apos; is needed:</h4>
        <ul className="text-sm space-y-0.5 list-disc list-inside">
          <li>Uses useState for component state management</li>
          <li>Uses onClick event handlers for user interactions</li>
          <li>Updates timestamp on user interactions</li>
          <li>Requires browser environment to function</li>
        </ul>
      </div>
    </div>
  );
}

