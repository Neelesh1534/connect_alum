'use client';

import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '40px 20px',
      color: '#f3f4f6'
    }}>
      <h1 style={{ fontSize: '72px', fontWeight: 800, margin: '0 0 10px 0', color: '#3b82f6' }}>404</h1>
      <h2 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 16px 0' }}>Page Not Found</h2>
      <p style={{ color: '#94a3b8', maxWidth: '400px', margin: '0 0 24px 0', fontSize: '15px' }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-block',
          padding: '12px 28px',
          background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
          color: '#ffffff',
          fontWeight: 700,
          fontSize: '14px',
          borderRadius: '10px',
          textDecoration: 'none'
        }}
      >
        Return to Home
      </Link>
    </div>
  );
}
