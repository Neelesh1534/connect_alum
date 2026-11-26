'use client';

import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from '../components/NavigationAdapter';
import { StoreContext } from '../context/StoreContext';
import ProtectedRoute from '../components/ProtectedRoute';
import axios from 'axios';
import './AlumniLayout.css';

const AlumniLayout = ({ children }) => {
    const { setToken, url, token } = useContext(StoreContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [badges, setBadges] = useState({ requests: 0, messages: 0, appointments: 0, referrals: 0 });

    /* ── Fetch live badge counts ───────────────────────── */
    const fetchBadges = async () => {
        if (!token) return;
        try {
            const [reqRes, apptRes, refRes] = await Promise.all([
                axios.get(`${url}/api/alumni-role/student-requests`, { headers: { Authorization: `Bearer ${token}` } }),
                axios.get(`${url}/api/alumni-role/appointments`, { headers: { Authorization: `Bearer ${token}` } }),
                axios.get(`${url}/api/referrals/alumni`, { headers: { Authorization: `Bearer ${token}` } }),
            ]);
            const pendingReqs = reqRes.data.success
                ? reqRes.data.requests.filter(r => r.status === 'pending').length : 0;
            const pendingAppts = apptRes.data.success
                ? apptRes.data.appointments.filter(a => a.status === 'pending').length : 0;
            const pendingRefs = refRes.data.success
                ? refRes.data.referrals.filter(r => r.status === 'pending').length : 0;
            setBadges(prev => ({ ...prev, requests: pendingReqs, appointments: pendingAppts, referrals: pendingRefs }));
        } catch { /* silent */ }
    };

    useEffect(() => {
        fetchBadges();
        const interval = setInterval(fetchBadges, 15000);
        return () => clearInterval(interval);
    }, [token, url]);

    const handleLogout = () => {
        if (typeof setToken === 'function') setToken('');
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const navLinks = [
        { to: '/alumni/dashboard', label: 'Dashboard', icon: '⚡', badge: 0 },
        { to: '/alumni/profile', label: 'My Profile', icon: '👤', badge: 0 },
        { to: '/alumni/requests', label: 'Student Requests', icon: '🤝', badge: badges.requests },
        { to: '/alumni/referrals', label: 'Job Referrals', icon: '💼', badge: badges.referrals },
        { to: '/alumni/mock-sessions', label: 'Mock Sessions', icon: '🎯', badge: 0 },
        { to: '/alumni/appointments', label: 'Appointments', icon: '📅', badge: badges.appointments },
        { to: '/alumni/opportunities', label: 'Opportunities', icon: '📢', badge: 0 },
        { to: '/alumni/messages', label: 'Messages', icon: '💬', badge: 0 },
        { to: '/alumni/events', label: 'Events', icon: '🗓️', badge: 0 },
        { to: '/alumni/analytics', label: 'Analytics', icon: '📊', badge: 0 },
    ];

    return (
        <ProtectedRoute allowedRoles={['alumni']}>
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#faf7f2' }}>
                <div style={{ display: 'flex', flexDirection: 'row', flex: 1, width: '100%' }}>
                    {/* Sidebar */}
                    <aside className="alumni-sidebar">
                        <div className="sidebar-header">
                            <div className="sidebar-logo">
                                <span className="logo-icon">🎓</span>
                            </div>
                            <div>
                                <h2 className="sidebar-title">Alumni Portal</h2>
                                <p className="sidebar-subtitle">Your gateway to connect</p>
                            </div>
                        </div>

                        <div className="sidebar-divider" />

                        <nav className="sidebar-nav">
                            {navLinks.map(({ to, label, icon, badge }) => (
                                <Link
                                    key={to}
                                    to={to}
                                    className={`sidebar-link ${location.pathname === to ? 'active' : ''}`}
                                >
                                    <span className="link-icon">{icon}</span>
                                    <span className="link-label">{label}</span>
                                    {badge > 0 ? (
                                        <span className="link-badge">{badge > 99 ? '99+' : badge}</span>
                                    ) : (
                                        <span className="link-indicator" />
                                    )}
                                </Link>
                            ))}
                        </nav>

                        <div className="sidebar-footer">
                            <button
                                className="sidebar-logout"
                                onClick={handleLogout}
                                id="sidebar-logout-btn"
                            >
                                <span>🚪</span>
                                <span>Logout</span>
                            </button>
                            <div className="sidebar-badge">✨ Alumni Member</div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="alumni-main-content">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default AlumniLayout;
