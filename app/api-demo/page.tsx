/**
 * API Demo Page - Serverless Functions
 * 
 * This page demonstrates Next.js API Routes (serverless functions).
 * 
 * KEY CONCEPTS:
 * 
 * 1. API Routes Location:
 *    - Create files in app/api/ directory
 *    - File structure: app/api/route-name/route.ts
 *    - Each route.ts exports HTTP method handlers (GET, POST, etc.)
 * 
 * 2. Serverless Functions:
 *    - Run on server (not in browser)
 *    - Zero configuration needed
 *    - Automatically deployed as serverless functions
 *    - Can access environment variables, databases, etc.
 * 
 * 3. HTTP Methods:
 *    - GET: export async function GET()
 *    - POST: export async function POST()
 *    - PUT, DELETE, PATCH: same pattern
 * 
 * 4. Response Types:
 *    - NextResponse.json() for JSON
 *    - NextResponse.text() for text
 *    - NextResponse.redirect() for redirects
 * 
 * 5. Caching:
 *    - cache: 'no-store' - always fetch fresh data
 *    - cache: 'force-cache' - cache indefinitely
 *    - revalidate: 60 - revalidate every 60 seconds (ISR)
 */

async function getData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/hello`, {
    cache: 'no-store' // Always fetch fresh data (no caching)
  });
  return res.json();
}

export default async function ApiDemoPage() {
  const data = await getData();
  
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-4">
        API Routes Demo
      </h1>
      
      <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg mb-8 border border-purple-200 dark:border-purple-800">
        <p className="text-sm text-purple-800 dark:text-purple-200 mb-2">
          <strong>What's happening:</strong> This Server Component fetches data from{' '}
          <code className="bg-purple-100 dark:bg-purple-800 px-1 rounded">/api/hello</code>{' '}
          which is a serverless function.
        </p>
        <ul className="text-sm text-purple-800 dark:text-purple-200 space-y-1 list-disc list-inside">
          <li>API route runs on the server (not in browser)</li>
          <li>No CORS issues (same origin)</li>
          <li>Can access environment variables, databases, etc.</li>
          <li>Automatically deployed as serverless function</li>
        </ul>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
            API Response
          </h2>
          <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
            <pre className="text-sm text-zinc-900 dark:text-zinc-50 overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
            How API Routes Work
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                1. Create API Route File
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded text-sm">
                <code className="text-zinc-900 dark:text-zinc-50">
                  app/api/hello/route.ts
                </code>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                2. Export HTTP Method Handler
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded">
                <pre className="text-sm text-zinc-900 dark:text-zinc-50 overflow-x-auto">
{`import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: 'Hello from API!'
  });
}`}
                </pre>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                3. Use in Server Components
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded">
                <pre className="text-sm text-zinc-900 dark:text-zinc-50 overflow-x-auto">
{`async function getData() {
  const res = await fetch('/api/hello');
  return res.json();
}

export default async function Page() {
  const data = await getData();
  return <div>{data.message}</div>;
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
            Benefits of API Routes
          </h2>
          <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">✓</span>
              <span><strong>Zero Configuration:</strong> No need to set up separate API server</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">✓</span>
              <span><strong>Serverless:</strong> Automatically scales, pay per use</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">✓</span>
              <span><strong>Type-Safe:</strong> Full TypeScript support</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">✓</span>
              <span><strong>Same Origin:</strong> No CORS issues</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400">✓</span>
              <span><strong>Environment Access:</strong> Can use server-side env variables</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

