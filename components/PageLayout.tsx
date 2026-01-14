import Link from "next/link";
import type { ReactNode } from "react";
import NavLink from "./NavLink";
import MobileNav from "./MobileNav";

interface PageLayoutProps {
  children: ReactNode;
}

const homeIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex flex-col relative" style={{ minHeight: '100vh', background: 'transparent' }}>
      {/* Background layers for cards to blur - same stacking context */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.12) 0%, transparent 70%)
          `
        }}
      />
      <div 
        className="fixed inset-0 pointer-events-none -z-10"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(255, 255, 255, 0.04) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(255, 255, 255, 0.04) 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.04) 75%),
            linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.04) 75%)
          `,
          backgroundSize: '10px 10px',
          backgroundPosition: '0 0, 0 5px, 5px -5px, -5px 0px',
          opacity: 0.3
        }}
      />
      
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-b border-transparent">
        <div className="container mx-auto nav-padding">
          <nav className="flex items-center justify-between" aria-label="Site navigation">
            <Link href="/" className="flex items-center nav-link-gap">
              <span className="text-lg sm:text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
                Zendecoder
              </span>
              <span className="hidden sm:inline text-xs text-secondary" style={{ opacity: 0.6 }}>|</span>
              <span className="hidden md:inline text-sm text-secondary font-normal" style={{ opacity: 0.8 }}>
                Decoding Technology Architecture and Dependencies
              </span>
            </Link>
            {/* Desktop Navigation */}
            <nav className="hidden md:flex flex-wrap nav-gap" aria-label="Main navigation">
              <NavLink href="/" icon={homeIcon}>
                <span className="sr-only">Home</span>
              </NavLink>
              <NavLink href="/about">
                About
              </NavLink>
              <NavLink href="/images">
                Images
              </NavLink>
              <NavLink href="/config">
                Config
              </NavLink>
              <NavLink href="/api-demo">
                API
              </NavLink>
              <NavLink href="/posts">
                Posts
              </NavLink>
              <NavLink href="/client-demo">
                Client
              </NavLink>
              <NavLink href="/react-vs-next">
                React vs Next
              </NavLink>
            </nav>

            {/* Mobile Navigation */}
            <div className="md:hidden relative">
              <MobileNav homeIcon={homeIcon} />
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1 page-padding-top">{children}</main>

      <footer className="backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-t border-transparent relative footer-padding" style={{ marginTop: 'var(--space-32)' }}>
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-6">
            {/* About Section */}
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--foreground)' }}>About</h3>
              <p className="text-sm mb-3" style={{ color: 'var(--card-text-secondary)' }}>
                Passionate about building modern web applications and exploring innovative development workflows.
              </p>
              <Link 
                href="/about" 
                className="text-sm inline-block transition-opacity hover:opacity-70"
                style={{ color: 'var(--link-color)' }}
              >
                Learn more →
              </Link>
            </div>

            {/* AWP Section */}
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--foreground)' }}>AWP</h3>
              <p className="text-sm mb-3" style={{ color: 'var(--card-text-secondary)' }}>
                Agentic Workflow Protocol - A structured approach emphasizing clear communication and systematic workflows.
              </p>
              <Link 
                href="/about" 
                className="text-sm inline-block transition-opacity hover:opacity-70"
                style={{ color: 'var(--link-color)' }}
              >
                Discover AWP →
              </Link>
            </div>

            {/* ONE-FRONT.COM Section */}
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--foreground)' }}>ONE-FRONT.COM</h3>
              <p className="text-sm mb-3" style={{ color: 'var(--card-text-secondary)' }}>
                Unified approach to frontend development with modern tools and best practices.
              </p>
              <a 
                href="https://one-front.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm inline-block transition-opacity hover:opacity-70"
                style={{ color: 'var(--link-color)' }}
              >
                Visit ONE-FRONT.COM →
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center pt-6 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
            <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
              &copy; 2024 ONE-FRONT.COM | Built with Next.js 16.1.1
            </p>
            <p className="text-sm mt-2" style={{ color: 'var(--card-text-secondary)', opacity: 0.8 }}>
              Created by Michael
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

