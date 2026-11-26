import React, { useState, useEffect, useContext, useCallback } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const AlumniReferrals = () => {
    const { url, token } = useContext(StoreContext);
    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('pending');
    const [activeFeedbackId, setActiveFeedbackId] = useState(null);
    const [feedbackText, setFeedbackText] = useState('');
    const [updatingId, setUpdatingId] = useState(null);

    const fetchReferrals = useCallback(async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${url}/api/referrals/alumni`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setReferrals(res.data.referrals);
            }
        } catch (error) {
            console.error("Error loading alumni referrals:", error);
            toast.error("Failed to load referral requests.");
        } finally {
            setLoading(false);
        }
    }, [url, token]);

    useEffect(() => {
        if (token) {
            fetchReferrals();
        }
    }, [token, fetchReferrals]);

    const handleStatusUpdate = async (id, status) => {
        try {
            setUpdatingId(id);
            const res = await axios.patch(
                `${url}/api/referrals/${id}/status`,
                { status, feedback: feedbackText },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (res.data.success) {
                toast.success(`Referral request marked as ${status}!`);
                setActiveFeedbackId(null);
                setFeedbackText('');
                fetchReferrals();
            } else {
                toast.error(res.data.message || "Failed to update status.");
            }
        } catch (error) {
            console.error("Status update error:", error);
            toast.error("Error updating referral request status.");
        } finally {
            setUpdatingId(null);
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
            {/* Page Header */}
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    💼 Student Job Referral Portal
                </h1>
                <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                    Review, accept, or decline formal job referral requests from students targeting roles at your company.
                </p>
            </div>

            {/* Stat Widgets */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#0284c7', margin: 0, fontWeight: 600 }}>Action Required (Pending)</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0284c7', margin: '8px 0 0 0' }}>{pendingCount}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#16a34a', margin: 0, fontWeight: 600 }}>Referrals Provided 🌟</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#16a34a', margin: '8px 0 0 0' }}>{acceptedCount}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#64748b', margin: 0, fontWeight: 600 }}>Total Requests Received</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#1e293b', margin: '8px 0 0 0' }}>{referrals.length}</h2>
                </div>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '24px' }}>
                {['pending', 'accepted', 'rejected', 'all'].map(st => (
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
                        {st} {st === 'pending' && pendingCount > 0 ? `(${pendingCount})` : ''}
                    </button>
                ))}
            </div>

            {/* Referral Cards */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
                    Loading referral requests...
                </div>
            ) : filteredReferrals.length === 0 ? (
                <div style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '48px',
                    textAlign: 'center',
                    border: '1px border-dashed #cbd5e1'
                }}>
                    <span style={{ fontSize: '48px' }}>📑</span>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginTop: '12px' }}>
                        No {filter !== 'all' ? filter : ''} referral requests found
                    </h3>
                    <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '400px', margin: '8px auto 0 auto' }}>
                        When students request job referrals at your company, their requests and resumes will appear here.
                    </p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {filteredReferrals.map(refItem => {
                        const student = refItem.studentId || {};
                        const isActionOpen = activeFeedbackId === refItem._id;

                        return (
                            <div
                                key={refItem._id}
                                style={{
                                    backgroundColor: '#ffffff',
                                    borderRadius: '16px',
                                    border: '1px solid #e2e8f0',
                                    padding: '24px',
                                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '16px'
                                }}
                            >
                                {/* Student Info Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                        {student.photo ? (
                                            <img
                                                src={student.photo.startsWith('http') ? student.photo : `${url}${student.photo}`}
                                                alt={student.name}
                                                style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <div style={{
                                                width: '56px',
                                                height: '56px',
                                                borderRadius: '50%',
                                                background: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                                                color: '#ffffff',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontWeight: 800,
                                                fontSize: '22px'
                                            }}>
                                                {student.name ? student.name.charAt(0) : 'S'}
                                            </div>
                                        )}
                                        <div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                                                    {student.name || 'Student Candidate'}
                                                </h3>
                                                {student.gradYear && (
                                                    <span style={{ fontSize: '12px', padding: '2px 8px', borderRadius: '12px', backgroundColor: '#e2e8f0', color: '#475569', fontWeight: 600 }}>
                                                        Class of '{student.gradYear}
                                                    </span>
                                                )}
                                            </div>
                                            <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0 0' }}>
                                                Target Role: <strong style={{ color: '#2563eb' }}>{refItem.jobTitle}</strong> at 🏢 <strong>{refItem.company}</strong>
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <span style={{
                                            padding: '6px 14px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            backgroundColor: refItem.status === 'accepted' ? '#dcfce7' : refItem.status === 'rejected' ? '#fee2e2' : '#e0f2fe',
                                            color: refItem.status === 'accepted' ? '#15803d' : refItem.status === 'rejected' ? '#b91c1c' : '#0369a1'
                                        }}>
                                            {refItem.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Job & Pitch Card Body */}
                                <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', fontSize: '13px' }}>
                                        <div>
                                            <span style={{ color: '#64748b' }}>Job Req ID / Code: </span>
                                            <strong style={{ color: '#1e293b' }}>{refItem.jobIdOrCode || 'N/A'}</strong>
                                        </div>
                                        {refItem.jobUrl && (
                                            <a
                                                href={refItem.jobUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{ color: '#2563eb', fontWeight: 600, textDecoration: 'none' }}
                                            >
                                                🔗 Open Job Posting ↗
                                            </a>
                                        )}
                                    </div>

                                    <div>
                                        <span style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
                                            Candidate Pitch Note:
                                        </span>
                                        <p style={{ margin: 0, fontSize: '14px', color: '#1e293b', lineHeight: '1.5' }}>
                                            "{refItem.pitch}"
                                        </p>
                                    </div>

                                    {/* Skills & Resume Attachment */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginTop: '4px' }}>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {student.skills && student.skills.map((skill, idx) => (
                                                <span key={idx} style={{ fontSize: '11px', backgroundColor: '#e2e8f0', color: '#334155', padding: '3px 8px', borderRadius: '6px', fontWeight: 500 }}>
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>

                                        {refItem.resumeUrl && (
                                            <a
                                                href={refItem.resumeUrl.startsWith('http') ? refItem.resumeUrl : `${url}${refItem.resumeUrl}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                    padding: '8px 14px',
                                                    borderRadius: '8px',
                                                    backgroundColor: '#0284c7',
                                                    color: '#ffffff',
                                                    fontWeight: 600,
                                                    fontSize: '13px',
                                                    textDecoration: 'none',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '6px'
                                                }}
                                            >
                                                📄 Download Resume PDF
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Alumni Feedback Note Display if already processed */}
                                {refItem.feedback && !isActionOpen && (
                                    <div style={{ backgroundColor: '#f1f5f9', padding: '12px 16px', borderRadius: '8px', fontSize: '13px' }}>
                                        <strong style={{ color: '#475569', display: 'block', marginBottom: '2px' }}>Your Feedback / Note to Student:</strong>
                                        <span style={{ color: '#0f172a' }}>{refItem.feedback}</span>
                                    </div>
                                )}

                                {/* Action Buttons for Alumni */}
                                {refItem.status === 'pending' && !isActionOpen && (
                                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '4px' }}>
                                        <button
                                            onClick={() => { setActiveFeedbackId(refItem._id); setFeedbackText(''); }}
                                            style={{
                                                padding: '10px 18px',
                                                borderRadius: '8px',
                                                border: '1px solid #cbd5e1',
                                                backgroundColor: '#ffffff',
                                                color: '#475569',
                                                fontWeight: 600,
                                                cursor: 'pointer'
                                            }}
                                        >
                                            ✍️ Add Note & Action
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(refItem._id, 'accepted')}
                                            style={{
                                                padding: '10px 20px',
                                                borderRadius: '8px',
                                                border: 'none',
                                                backgroundColor: '#16a34a',
                                                color: '#ffffff',
                                                fontWeight: 700,
                                                cursor: 'pointer',
                                                boxShadow: '0 2px 8px rgba(22, 163, 74, 0.3)'
                                            }}
                                        >
                                            ✅ Accept & Refer
                                        </button>
                                    </div>
                                )}

                                {/* Action Feedback Box */}
                                {isActionOpen && (
                                    <div style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <label style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}>
                                            Add a message/instruction for the student (Optional):
                                        </label>
                                        <textarea
                                            value={feedbackText}
                                            onChange={(e) => setFeedbackText(e.target.value)}
                                            placeholder="e.g., 'Referral submitted internally on Google Portal! Keep an eye on your email.'"
                                            rows={3}
                                            style={{
                                                width: '100%',
                                                padding: '10px',
                                                borderRadius: '8px',
                                                border: '1px solid #cbd5e1',
                                                fontSize: '14px',
                                                outline: 'none',
                                                boxSizing: 'border-box'
                                            }}
                                        />
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                            <button
                                                onClick={() => setActiveFeedbackId(null)}
                                                style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontSize: '13px' }}
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(refItem._id, 'rejected')}
                                                disabled={updatingId === refItem._id}
                                                style={{ padding: '8px 14px', borderRadius: '6px', border: 'none', backgroundColor: '#ef4444', color: '#fff', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
                                            >
                                                Decline Request
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(refItem._id, 'accepted')}
                                                disabled={updatingId === refItem._id}
                                                style={{ padding: '8px 18px', borderRadius: '6px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
                                            >
                                                Accept & Refer 🚀
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default AlumniReferrals;
