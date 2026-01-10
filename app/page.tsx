import Link from "next/link";

/**
 * Home Page - Next.js 16.1.1 Demo App
 * 
 * This is a Server Component (default in Next.js App Router).
 * Server Components render on the server, resulting in:
 * - Smaller JavaScript bundles (no client-side JS for this page)
 * - Better SEO (content is in the initial HTML)
 * - Faster initial page load
 * - No hydration needed for static content
 */

export default function Home() {
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-semibold text-black dark:text-zinc-50 mb-4">
          Welcome to Zencoder!
        </h1>
        <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-8">
          A Next.js 16.1.1 Demo App showcasing modern web development features
        </p>
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg mb-8">
        <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
          What This Demo Shows
        </h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          This application demonstrates key Next.js 16.1.1 features and best practices.
          Each page is self-explanatory and shows different capabilities:
        </p>
        <ul className="space-y-2 text-zinc-700 dark:text-zinc-300 list-disc list-inside">
          <li><strong>Server Components:</strong> Default rendering on the server (this page!)</li>
          <li><strong>Client Components:</strong> Interactive components with &apos;use client&apos;</li>
          <li><strong>Image Optimization:</strong> Automatic WebP/AVIF conversion</li>
          <li><strong>API Routes:</strong> Serverless functions</li>
          <li><strong>Dynamic Routing:</strong> File-based routing with parameters</li>
          <li><strong>Loading States:</strong> Built-in loading UI</li>
          <li><strong>Error Boundaries:</strong> Graceful error handling</li>
          <li><strong>SEO:</strong> Enhanced metadata with Open Graph</li>
        </ul>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Link
          href="/about"
          className="p-6 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-2">
            About
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">
            Learn about Michael, AWP, and ONE-FRONT.COM
          </p>
        </Link>
        <Link
          href="/client-demo"
          className="p-6 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-2">
            Client Components
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">
            See when and why to use &apos;use client&apos;
          </p>
        </Link>
        <Link
          href="/gallery"
          className="p-6 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-2">
            Image Optimization
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">
            Automatic image optimization with next/image
          </p>
        </Link>
        <Link
          href="/api-demo"
          className="p-6 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-2">
            API Routes
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">
            Serverless functions demonstration
          </p>
        </Link>
        <Link
          href="/posts"
          className="p-6 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <h3 className="text-xl font-semibold text-black dark:text-zinc-50 mb-2">
            Dynamic Routing
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">
            File-based routing with dynamic segments
          </p>
        </Link>
      </div>
    </div>
  );
}
