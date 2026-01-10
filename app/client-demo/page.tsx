import InteractiveCounter from '@/components/InteractiveCounter';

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
      <h1 className="mb-3">Client Components</h1>
      <p className="text-secondary mb-6">
        When and why to use{' '}
        <code className="px-2 py-1 rounded" style={{ background: 'var(--code-bg)' }}>
          'use client'
        </code>{' '}
        in Next.js App Router.
      </p>

      <div className="space-y-4">
        <section className="card">
          <h2 className="text-xl font-semibold text-primary mb-2.5">
            Server vs Client Components
          </h2>
          
          {/* Visual Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm" style={{ borderColor: 'var(--card-border)' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--card-border)' }}>
                  <th className="text-left py-2 px-3 font-semibold text-xs" style={{ color: 'var(--foreground)' }}>
                    What do you need to do?
                  </th>
                  <th className="text-center py-2 px-3 font-semibold text-xs" style={{ color: 'var(--foreground)' }}>
                    Server Component
                  </th>
                  <th className="text-center py-2 px-3 font-semibold text-xs" style={{ color: 'var(--foreground)' }}>
                    Client Component
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Fetch data
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-base" style={{ color: 'var(--warning-text)' }}>⚠</span>
                    <span className="text-[10px] block" style={{ color: 'var(--card-text-secondary)' }}>Not recommended</span>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Access backend resources (directly)
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Keep sensitive information on the server (access tokens, API keys, etc)
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Keep large dependencies on the server / Reduce client-side JavaScript
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Add interactivity and event listeners (
                    <code className="px-1 py-0.5 rounded text-[10px]" style={{ background: 'var(--code-bg)' }}>
                      onClick()
                    </code>
                    ,{' '}
                    <code className="px-1 py-0.5 rounded text-[10px]" style={{ background: 'var(--code-bg)' }}>
                      onChange()
                    </code>
                    , etc)
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Use State and Lifecycle Effects (
                    <code className="px-1 py-0.5 rounded text-[10px]" style={{ background: 'var(--code-bg)' }}>
                      useState()
                    </code>
                    ,{' '}
                    <code className="px-1 py-0.5 rounded text-[10px]" style={{ background: 'var(--code-bg)' }}>
                      useReducer()
                    </code>
                    ,{' '}
                    <code className="px-1 py-0.5 rounded text-[10px]" style={{ background: 'var(--code-bg)' }}>
                      useEffect()
                    </code>
                    , etc)
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Use browser-only APIs
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--card-border)' }}>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Use custom hooks that depend on state, effects, or browser-only APIs
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--card-text)' }}>
                    Use{' '}
                    <span className="px-1.5 py-0.5 rounded text-[10px]" style={{ background: 'var(--info-bg)', color: 'var(--info-text)' }}>
                      React Class components
                    </span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: '#ef4444' }}>✗</span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="text-lg" style={{ color: 'var(--success-text)' }}>✓</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Interactive Example</h2>
          <InteractiveCounter />
        </section>

        <section className="card-warning">
          <h2 className="text-xl font-semibold mb-2.5">Best Practices</h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>→</span>
              <span>
                <strong>Keep Client Components small and focused:</strong> Create reusable Client Components and compose them in Server Components to minimize client-side JavaScript
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>→</span>
              <span>
                <strong>Use 'use client' only when necessary:</strong> Mark components as Client Components only when they require interactivity, hooks, or browser APIs
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

