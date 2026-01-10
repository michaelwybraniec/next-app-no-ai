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
    <div className="space-y-6">
      <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-4">
          Interactive Counter
        </h3>
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={decrement}
            className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black rounded hover:opacity-80 transition-opacity"
          >
            -
          </button>
          <span className="text-3xl font-bold text-black dark:text-zinc-50 min-w-[60px] text-center">
            {count}
          </span>
          <button
            onClick={increment}
            className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black rounded hover:opacity-80 transition-opacity"
          >
            +
          </button>
        </div>
        <button
          onClick={reset}
          className="px-4 py-2 bg-zinc-600 dark:bg-zinc-400 text-white dark:text-black rounded hover:opacity-80 transition-opacity text-sm"
        >
          Reset
        </button>
        {lastUpdated && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-4">
            Last updated: {lastUpdated}
          </p>
        )}
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
          Why 'use client' is needed:
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 list-disc list-inside">
          <li>Uses useState for component state management</li>
          <li>Uses onClick event handlers for user interactions</li>
          <li>Uses useEffect for side effects (updating timestamp)</li>
          <li>Requires browser environment to function</li>
        </ul>
      </div>
    </div>
  );
}

