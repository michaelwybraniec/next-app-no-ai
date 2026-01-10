/**
 * Dynamic Post Page - Route Parameter Extraction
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
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-4">
        Post: {slug}
      </h1>
      
      <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg mb-8 border border-indigo-200 dark:border-indigo-800">
        <p className="text-sm text-indigo-800 dark:text-indigo-200 mb-2">
          <strong>Dynamic Route Active:</strong> The slug parameter "{slug}" was extracted from the URL.
        </p>
        <ul className="text-sm text-indigo-800 dark:text-indigo-200 space-y-1 list-disc list-inside">
          <li>URL: <code className="bg-indigo-100 dark:bg-indigo-800 px-1 rounded">/posts/{slug}</code></li>
          <li>File: <code className="bg-indigo-100 dark:bg-indigo-800 px-1 rounded">app/posts/[slug]/page.tsx</code></li>
          <li>Parameter: <code className="bg-indigo-100 dark:bg-indigo-800 px-1 rounded">slug = "{slug}"</code></li>
          <li>Rendered on: Server (Server Component)</li>
        </ul>
      </div>

      <div className="space-y-6">
        <section className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
            How This Works
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                1. File Structure Creates Route
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded text-sm font-mono text-zinc-900 dark:text-zinc-50">
                app/posts/[slug]/page.tsx
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                The [slug] folder name creates a dynamic segment
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                2. URL Matches Pattern
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded text-sm font-mono text-zinc-900 dark:text-zinc-50">
                /posts/{slug}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                Any value after /posts/ becomes the slug parameter
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                3. Extract Parameter (Next.js 15+)
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded">
                <pre className="text-sm text-zinc-900 dark:text-zinc-50 overflow-x-auto">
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
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                Note: In Next.js 15+, params is a Promise - must await it
              </p>
            </div>
          </div>
        </section>

        <section className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
            Dynamic Route Patterns
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <strong className="text-black dark:text-zinc-50">Single Segment:</strong>
              <code className="bg-yellow-100 dark:bg-yellow-800 px-2 py-1 rounded ml-2">[slug]</code>
              <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                Matches one segment: /posts/hello-world
              </p>
            </div>
            <div>
              <strong className="text-black dark:text-zinc-50">Multiple Segments:</strong>
              <code className="bg-yellow-100 dark:bg-yellow-800 px-2 py-1 rounded ml-2">[category]/[slug]</code>
              <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                Matches multiple: /posts/tech/nextjs
              </p>
            </div>
            <div>
              <strong className="text-black dark:text-zinc-50">Catch-All:</strong>
              <code className="bg-yellow-100 dark:bg-yellow-800 px-2 py-1 rounded ml-2">[...slug]</code>
              <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                Matches all segments: /posts/a/b/c → slug = ["a", "b", "c"]
              </p>
            </div>
            <div>
              <strong className="text-black dark:text-zinc-50">Optional Catch-All:</strong>
              <code className="bg-yellow-100 dark:bg-yellow-800 px-2 py-1 rounded ml-2">[[...slug]]</code>
              <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                Matches zero or more: /posts or /posts/a/b
              </p>
            </div>
          </div>
        </section>

        <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            <strong>Try it:</strong> Change the URL to{' '}
            <code className="bg-zinc-200 dark:bg-zinc-700 px-1 rounded">/posts/your-custom-slug</code>{' '}
            and see the page update with your custom slug value!
          </p>
        </div>
      </div>
    </div>
  );
}

