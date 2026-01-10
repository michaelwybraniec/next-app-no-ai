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
  try {
    // Use relative URL for server-side fetch in Next.js
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/hello`, {
      cache: 'no-store', // Always fetch fresh data (no caching)
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!res.ok) {
      throw new Error(`API responded with status: ${res.status}`);
    }
    
    const data = await res.json();
    return data;
  } catch (error) {
    // Return a fallback object if fetch fails
    console.error('Error fetching API data:', error);
    return {
      message: 'Error loading API data',
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

export default async function ApiDemoPage() {
  const data = await getData();
  
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-4">
        API Routes Demo
      </h1>
      
      <div className="card-purple mb-8">
        <p className="text-sm mb-2">
          <strong>What's happening:</strong> This Server Component fetches data from{' '}
          <code className="px-1 rounded opacity-80">/api/hello</code>{' '}
          which is a serverless function.
        </p>
        <ul className="text-sm space-y-1 list-disc list-inside">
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
          <div className="card-outline p-4">
            <pre className="text-sm text-primary overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </section>

        <section className="card">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            How API Routes Work
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-primary mb-2">
                1. Create API Route File
              </h3>
              <div className="card-outline p-3 text-sm">
                <code className="text-primary">
                  app/api/hello/route.ts
                </code>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">
                2. Export HTTP Method Handler
              </h3>
              <div className="card-outline p-3">
                <pre className="text-sm text-primary overflow-x-auto">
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
              <h3 className="font-semibold text-primary mb-2">
                3. Use in Server Components
              </h3>
              <div className="card-outline p-3">
                <pre className="text-sm text-primary overflow-x-auto">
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

        <section className="card-warning">
          <h2 className="text-2xl font-semibold mb-4">
            Benefits of API Routes
          </h2>
          <ul className="space-y-2">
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

