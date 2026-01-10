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
    <div className="flex flex-col" style={{ minHeight: '100vh', background: 'transparent' }}>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-b border-transparent">
        <div className="container mx-auto" style={{ paddingLeft: 'var(--nav-padding-x)', paddingRight: 'var(--nav-padding-x)', paddingTop: 'var(--nav-padding-y)', paddingBottom: 'var(--nav-padding-y)' }}>
          <nav className="flex items-center justify-between">
            <Link href="/" className="flex items-center" style={{ gap: 'var(--space-3)' }}>
              <span className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
                Zendecoder
              </span>
              <span className="text-xs text-secondary" style={{ opacity: 0.6 }}>|</span>
              <span className="text-sm text-secondary font-normal" style={{ opacity: 0.8 }}>
                Decoding Technology Architecture and Dependencies
              </span>
            </Link>
            <div className="flex flex-wrap" style={{ gap: 'var(--nav-gap)' }}>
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

      <main className="flex-1" style={{ paddingTop: 'var(--page-padding-top)' }}>{children}</main>

      <footer className="backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-t border-transparent text-center relative" style={{ paddingTop: 'var(--space-6)', paddingBottom: 'var(--space-6)' }}>
        <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
          &copy; 2024 ONE-FRONT.COM
        </p>
      </footer>
    </div>
  );
}

