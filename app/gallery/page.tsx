import Image from 'next/image';
import LazyImageDemo from '@/components/LazyImageDemo';

/**
 * Gallery Page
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

export default function GalleryPage() {
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="mb-3">Image Gallery</h1>
      <p className="text-secondary mb-6">
        Next.js automatic image optimization with{' '}
        <code className="px-2 py-1 rounded" style={{ background: 'var(--code-bg)' }}>
          next/image
        </code>
        .
      </p>
      
      <div className="card-success mb-6">
        <p className="text-sm mb-2">
          <strong>What&apos;s happening:</strong> All images on this page use{' '}
          <code className="px-1 rounded opacity-80">next/image</code>{' '}
          which automatically optimizes them.
        </p>
        <ul className="text-sm space-y-0.5 list-disc list-inside">
          <li>Check Network tab - images are served as WebP/AVIF</li>
          <li>Images lazy-load (except priority ones)</li>
          <li>No layout shift - dimensions are known</li>
          <li>Responsive sizing for different screen sizes</li>
        </ul>
      </div>

      <div className="space-y-4 mb-6">
        <div className="card-outline p-4">
          <h3 className="text-sm font-semibold text-primary mb-2">Priority Image</h3>
          <p className="text-xs text-secondary mb-2">Loads immediately on page load</p>
          <Image
            src="/next.svg"
            alt="Next.js Logo - Priority"
            width={400}
            height={200}
            priority
            className="invert"
          />
        </div>
        
        <div className="card-outline p-8 text-center" style={{ minHeight: '80vh' }}>
          <p className="text-base text-secondary mb-3">
            ⬇️ Scroll down to see the lazy-loaded image below ⬇️
          </p>
          <p className="text-sm text-secondary">
            This spacer ensures the next image is below the viewport.<br/>
            Open DevTools Network tab and watch for the image request when you scroll.
          </p>
        </div>
        
        <LazyImageDemo
          src="/vercel.svg"
          alt="Vercel Logo - Lazy Loaded"
          width={400}
          height={200}
          className="invert"
          label="Lazy-loaded Image 1"
        />
        
        <div className="card-outline p-8 text-center" style={{ minHeight: '50vh' }}>
          <p className="text-sm text-secondary">
            More spacer to ensure next images are below viewport
          </p>
        </div>
        
        <LazyImageDemo
          src="/globe.svg"
          alt="Globe - Lazy Loaded"
          width={400}
          height={200}
          className="invert"
          label="Lazy-loaded Image 2"
        />
        
        <div className="card-outline p-8 text-center" style={{ minHeight: '50vh' }}>
          <p className="text-sm text-secondary">
            Another spacer
          </p>
        </div>
        
        <LazyImageDemo
          src="/window.svg"
          alt="Window - Lazy Loaded"
          width={400}
          height={200}
          className="invert"
          label="Lazy-loaded Image 3"
        />
      </div>

      <div className="card mt-6">
        <h2 className="text-xl font-semibold text-primary mb-2.5">How to Use next/image</h2>
        <div className="card-outline p-3 mb-3">
          <pre className="text-sm text-primary overflow-x-auto">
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
        <div className="space-y-1 text-secondary text-sm">
          <p><strong>Required props:</strong> src, alt, width, height</p>
          <p><strong>Optional props:</strong> priority, quality, sizes, placeholder</p>
          <p><strong>Benefits:</strong> Automatic optimization, lazy loading, responsive images</p>
        </div>
      </div>
    </div>
  );
}

