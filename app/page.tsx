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

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <div className="text-center mb-8">
        <h1 className="mb-3">Welcome to Zendecoder</h1>
        <p className="text-lg font-medium text-primary mb-2">Decoding Technology Architecture and Dependencies</p>
        <p className="text-secondary mb-6">A Next.js 16.1.1 Demo App showcasing modern web development features</p>
      </div>

      <div className="card-success mb-6">
        <p className="text-sm mb-2">
          <strong>What&apos;s happening:</strong> This application demonstrates key Next.js 16.1.1 features and best practices.
          Each page is self-explanatory and shows different capabilities.
        </p>
        <ul className="text-sm space-y-0.5 list-disc list-inside">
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
        <Link href="/about" className="card block">
          <h3 className="text-lg font-semibold text-primary mb-1.5">About</h3>
          <p className="text-secondary text-sm">Learn about Michael, AWP, and ONE-FRONT.COM</p>
        </Link>
        <Link href="/client-demo" className="card block">
          <h3 className="text-lg font-semibold text-primary mb-1.5">Client Components</h3>
          <p className="text-secondary text-sm">See when and why to use &apos;use client&apos;</p>
        </Link>
        <Link href="/gallery" className="card block">
          <h3 className="text-lg font-semibold text-primary mb-1.5">Image Optimization</h3>
          <p className="text-secondary text-sm">Automatic image optimization with next/image</p>
        </Link>
        <Link href="/api-demo" className="card block">
          <h3 className="text-lg font-semibold text-primary mb-1.5">API Routes</h3>
          <p className="text-secondary text-sm">Serverless functions demonstration</p>
        </Link>
        <Link href="/posts" className="card block">
          <h3 className="text-lg font-semibold text-primary mb-1.5">Dynamic Routing</h3>
          <p className="text-secondary text-sm">File-based routing with dynamic segments</p>
        </Link>
        <Link href="/react-vs-next" className="card block">
          <h3 className="text-lg font-semibold text-primary mb-1.5">React vs Next.js</h3>
          <p className="text-secondary text-sm">Compare client-side vs server-side data fetching</p>
        </Link>
        </div>
    </div>
  );
}
