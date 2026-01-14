import type { Metadata } from "next";
import Link from 'next/link';
import { headers } from 'next/headers';

/**
 * API Page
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

export const metadata: Metadata = {
  title: "API Routes",
  description: "Learn about Next.js API Routes (serverless functions). See how to create and use API endpoints in Next.js with zero configuration, automatic deployment, and full TypeScript support.",
  keywords: ["Next.js", "API Routes", "Serverless Functions", "API Endpoints", "Next.js API", "Backend", "REST API"],
  openGraph: {
    title: "API Routes | Zendecoder",
    description: "Learn about Next.js API Routes (serverless functions) with zero configuration and automatic deployment.",
    url: "https://zendecoder.com/api-demo",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "API Routes | Zendecoder",
    description: "Learn about Next.js API Routes (serverless functions) with zero configuration.",
  },
};

async function getBaseUrl() {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const proto = h.get('x-forwarded-proto') ?? 'http';

  if (host) return `${proto}://${host}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

async function getData() {
  try {
    // In Server Components, fetch() requires an absolute URL (Node fetch can't parse "/api/hello").
    const baseUrl = await getBaseUrl();
    const endpointUrl = new URL('/api/hello', baseUrl).toString();

    const res = await fetch(endpointUrl, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!res.ok) {
      throw new Error(`API responded with status: ${res.status}`);
    }
    
    const data = await res.json();
    return { endpointUrl, data };
  } catch (error) {
    console.error('Error fetching API data:', error);
    return {
      message: 'Error loading API data',
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown error',
      fallback: true
    };
  }
}

export default async function ApiPage() {
  const data = await getData();
  
  return (
    <div className="page-container">
      <h1>API Routes</h1>
      <p className="text-secondary">
        This page demonstrates Next.js API Routes (serverless functions) and how to use them in Server Components.
      </p>
      
      <div className="card-purple">
        <p className="text-sm">
          <strong>What&apos;s happening:</strong> This Server Component fetches data from{' '}
          <code className="px-1 rounded opacity-80">/api/hello</code>{' '}
          which is a serverless function.
        </p>
        <ul className="text-sm space-y-0.5 list-disc list-inside">
          <li>API route runs on the server (not in browser)</li>
          <li>No CORS issues (same origin)</li>
          <li>Can access environment variables, databases, etc.</li>
          <li>Automatically deployed as serverless function</li>
          <li>This page includes SEO metadata - check the page source for Open Graph and Twitter card tags!</li>
        </ul>
        <p className="text-sm mt-3">
          <strong>Try the endpoint directly:</strong>{' '}
          <Link className="underline" href="/api/hello">
            /api/hello
          </Link>
        </p>
      </div>

      <div className="space-y-4">
        <section className="card">
          <h2 className="text-xl font-semibold text-primary">API Response</h2>
          <div className="card-outline p-4">
            <pre className="text-sm text-primary overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </section>

        <section className="card">
          <h2 className="text-xl font-semibold text-primary">How API Routes Work</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-primary text-sm">1. Create API Route File</h3>
              <div className="card-outline p-3 text-sm">
                <code className="text-primary">
                  app/api/hello/route.ts
                </code>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-primary text-sm">2. Export HTTP Method Handler</h3>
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
              <h3 className="font-semibold text-primary text-sm">3. Use in Server Components</h3>
              <div className="card-outline p-3">
                <pre className="text-sm text-primary overflow-x-auto">
{`import { headers } from 'next/headers';

async function getBaseUrl() {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const proto = h.get('x-forwarded-proto') ?? 'http';
  return host ? \`\${proto}://\${host}\` : 'http://localhost:3000';
}

async function getData() {
  const baseUrl = await getBaseUrl();
  const res = await fetch(new URL('/api/hello', baseUrl), { cache: 'no-store' });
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
          <h2 className="text-xl font-semibold">Benefits of API Routes</h2>
          <ul className="space-y-1.5 text-sm">
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>✓</span>
              <span><strong>Zero Configuration:</strong> No need to set up separate API server</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>✓</span>
              <span><strong>Serverless:</strong> Automatically scales, pay per use</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>✓</span>
              <span><strong>Type-Safe:</strong> Full TypeScript support</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>✓</span>
              <span><strong>Same Origin:</strong> No CORS issues</span>
            </li>
            <li className="flex items-start gap-2">
              <span style={{ color: 'var(--warning-text)' }}>✓</span>
              <span><strong>Environment Access:</strong> Can use server-side env variables</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

