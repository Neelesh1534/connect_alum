'use client';

import React from 'react';
import PublicRoute from '../../../components/PublicRoute';
import AlumniLogin from '../../../views/Login/AlumniLogin';

export default function Page() {
  return (
    <PublicRoute>
      <AlumniLogin />
    </PublicRoute>
  );
}

