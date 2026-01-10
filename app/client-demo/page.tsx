import type { Metadata } from 'next';
import InteractiveCounter from '@/components/InteractiveCounter';

export const metadata: Metadata = {
  title: 'Client Components',
};

/**
 * Client Page
 * 
 * This page demonstrates when and why you need 'use client' in Next.js.
 * 
 * KEY CONCEPTS:
 * 
 * 1. Server Components (Default):
 *    - Render on the server
 *    - No JavaScript sent to client (smaller bundles)
 *    - Can't use hooks, event handlers, or browser APIs
 *    - Better for static content, SEO, performance
 * 
 * 2. Client Components ('use client'):
 *    - Render in the browser
 *    - Can use React hooks (useState, useEffect, etc.)
 *    - Can handle user interactions (onClick, onChange, etc.)
 *    - Can access browser APIs (localStorage, window, etc.)
 *    - Required for interactive features
 * 
 * 3. When to Use 'use client':
 *    - Interactive components (buttons, forms, counters)
 *    - Components using React hooks
 *    - Components with event handlers
 *    - Components accessing browser APIs
 *    - Components using third-party libraries that require client-side
 * 
 * 4. Best Practice:
 *    - Keep most components as Server Components (default)
 *    - Only mark components as Client Components when necessary
 *    - Place 'use client' at the top of the file
 *    - Create small, focused Client Components
 */

export default function ClientPage() {
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
        Client Components
      </h1>
      <p className="text-lg mb-8" style={{ color: 'var(--card-text-secondary)' }}>
        This page demonstrates when and why you need{' '}
        <code className="px-2 py-1 rounded" style={{ background: 'var(--code-bg)' }}>
          'use client'
        </code>{' '}
        in Next.js App Router.
      </p>

      <div className="space-y-6">
        <section className="card">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            Server Components vs Client Components
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card-outline p-4">
              <h3 className="font-semibold mb-2" style={{ color: 'var(--success-text)' }}>
                Server Components (Default)
              </h3>
              <ul className="text-sm text-secondary space-y-1 list-disc list-inside">
                <li>Render on the server</li>
                <li>No JavaScript sent to client</li>
                <li>Smaller bundle sizes</li>
                <li>Better SEO</li>
                <li>Faster initial load</li>
                <li>Can't use hooks or event handlers</li>
              </ul>
            </div>
            <div className="card-outline p-4">
              <h3 className="font-semibold mb-2" style={{ color: 'var(--info-text)' }}>
                Client Components ('use client')
              </h3>
              <ul className="text-sm text-secondary space-y-1 list-disc list-inside">
                <li>Render in the browser</li>
                <li>JavaScript sent to client</li>
                <li>Can use React hooks</li>
                <li>Can handle user interactions</li>
                <li>Can access browser APIs</li>
                <li>Required for interactivity</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
            Interactive Example
          </h2>
          <p className="mb-4" style={{ color: 'var(--card-text-secondary)' }}>
            The counter below requires{' '}
            <code className="px-2 py-1 rounded" style={{ background: 'var(--code-bg)' }}>
              'use client'
            </code>{' '}
            because it uses:
          </p>
          <InteractiveCounter />
        </section>

        <section className="card">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            When to Use 'use client'
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="font-bold" style={{ color: 'var(--success-text)' }}>✓</span>
              <div>
                <strong style={{ color: 'var(--foreground)' }}>
                  Interactive Components:
                </strong>
                <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
                  Buttons, forms, counters, dropdowns that respond to user input
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold" style={{ color: 'var(--success-text)' }}>✓</span>
              <div>
                <strong style={{ color: 'var(--foreground)' }}>
                  React Hooks:
                </strong>
                <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
                  useState, useEffect, useContext, useReducer, etc.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold" style={{ color: 'var(--success-text)' }}>✓</span>
              <div>
                <strong style={{ color: 'var(--foreground)' }}>
                  Event Handlers:
                </strong>
                <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
                  onClick, onChange, onSubmit, onFocus, etc.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold" style={{ color: 'var(--success-text)' }}>✓</span>
              <div>
                <strong style={{ color: 'var(--foreground)' }}>
                  Browser APIs:
                </strong>
                <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
                  localStorage, window, document, navigator, etc.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="font-bold" style={{ color: 'var(--success-text)' }}>✓</span>
              <div>
                <strong style={{ color: 'var(--foreground)' }}>
                  Third-party Libraries:
                </strong>
                <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
                  Libraries that require client-side execution
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="card-warning">
          <h2 className="text-2xl font-semibold mb-4">
            Best Practices
          </h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>→</span>
              <span>
                <strong>Default to Server Components:</strong> Most components
                should be Server Components for better performance
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>→</span>
              <span>
                <strong>Use 'use client' only when needed:</strong> Mark
                components as Client Components only when they require
                interactivity or browser APIs
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>→</span>
              <span>
                <strong>Keep Client Components small:</strong> Create focused,
                reusable Client Components and compose them in Server Components
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>→</span>
              <span>
                <strong>Place 'use client' at the top:</strong> The directive
                must be the first line in the file
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

