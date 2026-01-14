import Link from "next/link";
import type { Metadata } from "next";
import Tilt3D from "@/components/Tilt3D";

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

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to Zendecoder - Decoding Technology Architecture and Dependencies. A Next.js 16.1.1 demo app showcasing modern web development features including Server Components, Client Components, Image Optimization, API Routes, Dynamic Routing, and more.",
  keywords: ["Next.js", "React", "Web Development", "Server Components", "Client Components", "Image Optimization", "API Routes", "Dynamic Routing", "SEO"],
  openGraph: {
    title: "Zendecoder - Home",
    description: "Decoding Technology Architecture and Dependencies. A Next.js 16.1.1 demo app showcasing modern web development features.",
    url: "https://zendecoder.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zendecoder - Home",
    description: "Decoding Technology Architecture and Dependencies. A Next.js 16.1.1 demo app showcasing modern web development features.",
  },
};

export default function HomePage() {
  const features = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
        </svg>
      ),
      title: "Server Components",
      description: "Default server-side rendering for optimal performance and SEO",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      ),
      title: "Client Components",
      description: "Interactive components with client-side JavaScript when needed",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      ),
      title: "Image Optimization",
      description: "Automatic WebP/AVIF conversion and responsive images",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      ),
      title: "API Routes",
      description: "Serverless functions for backend functionality",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
          <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
      ),
      title: "Dynamic Routing",
      description: "File-based routing with dynamic segments and parameters",
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      ),
      title: "SEO Optimized",
      description: "Enhanced metadata with Open Graph and Twitter cards",
    },
  ];

  const quickLinks = [
    {
      href: "/about",
      title: "About",
      description: "Learn about Michael, AWP, and ONE-FRONT.COM",
      variant: "card-info",
    },
    {
      href: "/client-demo",
      title: "Client Components",
      description: "See when and why to use 'use client' directive",
      variant: "card-purple",
    },
    {
      href: "/images",
      title: "Image Optimization",
      description: "Automatic image optimization with next/image",
      variant: "card-success",
    },
    {
      href: "/api-demo",
      title: "API Routes",
      description: "Serverless functions demonstration",
      variant: "card-indigo",
    },
    {
      href: "/posts",
      title: "Dynamic Routing",
      description: "File-based routing with dynamic segments",
      variant: "card-warning",
    },
    {
      href: "/react-vs-next",
      title: "React vs Next.js",
      description: "Compare client-side vs server-side data fetching",
      variant: "card-purple",
    },
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-title-container" style={{ maxWidth: '48rem', margin: '0 auto', position: 'relative' }}>
          <Tilt3D>
            <h1 
              className="hero-title"
              data-text="Zendecoder"
              style={{ 
                whiteSpace: 'normal', 
                marginBottom: 'var(--space-4)',
                fontSize: 'clamp(3.5rem, 12vw, 6.5rem)',
                lineHeight: 'var(--leading-tight)',
                fontWeight: 'var(--weight-bold)',
                letterSpacing: 'var(--tracking-tighter)'
              }}
            >
              Zendecoder
            </h1>
          </Tilt3D>
          <span className="hero-glow-wrapper">
            <span className="hero-glow-clone hero-glow-1" aria-hidden="true">Zendecoder</span>
          </span>
          <span className="hero-glow-wrapper">
            <span className="hero-glow-clone hero-glow-2" aria-hidden="true">Zendecoder</span>
          </span>
          <span className="hero-glow-wrapper">
            <span className="hero-glow-clone hero-glow-3" aria-hidden="true">Zendecoder</span>
          </span>
          <span className="hero-glow-wrapper">
            <span className="hero-glow-clone hero-glow-4" aria-hidden="true">Zendecoder</span>
          </span>
        </div>
          <p 
            className="hero-tagline"
            style={{ 
              fontSize: 'var(--text-2xl)',
              fontWeight: 'var(--weight-semibold)',
              letterSpacing: 'var(--tracking-tight)',
              marginBottom: 'var(--space-6)',
              lineHeight: 'var(--leading-snug)'
            }}
          >
            Decoding Technology Architecture and Dependencies
          </p>
          <p className="text-secondary" style={{ 
            fontSize: 'var(--text-lg)',
            lineHeight: 'var(--leading-relaxed)',
            maxWidth: '42rem',
            margin: '0 auto'
          }}>
            A modern Next.js 16.1.1 demonstration showcasing cutting-edge web development features, 
            best practices, and architectural patterns for building scalable applications.
          </p>
      </section>

      {/* Key Features Grid */}
      <section style={{ marginBottom: 'var(--section-gap-lg)' }}>
        <h2 className="text-center" style={{ whiteSpace: 'normal', marginBottom: 'var(--section-gap)' }}>Key Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3" style={{ gap: 'var(--grid-gap)' }}>
          {features.map((feature, index) => (
            <div key={index} className="card card-spacing-sm">
              <div className="flex items-start" style={{ gap: 'var(--flex-gap)' }}>
                <div className="flex-shrink-0 text-secondary" style={{ marginTop: 'var(--space-1)' }}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-primary">{feature.title}</h3>
                  <p className="text-secondary text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links Section */}
      <section>
        <h2 className="text-center" style={{ whiteSpace: 'normal', marginBottom: 'var(--section-gap)' }}>Explore the Demo</h2>
        <div className="grid md:grid-cols-2" style={{ gap: 'var(--grid-gap)' }}>
          {quickLinks.map((link, index) => (
            <Link 
              key={index} 
              href={link.href} 
              className={`${link.variant} block transition-opacity hover:opacity-90`}
            >
              <h3>{link.title}</h3>
              <p className="text-sm">{link.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
