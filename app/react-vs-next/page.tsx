import type { Metadata } from "next";

/**
 * React vs Next.js - Data Fetching Comparison
 * 
 * This page demonstrates the key differences between:
 * - React: Client-side data fetching with useState and useEffect
 * - Next.js: Server-side data fetching with async/await
 * 
 * Key advantages of Next.js:
 * - Automatic optimization (no unnecessary API calls)
 * - Built-in caching (reuses results across requests)
 * - Better performance and SEO
 */

export const metadata: Metadata = {
  title: "React vs Next.js",
  description: "Compare React client-side data fetching vs Next.js server-side data fetching. Learn about automatic optimization, built-in caching, and performance benefits of Next.js Server Components.",
  keywords: ["React", "Next.js", "Data Fetching", "Server Components", "Client Components", "useState", "useEffect", "Performance", "SEO"],
  openGraph: {
    title: "React vs Next.js | Zendecoder",
    description: "Compare React client-side vs Next.js server-side data fetching. Learn about automatic optimization and built-in caching.",
    url: "https://zendecoder.com/react-vs-next",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "React vs Next.js | Zendecoder",
    description: "Compare React client-side vs Next.js server-side data fetching approaches.",
  },
};

export default function ReactVsNextPage() {
  return (
    <div className="page-container">
      <h1>React vs Next.js</h1>
      <p className="text-secondary">
        Understanding the differences between client-side and server-side data fetching approaches.
      </p>

      <div className="card-info">
        <p className="text-sm">
          <strong>What&apos;s happening:</strong> This page compares two approaches to fetching data:
          traditional React client-side fetching vs Next.js server-side fetching.
        </p>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>React uses useState, useEffect, and client-side JavaScript</li>
          <li>Next.js uses async/await directly in server components</li>
          <li>Next.js automatically optimizes and caches API calls</li>
          <li>This page includes comprehensive SEO metadata - view page source to see Open Graph and Twitter card tags!</li>
        </ul>
      </div>

      <div className="space-y-8">
        {/* React Approach */}
        <section className="card">
          <h2 className="text-xl font-semibold text-primary">React: Client-Side</h2>
          
          <div>
            <p className="text-secondary">
              In a traditional React component, you would need to use hooks like <code>useState</code> and <code>useEffect</code> to fetch data on the client side.
            </p>
            
            <div className="bg-[rgba(0,0,0,0.3)] rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm">
{`import React, { useState, useEffect } from 'react';

function ExamplePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://api.example.com/data');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Fetched Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default ExamplePage;`}
              </pre>
            </div>

            <div className="space-y-2 text-sm text-secondary">
              <p><strong>How it works:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Component mounts on the client (browser)</li>
                <li><code className="code">useEffect</code> runs after the component renders</li>
                <li>API call happens in the browser (client-side)</li>
                <li>State updates trigger re-renders</li>
                <li>User sees loading state, then data or error</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Next.js Approach */}
        <section className="card">
          <h2 className="text-xl font-semibold text-primary">Next.js: Server-Side</h2>
          
          <div>
            <p className="text-secondary">
              In Next.js, you can fetch data directly in server components using <code>async/await</code>. 
              No need for <code>useState</code> or <code>useEffect</code>!
            </p>
            
            <div className="bg-[rgba(0,0,0,0.3)] rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm">
{`async function fetchData() {
  const res = await fetch('https://api.example.com/data');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

// Fetch data directly in the server component
export default async function ExamplePage() {
  const data = await fetchData();

  return (
    <div>
      <h1>Fetched Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`}
              </pre>
            </div>

            <div className="space-y-2 text-sm text-secondary">
              <p><strong>How it works:</strong></p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Component runs on the server (not in the browser)</li>
                <li>Data is fetched before the page is sent to the client</li>
                <li>No client-side JavaScript needed for data fetching</li>
                <li>Content is already in the HTML when it reaches the browser</li>
                <li>Better SEO and faster initial page load</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Key Advantages */}
        <section className="card-success">
          <h2 className="text-xl font-semibold text-primary">Next.js Advantages</h2>
          
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold">1. Automatic Optimization</h3>
              <p className="text-secondary">
                Next.js automatically optimizes your code so that it doesn&apos;t make unnecessary calls to the API. 
                The framework intelligently manages when and how data is fetched, reducing redundant network requests.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">2. Built-in Caching</h3>
              <p className="text-secondary">
                Next.js caches the results of API calls. If someone else comes along and makes the same request, 
                it won&apos;t have to go back to the database or whatever source of truth you are using. This means:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mt-2 text-secondary">
                <li>Faster response times for repeated requests</li>
                <li>Reduced load on your backend/database</li>
                <li>Better performance for all users</li>
                <li>Lower costs (fewer API calls and database queries)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold">3. Additional Benefits</h3>
              <ul className="list-disc list-inside space-y-1 ml-4 text-secondary">
                <li><strong>Smaller JavaScript bundles:</strong> No client-side fetching code needed</li>
                <li><strong>Better SEO:</strong> Content is in the initial HTML</li>
                <li><strong>Faster initial load:</strong> Data is ready before the page renders</li>
                <li><strong>No hydration needed:</strong> Static content doesn&apos;t require client-side JavaScript</li>
                <li><strong>Simpler code:</strong> No need to manage loading and error states manually</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="card">
          <h2 className="text-xl font-semibold text-primary">Quick Comparison</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4">Aspect</th>
                  <th className="text-left py-2 px-4">React (Client-Side)</th>
                  <th className="text-left py-2 px-4">Next.js (Server-Side)</th>
                </tr>
              </thead>
              <tbody className="text-secondary">
                <tr className="border-b">
                  <td className="py-2 px-4 font-medium">Where it runs</td>
                  <td className="py-2 px-4">Browser (client)</td>
                  <td className="py-2 px-4">Server</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-4 font-medium">Hooks needed</td>
                  <td className="py-2 px-4">useState, useEffect</td>
                  <td className="py-2 px-4">None (async/await)</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-4 font-medium">Loading state</td>
                  <td className="py-2 px-4">Manual management</td>
                  <td className="py-2 px-4">Automatic (or use loading.tsx)</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-4 font-medium">Caching</td>
                  <td className="py-2 px-4">Manual (or libraries)</td>
                  <td className="py-2 px-4">Built-in automatic</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-4 font-medium">SEO</td>
                  <td className="py-2 px-4">Limited (client-rendered)</td>
                  <td className="py-2 px-4">Excellent (server-rendered)</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-medium">Bundle size</td>
                  <td className="py-2 px-4">Larger (includes fetch logic)</td>
                  <td className="py-2 px-4">Smaller (server-only code)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

