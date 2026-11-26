'use client';

import React from 'react';
import NextLink from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

// Custom useNavigate hook for Next.js
export function useNavigate() {
  const router = useRouter();
  return (to, options) => {
    if (typeof to === 'number') {
      if (to === -1) router.back();
      return;
    }
    if (options?.replace) {
      router.replace(to);
    } else {
      router.push(to);
    }
  };
}

// Custom useLocation hook for Next.js avoiding useSearchParams SSR bailout
export function useLocation() {
  const pathname = usePathname();
  let search = '';
  if (typeof window !== 'undefined') {
    search = window.location.search;
  }
  return {
    pathname: pathname || '/',
    search: search || '',
    hash: '',
    state: null,
    key: 'default'
  };
}

// Custom Link wrapper supporting both 'to' and 'href' props
export function Link({ to, href, children, ...props }) {
  const destination = to || href || '#';
  return (
    <NextLink href={destination} {...props}>
      {children}
    </NextLink>
  );
}

// Outlet fallback for Next.js children layout rendering
export function Outlet() {
  return null;
}
