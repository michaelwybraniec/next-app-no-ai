import Link from "next/link";
import type { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex flex-col relative z-10" style={{ minHeight: '100vh', background: 'transparent' }}>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-b border-transparent">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
              Zencoder
            </Link>
            <div className="flex gap-6 flex-wrap">
              <Link href="/" style={{ color: 'var(--nav-text)' }} className="hover:opacity-70 transition-opacity flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                Home
              </Link>
              <Link href="/about" style={{ color: 'var(--nav-text)' }} className="hover:opacity-70 transition-opacity">
                About
              </Link>
              <Link href="/gallery" style={{ color: 'var(--nav-text)' }} className="hover:opacity-70 transition-opacity">
                Gallery
              </Link>
              <Link href="/api-demo" style={{ color: 'var(--nav-text)' }} className="hover:opacity-70 transition-opacity">
                API
              </Link>
              <Link href="/posts" style={{ color: 'var(--nav-text)' }} className="hover:opacity-70 transition-opacity">
                Posts
              </Link>
              <Link href="/client-demo" style={{ color: 'var(--nav-text)' }} className="hover:opacity-70 transition-opacity">
                Client
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1 pt-[73px]">{children}</main>

      <footer className="backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.3)] border-t border-transparent py-6 text-center">
        <p className="text-sm" style={{ color: 'var(--card-text-secondary)' }}>
          &copy; 2024 ONE-FRONT.COM
        </p>
      </footer>
    </div>
  );
}

