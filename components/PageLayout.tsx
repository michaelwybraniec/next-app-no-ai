import Link from "next/link";
import type { ReactNode } from "react";

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col relative z-10" style={{ background: 'transparent' }}>
      {/* Simple Header */}
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link
              href="/"
              className="text-xl font-semibold text-black dark:text-zinc-50"
            >
              Zencoder
            </Link>
            <div className="flex gap-6 flex-wrap">
              <Link
                href="/"
                className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 transition-colors"
              >
                About
              </Link>
              <Link
                href="/gallery"
                className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/api-demo"
                className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 transition-colors"
              >
                API Demo
              </Link>
              <Link
                href="/posts"
                className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 transition-colors"
              >
                Posts
              </Link>
              <Link
                href="/client-demo"
                className="text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-50 transition-colors"
              >
                Client Demo
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Simple Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          &copy; 2024 ONE-FRONT.COM
        </p>
      </footer>
    </div>
  );
}

