import type { Metadata } from "next";
import Image from 'next/image';
import Link from 'next/link';
import CodeCard from '@/components/CodeCard';
import TableOfContents from '@/components/TableOfContents';

/**
 * Images Page
 * 
 * This page demonstrates Next.js automatic image optimization using next/image.
 */

const headings = [
  { id: 'about-this-page', text: 'About This Page', level: 2 },
  { id: 'whats-good', text: "What's Good About next/image", level: 2 },
  { id: 'important-reminders', text: 'Important Reminders', level: 2 },
  { id: 'configuration', text: 'Configuration', level: 2 },
  { id: 'performance', text: 'Performance', level: 2 },
  { id: 'common-patterns', text: 'Common Patterns', level: 2 },
  { id: 'production-setup', text: 'Production Setup', level: 2 },
];

export const metadata: Metadata = {
  title: "Images",
  description: "See Next.js automatic image optimization in action. Learn how next/image automatically converts images to WebP/AVIF, implements lazy loading, and provides responsive images for better performance.",
  keywords: ["Next.js", "Image Optimization", "next/image", "WebP", "AVIF", "Lazy Loading", "Responsive Images", "Performance"],
  openGraph: {
    title: "Images | Zendecoder",
    description: "See Next.js automatic image optimization in action with WebP/AVIF conversion, lazy loading, and responsive images.",
    url: "https://zendecoder.com/images",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Images | Zendecoder",
    description: "See Next.js automatic image optimization in action with WebP/AVIF conversion and lazy loading.",
  },
};

