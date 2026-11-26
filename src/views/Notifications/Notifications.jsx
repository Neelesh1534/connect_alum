'use client';

import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faCheckCircle, faClock } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from '../../components/NavigationAdapter';

const Notifications = () => {
    const { url, token } = useContext(StoreContext);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    /* eslint-disable react-hooks/exhaustive-deps */
    useEffect(() => {
        if (token) {
            fetchNotifications();
        }
    }, [token]);
    /* eslint-enable react-hooks/exhaustive-deps */

    const fetchNotifications = async () => {
        try {
            const res = await axios.get(`${url}/api/notifications`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setNotifications(res.data.notifications);
            }
        } catch (error) {
            console.error('Error fetching notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleNotificationClick = async (notif) => {
        if (!notif.isRead) {
            try {
                await axios.post(`${url}/api/notifications/read`, { notificationId: notif._id }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                // Update local state
                setNotifications(prev => prev.map(n => n._id === notif._id ? { ...n, isRead: true } : n));
            } catch (error) {
                console.error("Error marking as read", error);
            }
        }
        if (notif.link) {
            navigate(notif.link);
        }
    };

    return (
        <div style={{
            maxWidth: '800px',
            margin: '40px auto',
            padding: '20px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #f3f4f6', paddingBottom: '20px', marginBottom: '20px' }}>
                <div style={{
                    width: '40px', height: '40px',
                    backgroundColor: '#eff6ff',
                    color: '#2563eb',
                    borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '18px'
                }}>
                    <FontAwesomeIcon icon={faBell} />
                </div>
                <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0, color: '#111827' }}>Your Notifications</h1>
            </div>

            {loading ? (
                <div style={{ padding: '40px', textAlign: 'center', color: '#6b7280' }}>Loading notifications...</div>
            ) : notifications.length === 0 ? (
                <div style={{ padding: '60px 20px', textAlign: 'center' }}>
                    <FontAwesomeIcon icon={faCheckCircle} style={{ fontSize: '48px', color: '#d1d5db', marginBottom: '16px' }} />
                    <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>You're all caught up!</p>
                    <p style={{ fontSize: '13px', color: '#9ca3af', marginTop: '6px' }}>No new notifications.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {notifications.map((notif) => (
                        <div
                            key={notif._id}
                            onClick={() => handleNotificationClick(notif)}
                            style={{
                                padding: '16px 20px',
                                backgroundColor: notif.isRead ? '#f9fafb' : '#eff6ff',
                                border: `1px solid ${notif.isRead ? '#e5e7eb' : '#bfdbfe'}`,
                                borderRadius: '12px',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '16px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'none';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{
                                width: '10px', height: '10px',
                                borderRadius: '50%',
                                backgroundColor: notif.isRead ? 'transparent' : '#3b82f6',
                                marginTop: '6px',
                                flexShrink: 0
                            }} />
                            <div style={{ flex: 1 }}>
                                <p style={{
                                    margin: 0,
                                    fontSize: '15px',
                                    fontWeight: notif.isRead ? 400 : 600,
                                    color: notif.isRead ? '#374151' : '#111827'
                                }}>
                                    {notif.message}
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', color: '#6b7280', fontSize: '12px' }}>
                                    <FontAwesomeIcon icon={faClock} />
                                    <span>{new Date(notif.createdAt).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Notifications;
