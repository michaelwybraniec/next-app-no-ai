import Link from 'next/link';

/**
 * Posts List Page - Dynamic Routing Introduction
 * 
 * This page demonstrates the entry point for dynamic routing.
 * 
 * DYNAMIC ROUTING CONCEPTS:
 * 
 * 1. File-Based Routing:
 *    - Next.js uses file system for routing
 *    - app/posts/page.tsx → /posts
 *    - app/posts/[slug]/page.tsx → /posts/:slug
 * 
 * 2. Dynamic Segments:
 *    - Use [param] folder name for dynamic routes
 *    - [slug] captures the URL segment
 *    - Multiple segments: [category]/[slug]
 * 
 * 3. Route Matching:
 *    - /posts/hello-world → matches [slug] with "hello-world"
 *    - /posts/nextjs-demo → matches [slug] with "nextjs-demo"
 *    - Automatic code splitting per route
 * 
 * 4. Type Safety:
 *    - params is typed in TypeScript
 *    - In Next.js 15+, params is a Promise
 *    - Must await params before using
 */

export default function PostsPage() {
  const posts = ['hello-world', 'nextjs-demo', 'react-19'];
  
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-4">
        Dynamic Routing Demo
      </h1>
      
      <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg mb-8 border border-indigo-200 dark:border-indigo-800">
        <p className="text-sm text-indigo-800 dark:text-indigo-200 mb-2">
          <strong>What's happening:</strong> This page lists posts that link to dynamic routes.
          Each link goes to <code className="bg-indigo-100 dark:bg-indigo-800 px-1 rounded">/posts/[slug]</code>{' '}
          where [slug] is a dynamic segment.
        </p>
        <ul className="text-sm text-indigo-800 dark:text-indigo-200 space-y-1 list-disc list-inside">
          <li>File structure: <code>app/posts/[slug]/page.tsx</code></li>
          <li>URL pattern: <code>/posts/:slug</code></li>
          <li>Automatic code splitting per route</li>
          <li>Type-safe parameter extraction</li>
        </ul>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
            Available Posts
          </h2>
          <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-6">
            Click on any post to see dynamic routing in action:
          </p>
          <ul className="space-y-3">
            {posts.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/posts/${slug}`}
                  className="text-lg text-blue-600 dark:text-blue-400 hover:underline transition-colors block p-3 bg-zinc-100 dark:bg-zinc-800 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700"
                >
                  {slug} →
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
            How Dynamic Routing Works
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                1. File Structure
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded text-sm font-mono">
                app/<br/>
                └── posts/<br/>
                    ├── page.tsx          → /posts<br/>
                    └── [slug]/<br/>
                        └── page.tsx       → /posts/:slug
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                2. Route Matching
              </h3>
              <ul className="text-sm text-zinc-700 dark:text-zinc-300 space-y-1 list-disc list-inside">
                <li><code>/posts</code> → matches <code>app/posts/page.tsx</code></li>
                <li><code>/posts/hello-world</code> → matches <code>app/posts/[slug]/page.tsx</code> with slug="hello-world"</li>
                <li><code>/posts/nextjs-demo</code> → matches <code>app/posts/[slug]/page.tsx</code> with slug="nextjs-demo"</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-black dark:text-zinc-50 mb-2">
                3. Parameter Extraction
              </h3>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded">
                <pre className="text-sm text-zinc-900 dark:text-zinc-50 overflow-x-auto">
{`export default async function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  // slug = "hello-world" for /posts/hello-world
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

