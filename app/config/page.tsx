import type { Metadata } from "next";
import CodeCard from '@/components/CodeCard';

export const metadata: Metadata = {
  title: "Configuration",
  description: "Next.js configuration guide for next.config.ts including image optimization, routing, and other settings.",
  keywords: ["Next.js", "Configuration", "next.config.ts", "Image Optimization", "Routing"],
  openGraph: {
    title: "Configuration | Zendecoder",
    description: "Next.js configuration guide for next.config.ts",
    url: "https://zendecoder.com/config",
    type: "website",
  },
};

export default function ConfigPage() {
  return (
    <div className="page-container">
      <h1>Configuration</h1>
      <p className="text-secondary">
        Next.js configuration options in <code className="px-2 py-1 rounded" style={{ background: 'var(--code-bg)' }}>next.config.ts</code>.
      </p>

      <div className="card-info">
        <h2>About This Page</h2>
        <p className="text-sm mb-3">
          This page covers essential Next.js configuration options, particularly for image optimization and external resources.
        </p>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>Image optimization configuration for external sources</li>
          <li>Format and sizing options</li>
          <li>Custom loader setup for image CDNs</li>
          <li>Cache and performance settings</li>
        </ul>
      </div>

      <div className="card">
        <h2>Image Optimization</h2>
        <p className="text-sm text-secondary mb-3">
          Configure external image sources and optimization settings:
        </p>
        <CodeCard
          language="typescript"
          code={`// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow images from external domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: '**.cdn.example.com',
      },
    ],
    // Or use simple domain whitelist (legacy, less secure)
    // domains: ['example.com'],
    
    // Image optimization settings
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
};

export default nextConfig;`}
        />
        <div className="space-y-2 text-secondary text-sm mt-4">
          <p><strong>remotePatterns:</strong> Secure way to allow external images (recommended). Supports protocol, hostname, port, and pathname patterns.</p>
          <p><strong>formats:</strong> Modern formats to generate. AVIF has best compression, WebP is widely supported.</p>
          <p><strong>deviceSizes:</strong> Breakpoints for responsive images on different devices.</p>
          <p><strong>imageSizes:</strong> Icon and small image sizes for optimization.</p>
          <p><strong>minimumCacheTTL:</strong> Cache duration in seconds for optimized images.</p>
        </div>
      </div>

      <div className="card">
        <h2>Custom Image Loader</h2>
        <p className="text-sm text-secondary mb-3">
          Use custom loaders for Cloudinary, Imgix, or other image CDNs:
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
export default function cloudinaryLoader({ 
  src, 
  width, 
  quality 
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  const params = [
    'f_auto',
    'c_limit',
    \`w_\${width}\`,
    \`q_\${quality || 'auto'}\`
  ];
  return \`https://res.cloudinary.com/demo/image/upload/\${params.join(',')}/\${src}\`;
}`}
        />
        <div className="space-y-2 text-secondary text-sm mt-4">
          <p><strong>Use cases:</strong> Cloudinary, Imgix, AWS CloudFront, custom CDN</p>
          <p><strong>Benefits:</strong> Advanced transformations, better caching, edge optimization</p>
        </div>
      </div>
    </div>
  );
}

