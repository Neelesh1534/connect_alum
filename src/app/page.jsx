'use client';

import React from 'react';
import PublicRoute from '../components/PublicRoute';
import Home from '../views/Home/Home';

export default function Page() {
  return (
    <PublicRoute>
      <Home />
    </PublicRoute>
  );
}

