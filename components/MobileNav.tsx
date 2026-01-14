'use client';

import { useState } from 'react';
import NavLink from './NavLink';

interface MobileNavProps {
  homeIcon: React.ReactNode;
}

export default function MobileNav({ homeIcon }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button - WCAG compliant (44x44px) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden btn btn-sm"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </>
          ) : (
            <>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </>
          )}
        </svg>
      </button>

      {/* Mobile navigation menu */}
      {isOpen && (
        <nav
          id="mobile-nav"
          className="md:hidden absolute top-full left-0 right-0 backdrop-blur-[40px] backdrop-saturate-[200%] bg-[rgba(24,24,27,0.95)] border-b border-transparent nav-padding"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col" style={{ gap: 'var(--nav-gap-sm)' }}>
            <NavLink href="/" icon={homeIcon}>
              <span className="sr-only">Home</span>
            </NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/images">Images</NavLink>
            <NavLink href="/config">Config</NavLink>
            <NavLink href="/api-demo">API</NavLink>
            <NavLink href="/posts">Posts</NavLink>
            <NavLink href="/client-demo">Client</NavLink>
            <NavLink href="/react-vs-next">React vs Next</NavLink>
          </div>
        </nav>
      )}
    </>
  );
}

