'use client';

import React from 'react';
import PublicRoute from '../../components/PublicRoute';
import RoleSelection from '../../views/Login/RoleSelection';

export default function Page() {
  return (
    <PublicRoute>
      <RoleSelection />
    </PublicRoute>
  );
}

