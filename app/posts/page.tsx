import PostCard from '@/components/PostCard';

/**
 * Posts Page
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
      <h1 className="mb-3">Dynamic Routing</h1>
      <p className="text-secondary mb-6">Next.js file-based routing with dynamic segments.</p>

      <div className="space-y-4">
        <section>
          <h2 className="text-xl font-semibold text-primary mb-2.5">Available Posts</h2>
          <ul className="flex flex-col md:flex-row gap-4">
            {posts.map((slug) => (
              <li key={slug} className="flex-1">
                <PostCard slug={slug} />
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="text-xl font-semibold text-primary mb-2.5">How It Works</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-primary mb-1.5 text-sm">File Structure</h3>
              <div className="card-outline p-3 text-sm font-mono">
                app/posts/[slug]/page.tsx → /posts/:slug
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1.5 text-sm">Parameter Extraction</h3>
              <div className="card-outline p-3">
                <pre className="text-sm text-primary overflow-x-auto">
{`export default async function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
}`}
                </pre>
              </div>
              <p className="text-xs text-secondary mt-1.5">
                Note: In Next.js 15+, params is a Promise - must await it
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


