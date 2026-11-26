'use client';

import React, { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StoreContext } from '../context/StoreContext';

const PublicRoute = ({ children }) => {
    const { token, role } = useContext(StoreContext);
    const router = useRouter();
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        try {
            const savedToken = token || (typeof window !== 'undefined' ? localStorage.getItem("token") : null);
            const savedRole = role || (typeof window !== 'undefined' ? localStorage.getItem("role") : null);

            if (savedToken && savedRole) {
                if (savedRole === 'student') {
                    router.replace("/student/dashboard");
                    return;
                }
                if (savedRole === 'alumni') {
                    router.replace("/alumni/dashboard");
                    return;
                }
            }
        } catch {
            // silent
        }
        setChecked(true);
    }, [token, role, router]);

    if (!checked) {
        return null;
    }

    return children;
};

export default PublicRoute;
