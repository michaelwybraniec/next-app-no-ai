import Link from "next/link";
import type { ReactNode } from "react";
import NavLink from "./NavLink";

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
    <div className="flex flex-col page-layout-bg" style={{ minHeight: '100vh', background: 'transparent', position: 'relative' }}>
      {/* Background layers - absolutely positioned to be in same stacking context as cards */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          background: `
            radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.25) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.25) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 70%)
          `
        }}
      />
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          backgroundImage: `
            linear-gradient(45deg, rgba(255, 255, 255, 0.08) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(255, 255, 255, 0.08) 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.08) 75%),
            linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.08) 75%)
          `,
          backgroundSize: '15px 15px',
          backgroundPosition: '0 0, 0 7.5px, 7.5px -7.5px, -7.5px 0px',
          opacity: 0.6
        }}
      />
      
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-b border-transparent">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
              Zencoder
            </Link>
            <div className="flex gap-6 flex-wrap">
              <NavLink href="/" icon={homeIcon}>
                <span className="sr-only">Home</span>
              </NavLink>
              <NavLink href="/about">
                About
              </NavLink>
              <NavLink href="/gallery">
                Gallery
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
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1 pt-[73px]">{children}</main>

      <footer className="backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-t border-transparent py-6 text-center relative">
        <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
          &copy; 2024 ONE-FRONT.COM
        </p>
      </footer>
    </div>
  );
}

