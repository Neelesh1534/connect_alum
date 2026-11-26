'use client';

import React, { useContext } from 'react';
import { Link, useLocation } from '../components/NavigationAdapter';
import Navbar from '../components/Navbar/Navbars';
import { StoreContext } from '../context/StoreContext';
import ProtectedRoute from '../components/ProtectedRoute';

const StudentLayout = ({ children }) => {
    const { setShowLogin } = useContext(StoreContext);
    const location = useLocation();

    const navItems = [
        { to: '/student/dashboard', label: 'Dashboard', icon: '🏠' },
        { to: '/student/opportunities', label: 'Jobs', icon: '💼' },
        { to: '/student/internships', label: 'Internships', icon: '🎓' },
        { to: '/student/mentors', label: 'Alumni Mentors', icon: '👨‍💼' },
        { to: '/student/referrals', label: 'Job Referrals', icon: '📑' },
        { to: '/student/mock-sessions', label: 'Mock Sessions', icon: '🎯' },
        { to: '/student/messages', label: 'Messages', icon: '💬' },
        { to: '/student/appointments', label: 'Appointments', icon: '📅' },
        { to: '/student/events', label: 'Events', icon: '🌐' },
    ];

    return (
        <ProtectedRoute allowedRoles={['student']}>
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#faf7f2' }}>
                <div style={{ display: 'flex', flex: 1 }}>
                    {/* Sleek Glassmorphism Sidebar */}
                    <aside style={{
                        width: '250px',
                        minWidth: '250px',
                        flexShrink: 0,
                        backgroundColor: 'rgba(255, 255, 255, 0.85)',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                        borderRight: '1px solid #e2e8f0',
                        padding: '24px 16px',
                        position: 'sticky',
                        top: '72px',
                        height: 'calc(100vh - 72px)',
                        overflowY: 'auto',
                        boxShadow: '4px 0 24px rgba(0,0,0,0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                    }}>
                        <div>
                            <div style={{ padding: '0 12px', marginBottom: '16px' }}>
                                <p style={{
                                    fontSize: '11px',
                                    fontWeight: 800,
                                    color: '#94a3b8',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    margin: 0
                                }}>
                                    Student Portal
                                </p>
                            </div>

                            <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                {navItems.map(item => {
                                    const isActive = location.pathname === item.to;
                                    return (
                                        <Link
                                            key={item.to}
                                            to={item.to}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                padding: '11px 14px',
                                                borderRadius: '12px',
                                                fontSize: '14px',
                                                fontWeight: isActive ? 700 : 600,
                                                textDecoration: 'none',
                                                backgroundColor: isActive ? '#eff6ff' : 'transparent',
                                                color: isActive ? '#2563eb' : '#475569',
                                                borderLeft: isActive ? '3px solid #2563eb' : '3px solid transparent',
                                                boxShadow: isActive ? '0 4px 12px rgba(37, 99, 235, 0.1)' : 'none',
                                                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                                            }}
                                            onMouseEnter={e => {
                                                if (!isActive) {
                                                    e.currentTarget.style.backgroundColor = '#f1f5f9';
                                                    e.currentTarget.style.color = '#1d4ed8';
                                                    e.currentTarget.style.transform = 'translateX(3px)';
                                                }
                                            }}
                                            onMouseLeave={e => {
                                                if (!isActive) {
                                                    e.currentTarget.style.backgroundColor = 'transparent';
                                                    e.currentTarget.style.color = '#475569';
                                                    e.currentTarget.style.transform = 'translateX(0)';
                                                }
                                            }}
                                        >
                                            <span style={{ fontSize: '16px' }}>{item.icon}</span>
                                            <span>{item.label}</span>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Bottom Status Card */}
                        <div style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: '12px',
                            padding: '14px',
                            textAlign: 'center',
                            marginTop: '20px'
                        }}>
                            <span style={{ fontSize: '12px', fontWeight: 700, color: '#2563eb', display: 'block' }}>✨ ConnectAlum Pro</span>
                            <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0 0 0' }}>Accelerate your career with alumni guidance.</p>
                        </div>
                    </aside>

                    {/* Main Content View */}
                    <main style={{
                        flex: 1,
                        minWidth: 0,
                        backgroundColor: '#f8fafc',
                        overflowX: 'hidden',
                        overflowY: 'auto',
                    }}>
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default StudentLayout;
