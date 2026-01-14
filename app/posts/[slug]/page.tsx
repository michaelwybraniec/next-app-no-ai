import type { Metadata } from "next";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: title,
    description: `Read about ${title} - A dynamic post page demonstrating Next.js dynamic routing with the slug parameter "${slug}".`,
    keywords: [slug, "Next.js", "Dynamic Routing", "Blog Post", title],
    openGraph: {
      title: `${title} | Zendecoder`,
      description: `Read about ${title} - A dynamic post demonstrating Next.js dynamic routing.`,
      url: `https://zendecoder.com/posts/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${title} | Zendecoder`,
      description: `Read about ${title} - A dynamic post demonstrating Next.js dynamic routing.`,
    },
  };
}

export default async function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  // In Next.js 15+, params is a Promise - must await
  const { slug } = await params;
  
  return (
    <div className="page-container">
      <h1>Post: {slug}</h1>
      <p className="text-secondary">
        This page demonstrates dynamic route parameter extraction from the URL segment.
      </p>
      
      <div className="card-indigo">
        <p className="text-sm">
          <strong>Dynamic Route Active:</strong> The slug parameter &quot;{slug}&quot; was extracted from the URL.
        </p>
        <ul className="text-sm space-y-0.5 list-disc list-inside">
          <li>URL: <code className="px-1 rounded opacity-80">/posts/{slug}</code></li>
          <li>File: <code className="px-1 rounded opacity-80">app/posts/[slug]/page.tsx</code></li>
          <li>Parameter: <code className="px-1 rounded opacity-80">slug = &quot;{slug}&quot;</code></li>
          <li>Rendered on: Server (Server Component)</li>
          <li>SEO metadata is dynamically generated based on the slug - check page source to see unique metadata for this post!</li>
        </ul>
      </div>

      <div className="space-y-4">
        <section className="card">
          <h2 className="text-xl font-semibold text-primary">How This Works</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-primary text-sm">1. File Structure Creates Route</h3>
              <div className="card-outline p-3 text-sm font-mono text-primary">
                app/posts/[slug]/page.tsx
              </div>
              <p className="text-sm text-secondary mt-2">
                The [slug] folder name creates a dynamic segment
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-primary text-sm">2. URL Matches Pattern</h3>
              <div className="card-outline p-3 text-sm font-mono text-primary">
                /posts/{slug}
              </div>
              <p className="text-sm text-secondary mt-2">
                Any value after /posts/ becomes the slug parameter
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-primary text-sm">3. Extract Parameter</h3>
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
              <p className="text-xs text-secondary mt-1.5">
                Note: In Next.js 15+, params is a Promise - must await it
              </p>
            </div>
          </div>
        </section>

        <section className="card-warning">
          <h2 className="text-xl font-semibold">Dynamic Route Patterns</h2>
          <div className="space-y-2 text-sm">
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
                Matches all segments: /posts/a/b/c → slug = [&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]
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

