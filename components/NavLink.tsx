'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface NavLinkProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
}

export default function NavLink({ href, children, icon }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
  
  return (
    <Link
      href={href}
      style={{
        color: isActive ? 'var(--foreground)' : 'var(--nav-text)',
        fontWeight: isActive ? '600' : '400',
        opacity: isActive ? 1 : 0.7
      }}
      className="hover:opacity-100 transition-all flex items-center gap-1"
      title={typeof children === 'string' && children !== 'Home' ? children : 'Home'}
    >
      {icon}
      {children}
    </Link>
  );
}

