import Image from 'next/image';

/**
 * Gallery Page - Image Optimization Demo
 * 
 * This page demonstrates Next.js automatic image optimization using next/image.
 * 
 * KEY FEATURES:
 * 
 * 1. Automatic Format Optimization:
 *    - Converts images to WebP or AVIF (modern formats)
 *    - Falls back to original format if browser doesn't support
 *    - Reduces file size by 30-50% on average
 * 
 * 2. Lazy Loading:
 *    - Images load only when they enter the viewport
 *    - Reduces initial page load time
 *    - Saves bandwidth for users
 * 
 * 3. Responsive Images:
 *    - Automatically serves appropriate sizes
 *    - Prevents layout shift (CLS)
 *    - Better performance on mobile devices
 * 
 * 4. Priority Loading:
 *    - Use priority prop for above-the-fold images
 *    - Loads immediately (no lazy loading)
 *    - Better LCP (Largest Contentful Paint) score
 * 
 * 5. Built-in Optimization:
 *    - No need for external image CDN
 *    - Automatic optimization on build/request
 *    - Works with any image source
 */

export default function Gallery() {
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-4">
        Image Optimization Gallery
      </h1>
      
      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mb-8 border border-green-200 dark:border-green-800">
        <p className="text-sm text-green-800 dark:text-green-200 mb-2">
          <strong>What's happening:</strong> All images on this page use{' '}
          <code className="bg-green-100 dark:bg-green-800 px-1 rounded">next/image</code>{' '}
          which automatically optimizes them.
        </p>
        <ul className="text-sm text-green-800 dark:text-green-200 space-y-1 list-disc list-inside">
          <li>Check Network tab - images are served as WebP/AVIF</li>
          <li>Images lazy-load (except priority ones)</li>
          <li>No layout shift - dimensions are known</li>
          <li>Responsive sizing for different screen sizes</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-2">
          <Image
            src="/next.svg"
            alt="Next.js Logo"
            width={400}
            height={200}
            priority
            className="dark:invert"
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Priority image (loads immediately)
          </p>
        </div>
        <div className="space-y-2">
          <Image
            src="/vercel.svg"
            alt="Vercel Logo"
            width={400}
            height={200}
            className="dark:invert"
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Lazy-loaded image (loads when scrolled into view)
          </p>
        </div>
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg mt-8">
        <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
          How to Use next/image
        </h2>
        <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded mb-4">
          <pre className="text-sm text-zinc-900 dark:text-zinc-50 overflow-x-auto">
{`import Image from 'next/image';

<Image
  src="/image.jpg"
  alt="Description"
  width={400}
  height={200}
  priority  // For above-the-fold images
/>`}
          </pre>
        </div>
        <div className="space-y-2 text-zinc-700 dark:text-zinc-300">
          <p><strong>Required props:</strong> src, alt, width, height</p>
          <p><strong>Optional props:</strong> priority, quality, sizes, placeholder</p>
          <p><strong>Benefits:</strong> Automatic optimization, lazy loading, responsive images</p>
        </div>
      </div>
    </div>
  );
}

