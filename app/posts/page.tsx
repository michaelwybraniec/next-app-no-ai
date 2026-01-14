import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Dynamic Routing",
  description: "Learn about Next.js file-based routing with dynamic segments. See how to create dynamic routes using [slug] patterns and extract URL parameters in your pages.",
  keywords: ["Next.js", "Dynamic Routing", "File-based Routing", "Dynamic Segments", "URL Parameters", "Next.js Routing"],
  openGraph: {
    title: "Dynamic Routing | Zendecoder",
    description: "Learn about Next.js file-based routing with dynamic segments and URL parameter extraction.",
    url: "https://zendecoder.com/posts",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dynamic Routing | Zendecoder",
    description: "Learn about Next.js file-based routing with dynamic segments.",
  },
};

export default function PostsPage() {
  const posts = ['hello-world', 'nextjs-demo', 'react-19'];
  
  return (
    <div className="page-container">
      <h1>Dynamic Routing</h1>
      <p className="text-secondary">Next.js file-based routing with dynamic segments. This page includes SEO metadata for better discoverability.</p>

      <div className="space-y-4">
        <section>
          <h2 className="text-xl font-semibold text-primary">Available Posts</h2>
          <ul className="flex flex-col md:flex-row gap-4">
            {posts.map((slug) => (
              <li key={slug} className="flex-1">
                <PostCard slug={slug} />
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="text-xl font-semibold text-primary">How It Works</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-primary text-sm">File Structure</h3>
              <div className="card-outline p-3 text-sm font-mono">
                app/posts/[slug]/page.tsx → /posts/:slug
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-primary text-sm">Parameter Extraction</h3>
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


