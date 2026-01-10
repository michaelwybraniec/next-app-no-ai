import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Post: ${slug}`,
  };
}

/**
 * Post Page
 * 
 * This page demonstrates dynamic route parameters in Next.js.
 * 
 * KEY CONCEPTS:
 * 
 * 1. Dynamic Segments:
 *    - Folder name [slug] creates a dynamic route
 *    - URL: /posts/hello-world → slug = "hello-world"
 *    - URL: /posts/nextjs-demo → slug = "nextjs-demo"
 * 
 * 2. Parameter Access:
 *    - In Next.js 15+, params is a Promise
 *    - Must await params before accessing values
 *    - Type-safe with TypeScript
 * 
 * 3. Multiple Segments:
 *    - [category]/[slug] → { category: string, slug: string }
 *    - [...slug] → catch-all routes (array)
 *    - [[...slug]] → optional catch-all
 * 
 * 4. Server Component:
 *    - This is a Server Component (default)
 *    - Renders on server with the slug value
 *    - No client-side JavaScript needed
 *    - Better SEO and performance
 */

export default async function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  // In Next.js 15+, params is a Promise - must await
  const { slug } = await params;
  
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
        Post: {slug}
      </h1>
      
      <div className="card-indigo mb-8">
        <p className="text-sm mb-2">
          <strong>Dynamic Route Active:</strong> The slug parameter "{slug}" was extracted from the URL.
        </p>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>URL: <code className="px-1 rounded opacity-80">/posts/{slug}</code></li>
          <li>File: <code className="px-1 rounded opacity-80">app/posts/[slug]/page.tsx</code></li>
          <li>Parameter: <code className="px-1 rounded opacity-80">slug = "{slug}"</code></li>
          <li>Rendered on: Server (Server Component)</li>
        </ul>
      </div>

      <div className="space-y-6">
        <section className="card">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            How This Works
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-primary mb-2">
                1. File Structure Creates Route
              </h3>
              <div className="card-outline p-3 text-sm font-mono text-primary">
                app/posts/[slug]/page.tsx
              </div>
              <p className="text-sm text-secondary mt-2">
                The [slug] folder name creates a dynamic segment
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">
                2. URL Matches Pattern
              </h3>
              <div className="card-outline p-3 text-sm font-mono text-primary">
                /posts/{slug}
              </div>
              <p className="text-sm text-secondary mt-2">
                Any value after /posts/ becomes the slug parameter
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-2">
                3. Extract Parameter (Next.js 15+)
              </h3>
              <div className="card-outline p-3">
                <pre className="text-sm text-primary overflow-x-auto">
{`export default async function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  // Use slug in your component
}`}
                </pre>
              </div>
              <p className="text-sm mt-2" style={{ color: 'var(--card-text-secondary)' }}>
                Note: In Next.js 15+, params is a Promise - must await it
              </p>
            </div>
          </div>
        </section>

        <section className="card-warning">
          <h2 className="text-2xl font-semibold mb-4">
            Dynamic Route Patterns
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <strong className="text-primary">Single Segment:</strong>
              <code className="px-2 py-1 rounded ml-2 opacity-80">[slug]</code>
              <p className="text-secondary mt-1">
                Matches one segment: /posts/hello-world
              </p>
            </div>
            <div>
              <strong className="text-primary">Multiple Segments:</strong>
              <code className="px-2 py-1 rounded ml-2 opacity-80">[category]/[slug]</code>
              <p className="text-secondary mt-1">
                Matches multiple: /posts/tech/nextjs
              </p>
            </div>
            <div>
              <strong className="text-primary">Catch-All:</strong>
              <code className="px-2 py-1 rounded ml-2 opacity-80">[...slug]</code>
              <p className="text-secondary mt-1">
                Matches all segments: /posts/a/b/c → slug = ["a", "b", "c"]
              </p>
            </div>
            <div>
              <strong className="text-primary">Optional Catch-All:</strong>
              <code className="px-2 py-1 rounded ml-2 opacity-80">[[...slug]]</code>
              <p className="text-secondary mt-1">
                Matches zero or more: /posts or /posts/a/b
              </p>
            </div>
          </div>
        </section>

        <section className="card-outline p-4">
          <p className="text-sm text-secondary">
            <strong>Try it:</strong> Change the URL to{' '}
            <code className="px-1 rounded opacity-80">/posts/your-custom-slug</code>{' '}
            and see the page update with your custom slug value!
          </p>
        </section>
      </div>
    </div>
  );
}

