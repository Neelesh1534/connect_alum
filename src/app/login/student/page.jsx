'use client';

import React from 'react';
import PublicRoute from '../../../components/PublicRoute';
import StudentLogin from '../../../views/Login/StudentLogin';

export default function Page() {
  return (
    <PublicRoute>
      <StudentLogin />
    </PublicRoute>
  );
}

