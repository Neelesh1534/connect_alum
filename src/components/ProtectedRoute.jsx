'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const ProtectedRoute = ({ allowedRoles, children }) => {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        try {
            const token = localStorage.getItem("token");
            const role = localStorage.getItem("role");

            if (!token) {
                router.replace("/");
                return;
            }

            if (allowedRoles && !allowedRoles.includes(role)) {
                if (role === 'student') router.replace("/student/dashboard");
                else if (role === 'alumni') router.replace("/alumni/dashboard");
                else router.replace("/");
                return;
            }

            setAuthorized(true);
        } catch {
            router.replace("/");
        }
    }, [allowedRoles, router]);

    if (!authorized) return null;

    return children;
};

export default ProtectedRoute;
