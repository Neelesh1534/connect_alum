'use client';

import React, { useState, useEffect, useContext, useCallback } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link } from '../../components/NavigationAdapter';
import RequestReferralModal from '../../components/Referrals/RequestReferralModal';

const StudentReferrals = () => {
    const { url, token } = useContext(StoreContext);
    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [alumniList, setAlumniList] = useState([]);
    const [selectedAlumni, setSelectedAlumni] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchReferrals = useCallback(async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${url}/api/referrals/student`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setReferrals(res.data.referrals);
            }
        } catch (error) {
            console.error("Error loading referrals:", error);
            toast.error("Failed to load your referral requests.");
        } finally {
            setLoading(false);
        }
    }, [url, token]);

    const fetchAlumni = useCallback(async () => {
        try {
            const res = await axios.get(`${url}/api/alumni`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setAlumniList(res.data.alumni || res.data.users || []);
            }
        } catch { /* silent fallback */ }
    }, [url, token]);

    useEffect(() => {
        if (token) {
            fetchReferrals();
            fetchAlumni();
        }
    }, [token, fetchReferrals, fetchAlumni]);

    const handleCancelRequest = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this referral request?")) return;
        try {
            const res = await axios.delete(`${url}/api/referrals/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                toast.success("Referral request cancelled.");
                fetchReferrals();
            }
        } catch {
            toast.error("Failed to cancel referral request.");
        }
    };

    const filteredReferrals = referrals.filter(r => {
        if (filter === 'all') return true;
        return r.status === filter;
    });

    const pendingCount = referrals.filter(r => r.status === 'pending').length;
    const acceptedCount = referrals.filter(r => r.status === 'accepted').length;

    return (
        <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                    <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                        💼 My Job Referral Requests
                    </h1>
                    <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                        Track formal referral requests submitted to alumni at top companies.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        style={{
                            padding: '10px 18px',
                            borderRadius: '8px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                            color: '#ffffff',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)'
                        }}
                    >
                        💼 + Request Job Referral
                    </button>
                    <Link
                        to="/student/mentors"
                        style={{
                            padding: '10px 18px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            backgroundColor: '#ffffff',
                            color: '#334155',
                            fontWeight: 600,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px'
                        }}
                    >
                        🔍 Find Alumni Mentors
                    </Link>
                </div>
            </div>

            {/* Stat Widgets */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#64748b', margin: 0, fontWeight: 600 }}>Total Submitted</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#1e293b', margin: '8px 0 0 0' }}>{referrals.length}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#0284c7', margin: 0, fontWeight: 600 }}>Pending Review</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0284c7', margin: '8px 0 0 0' }}>{pendingCount}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#16a34a', margin: 0, fontWeight: 600 }}>Accepted Referrals 🚀</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#16a34a', margin: '8px 0 0 0' }}>{acceptedCount}</h2>
                </div>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '24px' }}>
                {['all', 'pending', 'accepted', 'rejected'].map(st => (
                    <button
                        key={st}
                        onClick={() => setFilter(st)}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '20px',
                            border: 'none',
                            textTransform: 'capitalize',
                            fontWeight: 600,
                            fontSize: '14px',
                            cursor: 'pointer',
                            backgroundColor: filter === st ? '#2563eb' : '#f1f5f9',
                            color: filter === st ? '#ffffff' : '#64748b',
                            transition: 'all 0.15s ease'
                        }}
                    >
                        {st} {st === 'all' ? `(${referrals.length})` : ''}
                    </button>
                ))}
            </div>

            {/* Content List */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
                    Loading your referral requests...
                </div>
            ) : filteredReferrals.length === 0 ? (
                <div style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '48px',
                    textAlign: 'center',
                    border: '1px border-dashed #cbd5e1'
                }}>
                    <span style={{ fontSize: '48px' }}>💼</span>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginTop: '12px' }}>
                        No {filter !== 'all' ? filter : ''} referral requests found
                    </h3>
                    <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '400px', margin: '8px auto 20px auto' }}>
                        Connect with alumni working at your target dream companies and submit a formal referral request with your resume!
                    </p>
                    <Link
                        to="/student/mentors"
                        style={{
                            padding: '10px 20px',
                            borderRadius: '8px',
                            backgroundColor: '#2563eb',
                            color: '#ffffff',
                            fontWeight: 600,
                            textDecoration: 'none',
                            display: 'inline-block'
                        }}
                    >
                        Browse Alumni Directory 🚀
                    </Link>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {filteredReferrals.map(refItem => {
                        const alumni = refItem.alumniId || {};
                        const statusColors = {
                            pending: { bg: '#e0f2fe', text: '#0369a1', border: '#bae6fd' },
                            accepted: { bg: '#dcfce7', text: '#15803d', border: '#bbf7d0' },
                            rejected: { bg: '#fee2e2', text: '#b91c1c', border: '#fecaca' }
                        };
                        const badgeStyle = statusColors[refItem.status] || statusColors.pending;

                        return (
                            <div
                                key={refItem._id}
                                style={{
                                    backgroundColor: '#ffffff',
                                    borderRadius: '12px',
                                    border: '1px solid #e2e8f0',
                                    padding: '20px',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '16px'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            borderRadius: '10px',
                                            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                                            color: '#ffffff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 800,
                                            fontSize: '20px'
                                        }}>
                                            {refItem.company ? refItem.company.charAt(0) : 'C'}
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                                                {refItem.jobTitle}
                                            </h3>
                                            <p style={{ fontSize: '14px', color: '#64748b', margin: '2px 0 0 0' }}>
                                                🏢 <strong>{refItem.company}</strong> {refItem.jobIdOrCode ? `• Req: ${refItem.jobIdOrCode}` : ''}
                                            </p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <span style={{
                                            padding: '6px 14px',
                                            borderRadius: '20px',
                                            fontSize: '13px',
                                            fontWeight: 700,
                                            backgroundColor: badgeStyle.bg,
                                            color: badgeStyle.text,
                                            border: `1px solid ${badgeStyle.border}`,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em'
                                        }}>
                                            {refItem.status === 'accepted' ? '✅ Accepted' : refItem.status === 'rejected' ? '❌ Declined' : '⏳ Pending'}
                                        </span>
                                    </div>
                                </div>

                                <div style={{
                                    backgroundColor: '#f8fafc',
                                    borderRadius: '8px',
                                    padding: '12px 16px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: '12px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ fontSize: '13px', color: '#64748b' }}>Target Alumni:</span>
                                        <strong style={{ fontSize: '14px', color: '#1e293b' }}>{alumni.name || 'Alumni'}</strong>
                                        {alumni.currentRole && (
                                            <span style={{ fontSize: '13px', color: '#64748b' }}>({alumni.currentRole})</span>
                                        )}
                                    </div>

                                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                                        Submitted {new Date(refItem.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                {/* Pitch message */}
                                <div style={{ fontSize: '14px', color: '#334155', lineHeight: '1.5' }}>
                                    <strong style={{ color: '#475569', display: 'block', marginBottom: '4px', fontSize: '12px', textTransform: 'uppercase' }}>
                                        Your Pitch:
                                    </strong>
                                    <p style={{ margin: 0, backgroundColor: '#f1f5f9', padding: '10px 14px', borderRadius: '8px', fontStyle: 'italic' }}>
                                        "{refItem.pitch}"
                                    </p>
                                </div>

                                {/* Attached resume & Job Link */}
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', fontSize: '13px' }}>
                                    {refItem.jobUrl && (
                                        <a
                                            href={refItem.jobUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: '#2563eb', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                                        >
                                            🔗 View Job Posting ↗
                                        </a>
                                    )}

                                    {refItem.resumeUrl && (
                                        <a
                                            href={refItem.resumeUrl.startsWith('http') ? refItem.resumeUrl : `${url}${refItem.resumeUrl}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                                        >
                                            📄 Download Attached Resume
                                        </a>
                                    )}
                                </div>

                                {/* Alumni Feedback if available */}
                                {refItem.feedback && (
                                    <div style={{
                                        backgroundColor: refItem.status === 'accepted' ? '#f0fdf4' : '#fef2f2',
                                        borderLeft: `4px solid ${refItem.status === 'accepted' ? '#22c55e' : '#ef4444'}`,
                                        padding: '12px 16px',
                                        borderRadius: '0 8px 8px 0'
                                    }}>
                                        <strong style={{ display: 'block', fontSize: '12px', color: refItem.status === 'accepted' ? '#15803d' : '#b91c1c', marginBottom: '2px' }}>
                                            Alumni Feedback Note:
                                        </strong>
                                        <span style={{ fontSize: '14px', color: '#1e293b' }}>
                                            {refItem.feedback}
                                        </span>
                                    </div>
                                )}

                                {refItem.status === 'pending' && (
                                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <button
                                            onClick={() => handleCancelRequest(refItem._id)}
                                            style={{
                                                padding: '6px 12px',
                                                borderRadius: '6px',
                                                border: '1px solid #fca5a5',
                                                backgroundColor: '#fff1f1',
                                                color: '#b91c1c',
                                                fontSize: '12px',
                                                fontWeight: 600,
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Cancel Request
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* General Referral Request Modal */}
            <RequestReferralModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setSelectedAlumni(null); }}
                targetAlumni={selectedAlumni}
                alumniList={alumniList}
                onSuccess={fetchReferrals}
            />
        </div>
    );
};

export default StudentReferrals;
