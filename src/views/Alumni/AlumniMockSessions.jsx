import React, { useState, useEffect, useContext, useCallback } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import SubmitScorecardModal from '../../components/MockSessions/SubmitScorecardModal';
import ScorecardModal from '../../components/MockSessions/ScorecardModal';
import JitsiVideoModal from '../../components/VideoCall/JitsiVideoModal';
import { openUnlimitedVideoCall } from '../../utils/videoCall';

const AlumniMockSessions = () => {
    const { url, token } = useContext(StoreContext);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('pending');
    const [meetingLinkInputs, setMeetingLinkInputs] = useState({});
    const [activeScorecardSession, setActiveScorecardSession] = useState(null);
    const [viewingScorecardSession, setViewingScorecardSession] = useState(null);
    const [activeCall, setActiveCall] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    const fetchSessions = useCallback(async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${url}/api/mock-sessions/alumni`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setSessions(res.data.sessions);
            }
        } catch (error) {
            console.error("Error loading alumni mock sessions:", error);
            toast.error("Failed to load mock sessions.");
        } finally {
            setLoading(false);
        }
    }, [url, token]);

    const fetchCurrentUser = useCallback(async () => {
        try {
            const res = await axios.get(`${url}/api/user/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setCurrentUser(res.data.user);
            }
        } catch { /* silent */ }
    }, [url, token]);

    useEffect(() => {
        if (token) {
            fetchSessions();
            fetchCurrentUser();
        }
    }, [token, fetchSessions, fetchCurrentUser]);

    const handleUpdateStatus = async (id, status, linkOverride) => {
        try {
            const meetingLink = linkOverride !== undefined ? linkOverride : (meetingLinkInputs[id] || "");
            const res = await axios.patch(
                `${url}/api/mock-sessions/${id}/status`,
                { status, meetingLink },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (res.data.success) {
                toast.success(`Session status updated to ${status}!`);
                fetchSessions();
            } else {
                toast.error(res.data.message || "Failed to update session.");
            }
        } catch (error) {
            console.error("Update session error:", error);
            toast.error("Error updating session.");
        }
    };

    const filteredSessions = sessions.filter(s => {
        if (filter === 'all') return true;
        return s.status === filter;
    });

    const pendingCount = sessions.filter(s => s.status === 'pending').length;
    const scheduledCount = sessions.filter(s => s.status === 'scheduled').length;
    const completedCount = sessions.filter(s => s.status === 'completed').length;

    return (
        <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    🎯 Mock Interview & Resume Audit Management
                </h1>
                <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                    Review student pre-call questionnaires, schedule video sessions, and submit post-call performance scorecards.
                </p>
            </div>

            {/* Stat Widgets */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#b45309', margin: 0, fontWeight: 600 }}>Action Required (Pending)</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#b45309', margin: '8px 0 0 0' }}>{pendingCount}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#2563eb', margin: 0, fontWeight: 600 }}>Scheduled Sessions</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#2563eb', margin: '8px 0 0 0' }}>{scheduledCount}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#16a34a', margin: 0, fontWeight: 600 }}>Scorecards Submitted 🏆</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#16a34a', margin: '8px 0 0 0' }}>{completedCount}</h2>
                </div>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '24px' }}>
                {['pending', 'scheduled', 'completed', 'all'].map(st => (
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

            {/* Sessions List */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
                    Loading mock sessions...
                </div>
            ) : filteredSessions.length === 0 ? (
                <div style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '48px',
                    textAlign: 'center',
                    border: '1px border-dashed #cbd5e1'
                }}>
                    <span style={{ fontSize: '48px' }}>🎯</span>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginTop: '12px' }}>
                        No {filter !== 'all' ? filter : ''} mock sessions found
                    </h3>
                    <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '400px', margin: '8px auto 0 auto' }}>
                        When students request mock interview or resume audit sessions with pre-call questionnaires, they will appear here.
                    </p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {filteredSessions.map(session => {
                        const student = session.studentId || {};
                        const preCall = session.preCallQuestionnaire || {};

                        return (
                            <div
                                key={session._id}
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
                                {/* Header */}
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
                                            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                                                {session.title}
                                            </h3>
                                            <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0 0' }}>
                                                Candidate: <strong>{student.name || 'Student Candidate'}</strong> {student.gradYear ? `(Class of '${student.gradYear})` : ''} • Requested Duration: {session.durationMinutes} mins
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
                                            backgroundColor: session.status === 'completed' ? '#dcfce7' : session.status === 'scheduled' ? '#dbeafe' : '#fef3c7',
                                            color: session.status === 'completed' ? '#15803d' : session.status === 'scheduled' ? '#1d4ed8' : '#b45309'
                                        }}>
                                            {session.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Pre-Call Questionnaire Box */}
                                <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        📋 Pre-Call Questionnaire Answers:
                                    </span>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
                                        <div>
                                            <span style={{ color: '#64748b' }}>Target Role: </span>
                                            <strong style={{ color: '#1e293b' }}>{preCall.targetRole}</strong>
                                        </div>
                                        <div>
                                            <span style={{ color: '#64748b' }}>Target Company: </span>
                                            <strong style={{ color: '#1e293b' }}>{preCall.targetCompany || 'General'}</strong>
                                        </div>
                                    </div>

                                    <div style={{ fontSize: '13px' }}>
                                        <span style={{ color: '#64748b', display: 'block', marginBottom: '2px' }}>Requested Focus Areas:</span>
                                        <div style={{ backgroundColor: '#ffffff', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#1e293b' }}>
                                            "{preCall.focusAreas}"
                                        </div>
                                    </div>

                                    {/* Resume attachment link */}
                                    {preCall.resumeUrl && (
                                        <div style={{ marginTop: '4px' }}>
                                            <a
                                                href={preCall.resumeUrl.startsWith('http') ? preCall.resumeUrl : `${url}${preCall.resumeUrl}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{ color: '#0284c7', fontWeight: 600, fontSize: '13px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                            >
                                                📄 Download Student Resume PDF
                                            </a>
                                        </div>
                                    )}
                                </div>

                                {/* Scheduled Info / Meeting Link Management */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                                    <div style={{ fontSize: '13px', color: '#475569' }}>
                                        📅 Proposed Date: <strong>{new Date(session.date).toLocaleDateString()} at {session.time}</strong>
                                    </div>

                                    {/* Meeting link field & Video Call Trigger */}
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                                        {session.meetingLink && session.status === 'scheduled' && (
                                            <button
                                                onClick={async () => {
                                                    try {
                                                        await axios.post(`${url}/api/mock-sessions/${session._id}/join`, {}, {
                                                            headers: { Authorization: `Bearer ${token}` }
                                                        });
                                                    } catch (err) {
                                                        console.error("Error notifying student of join", err);
                                                    }
                                                    openUnlimitedVideoCall(
                                                        session.meetingLink,
                                                        `Mock Interview: ${session.title}`,
                                                        session.studentId?.name || 'Student'
                                                    );
                                                }}
                                                style={{
                                                    padding: '7px 14px',
                                                    borderRadius: '6px',
                                                    border: 'none',
                                                    backgroundColor: '#16a34a',
                                                    color: '#fff',
                                                    fontWeight: 700,
                                                    fontSize: '13px',
                                                    cursor: 'pointer',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '6px',
                                                    boxShadow: '0 2px 8px rgba(22, 163, 74, 0.3)'
                                                }}
                                            >
                                                🎥 Join Call Room (Unlimited Time)
                                            </button>
                                        )}

                                        <input
                                            type="url"
                                            placeholder="Jitsi / Meet link..."
                                            value={meetingLinkInputs[session._id] !== undefined ? meetingLinkInputs[session._id] : (session.meetingLink || '')}
                                            onChange={(e) => setMeetingLinkInputs({ ...meetingLinkInputs, [session._id]: e.target.value })}
                                            style={{ padding: '7px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', width: '200px' }}
                                        />

                                        <button
                                            onClick={() => {
                                                const jitsiUrl = `https://meet.jit.si/connectalum-mock-${session._id}`;
                                                setMeetingLinkInputs({ ...meetingLinkInputs, [session._id]: jitsiUrl });
                                                handleUpdateStatus(session._id, 'scheduled', jitsiUrl);
                                            }}
                                            title="Auto-generate a secure free Jitsi Video Room"
                                            style={{ padding: '7px 10px', borderRadius: '6px', border: '1px solid #93c5fd', backgroundColor: '#eff6ff', color: '#1d4ed8', fontWeight: 600, fontSize: '12px', cursor: 'pointer' }}
                                        >
                                            ⚡ Auto Jitsi
                                        </button>

                                        <button
                                            onClick={() => handleUpdateStatus(session._id, 'scheduled')}
                                            style={{ padding: '7px 14px', borderRadius: '6px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}
                                        >
                                            {session.status === 'scheduled' ? 'Update Link' : 'Approve & Schedule'}
                                        </button>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                                    {session.status === 'pending' && (
                                        <button
                                            onClick={() => handleUpdateStatus(session._id, 'declined')}
                                            style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #fca5a5', backgroundColor: '#fff1f1', color: '#b91c1c', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
                                        >
                                            Decline Request
                                        </button>
                                    )}

                                    {session.status === 'completed' ? (
                                        <button
                                            onClick={() => setViewingScorecardSession(session)}
                                            style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: '#312e81', color: '#fff', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}
                                        >
                                            🏆 View Scorecard
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => setActiveScorecardSession(session)}
                                            style={{
                                                padding: '8px 18px',
                                                borderRadius: '6px',
                                                border: 'none',
                                                background: 'linear-gradient(135deg, #16a34a, #15803d)',
                                                color: '#fff',
                                                fontSize: '13px',
                                                fontWeight: 700,
                                                cursor: 'pointer',
                                                boxShadow: '0 2px 8px rgba(22, 163, 74, 0.3)'
                                            }}
                                        >
                                            ✍️ Fill Scorecard & Complete Call
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Modals */}
            {activeScorecardSession && (
                <SubmitScorecardModal
                    isOpen={!!activeScorecardSession}
                    onClose={() => setActiveScorecardSession(null)}
                    session={activeScorecardSession}
                    onSuccess={fetchSessions}
                />
            )}

            {viewingScorecardSession && (
                <ScorecardModal
                    isOpen={!!viewingScorecardSession}
                    onClose={() => setViewingScorecardSession(null)}
                    session={viewingScorecardSession}
                />
            )}

            {/* In-page Jitsi Video Call Modal */}
            {activeCall && (
                <JitsiVideoModal
                    roomName={activeCall.roomName || activeCall}
                    title={activeCall.title || 'Mock Session Video Call'}
                    peerName={activeCall.peerName || 'Student'}
                    currentUser={currentUser}
                    onClose={() => setActiveCall(null)}
                />
            )}
        </div>
    );
};

export default AlumniMockSessions;