export default function ImagesPage() {
  return (
    <div className="page-container">
      {/* page-start */}
      {/* header-full-width-start */}
      <section className="w-full">
        {/* header */}
        <h1>Images</h1>
        {/* sub-header */}
      <p className="text-secondary">
        Next.js automatic image optimization with{' '}
        <code className="px-2 py-1 rounded" style={{ background: 'var(--code-bg)' }}>
          next/image
        </code>
        .
      </p>
      </section>
      {/* header-full-width-end */}

      {/* page elements and contents card */}
      <section>
        <div className="flex gap-6 items-start">
          <div className="flex-1 min-w-0">
            <div className="card-info" id="about-this-page">
            <h2>About This Page</h2>
            <p className="text-sm mb-3">
              This page demonstrates Next.js automatic image optimization using{' '}
              <code className="px-1 rounded opacity-80">next/image</code>.
            </p>
            <ul className="text-sm space-y-1 list-disc list-inside">
              <li>All images on this page are automatically optimized - check the Network tab to see WebP/AVIF formats</li>
              <li>Images lazy-load (except priority ones) - scroll down to see them load as they enter the viewport</li>
              <li>No layout shift - dimensions are known, preventing CLS (Cumulative Layout Shift)</li>
              <li>Responsive sizing - serves appropriate sizes for different screen sizes automatically</li>
              <li>SEO metadata included - Open Graph and Twitter card tags (view page source to see them)</li>
            </ul>
          </div>

          <div className="card-success" id="whats-good">
            <h2>What&apos;s Good About next/image</h2>
            <ul className="text-sm space-y-1 list-disc list-inside">
              <li>Automatic format optimization (WebP/AVIF) - 30-50% smaller files</li>
              <li>Built-in lazy loading - images load only when needed</li>
              <li>Prevents layout shift (CLS) - requires dimensions</li>
              <li>Responsive images - serves appropriate sizes automatically</li>
              <li>No external CDN needed - optimization built into Next.js</li>
              <li>Better Core Web Vitals - improves LCP and CLS scores</li>
            </ul>
          </div>

          <div className="card-purple" id="important-reminders">
            <h2>Important Reminders</h2>
            <ul className="text-sm space-y-1 list-disc list-inside">
              <li>
                <strong>External images:</strong> Must configure <code className="px-1 rounded opacity-80">remotePatterns</code> in <code className="px-1 rounded opacity-80">next.config.ts</code> or they fail silently
              </li>
              <li>
                <strong>Dimensions required:</strong> Provide <code className="px-1 rounded opacity-80">width</code> and <code className="px-1 rounded opacity-80">height</code> (or use <code className="px-1 rounded opacity-80">fill</code>) to prevent CLS
              </li>
              <li>
                <strong>Static imports:</strong> Optimized at build time (faster). Dynamic paths optimized at request time (slower)
              </li>
              <li>
                <strong>Test in production:</strong> Development optimizes on-demand. Always test performance in production builds
              </li>
              <li>
                <strong>High traffic:</strong> Server-side optimization is CPU-intensive. Consider CDN or image CDN (Cloudinary, Imgix) for scaling
              </li>
              <li>
                <strong>Format fallback:</strong> AVIF → WebP → original format (browser-dependent)
              </li>
            </ul>
          </div>

          <div className="card" id="configuration">
            <h2>Configuration</h2>
            <p className="text-sm text-secondary mb-4">
              Configure <code className="px-1 rounded opacity-80">remotePatterns</code> in <code className="px-1 rounded opacity-80">next.config.ts</code> for external image sources. See{' '}
              <Link href="/config" className="text-primary hover:underline">
                Configuration page
              </Link>
              {' '}for complete options.
            </p>
          </div>

          <div className="card" id="performance">
            <h2>Performance</h2>
            <p className="text-sm text-secondary mb-4">
              Real-world metrics and optimization impact. Format conversion, lazy loading, and responsive sizing deliver 60-70% bandwidth reduction.
            </p>
            <div className="space-y-4 text-sm text-secondary">
              <div>
                <p className="font-semibold text-primary mb-2">Real-World Impact</p>
                <p>For a typical page with 10 images:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li><strong>Unoptimized:</strong> ~5-8MB total, 3-5s load time</li>
                  <li><strong>Optimized:</strong> ~1-2MB total, 0.5-1s load time</li>
                  <li><strong>LCP improvement:</strong> 40-60% faster</li>
                  <li><strong>Bandwidth savings:</strong> 60-70% reduction</li>
        </ul>
      </div>

              <div>
                <p className="font-semibold text-primary mb-2">Key Optimizations</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Format: AVIF/WebP (30-50% smaller than original)</li>
                  <li>Lazy loading: Automatic for below-the-fold images</li>
                  <li>Responsive: Multiple sizes served based on viewport</li>
                  <li>CLS prevention: Dimensions required, no layout shift</li>
                  <li>Caching: Automatic browser + CDN caching</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="card" id="common-patterns">
            <h2>Common Patterns</h2>
            <p className="text-sm text-secondary mb-4">
              Production-ready patterns for priority images, responsive sizing, fill containers, avatars, grids, and blur placeholders.
            </p>
            
            <div className="space-y-6">
              <div>
                <h3>Priority Image</h3>
                <p className="text-sm text-secondary mb-3">
                  Loads immediately on page load (above-the-fold)
                </p>
                <CodeCard
                  language="jsx"
                  code={`<Image
  src="/hero.jpg"
  alt="Hero"
  width={1920}
  height={1080}
  priority
/>`}
                />
                <div className="card-transparent p-4 flex items-center justify-center">
          <Image
            src="/next.svg"
                    alt="Priority image example"
            width={400}
            height={200}
            priority
            className="invert"
          />
        </div>
      </div>

              <div>
                <h3>Responsive Images with sizes</h3>
        <p className="text-sm text-secondary mb-3">
              Tell the browser which image size to load at different viewport widths
            </p>
            <CodeCard
              language="jsx"
              code={`<Image
  src="/hero.jpg"
  alt="Hero"
  width={1920}
  height={1080}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  priority
/>`}
            />
                <div className="card-transparent p-4">
                  <div className="relative w-full h-48">
              <Image
                      src="/globe.svg"
                alt="Responsive example"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain invert opacity-50"
              />
                  </div>
            </div>
          </div>

          <div>
                <h3>Fill Container</h3>
                <p className="text-sm text-secondary mb-3">
                  Use <code className="px-1 rounded opacity-80">fill</code> when dimensions are unknown
            </p>
            <CodeCard
              language="jsx"
              code={`<div className="relative w-full h-64">
  <Image
    src="/image.jpg"
    alt="Fill example"
    fill
    className="object-cover"
    sizes="100vw"
  />
</div>`}
            />
                <div className="card-transparent p-4">
                  <div className="relative w-full h-48">
              <Image
                      src="/window.svg"
                alt="Fill example"
                fill
                className="object-contain invert opacity-50"
                sizes="100vw"
              />
                  </div>
            </div>
          </div>

          <div>
                <h3>Avatar / Profile Picture</h3>
            <CodeCard
              language="jsx"
              code={`<Image
  src="/avatar.jpg"
  alt="User"
  width={64}
  height={64}
  className="rounded-full"
  quality={85}
/>`}
            />
                <div className="card-transparent p-4">
                  <div className="flex gap-4 justify-center">
              <Image
                      src="/vercel.svg"
                      alt="Avatar example 1"
                width={64}
                height={64}
                className="rounded-full invert opacity-50"
              />
              <Image
                      src="/file.svg"
                      alt="Avatar example 2"
                width={64}
                height={64}
                className="rounded-full invert opacity-50"
              />
                  </div>
            </div>
          </div>

          <div>
                <h3>Image Grid</h3>
            <CodeCard
              language="jsx"
                  code={`<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
  {images.map((img) => (
    <div key={img.id} className="relative aspect-square">
      <Image
        src={img.src}
        alt={img.alt}
        fill
        className="object-cover rounded"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
    </div>
  ))}
</div>`}
            />
                <div className="card-transparent p-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {['/next.svg', '/vercel.svg', '/globe.svg', '/window.svg', '/file.svg', '/next.svg'].map((src, i) => (
                      <div key={i} className="relative aspect-square">
                        <Image
                          src={src}
                          alt={`Grid example ${i + 1}`}
                          fill
                          className="object-contain invert opacity-30"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                      </div>
                    ))}
          </div>
        </div>
      </div>

              <div>
                <h3>Blur Placeholder</h3>
                <p className="text-sm text-secondary mb-3">
                  Generate blur placeholders with <code className="px-1 rounded opacity-80">plaiceholder</code> or <code className="px-1 rounded opacity-80">sharp</code>
                </p>
                <CodeCard
                  language="jsx"
                  code={`<Image
  src="/image.jpg"
  alt="With blur"
        width={400}
        height={200}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>`}
                />
          </div>
          </div>
          </div>

          <div className="card" id="production-setup">
            <h2>Production Setup</h2>
            <p className="text-sm text-secondary mb-4">
              Custom loaders for image CDNs (Cloudinary, Imgix) and error handling patterns for production deployments.
            </p>
            
            <div className="space-y-6">
              <div>
                <h3>Custom Loader (Image CDN)</h3>
                <p className="text-sm text-secondary mb-3">
                  Use custom loaders for Cloudinary, Imgix, or other image CDNs. See{' '}
                  <Link href="/config" className="text-primary hover:underline">
                    Configuration page
                  </Link>
                  {' '}for details.
                </p>
                <CodeCard
                  language="typescript"
                  code={`// next.config.ts
const nextConfig = {
  images: {
    loader: 'custom',
    loaderFile: './lib/imageLoader.ts',
  },
};

// lib/imageLoader.ts
export default function cloudinaryLoader({ src, width, quality }) {
  const params = ['f_auto', 'c_limit', \`w_\${width}\`, \`q_\${quality || 'auto'}\`];
  return \`https://res.cloudinary.com/demo/image/upload/\${params.join(',')}/\${src}\`;
}`}
                />
      </div>

              <div>
                <h3>Error Handling</h3>
        <CodeCard
          language="jsx"
                  code={`'use client';

import { useState } from 'react';
import Image from 'next/image';

function ImageWithFallback({ src, alt, ...props }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
<Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => {
        setImgSrc('/placeholder.jpg');
      }}
    />
  );
}`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block w-64 shrink-0">
          <TableOfContents headings={headings} />
        </div>
      </div>
      </section>
      {/* page-end */}
    </div>
  );
}
