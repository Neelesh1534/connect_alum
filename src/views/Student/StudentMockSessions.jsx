import React, { useState, useEffect, useContext, useCallback } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import BookMockSessionModal from '../../components/MockSessions/BookMockSessionModal';
import ScorecardModal from '../../components/MockSessions/ScorecardModal';
import JitsiVideoModal from '../../components/VideoCall/JitsiVideoModal';
import { openUnlimitedVideoCall } from '../../utils/videoCall';

const StudentMockSessions = () => {
    const { url, token } = useContext(StoreContext);
    const [sessions, setSessions] = useState([]);
    const [alumniList, setAlumniList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [selectedAlumni, setSelectedAlumni] = useState(null);
    const [isBookModalOpen, setIsBookModalOpen] = useState(false);
    const [selectedScorecardSession, setSelectedScorecardSession] = useState(null);
    const [activeCall, setActiveCall] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    const fetchSessions = useCallback(async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${url}/api/mock-sessions/student`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setSessions(res.data.sessions);
            }
        } catch (error) {
            console.error("Error loading mock sessions:", error);
            toast.error("Failed to load mock sessions.");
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
        } catch { /* silent */ }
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
            fetchAlumni();
            fetchCurrentUser();
        }
    }, [token, fetchSessions, fetchAlumni, fetchCurrentUser]);

    const filteredSessions = sessions.filter(s => {
        if (filter === 'all') return true;
        return s.status === filter;
    });

    const scheduledCount = sessions.filter(s => s.status === 'scheduled').length;
    const completedCount = sessions.filter(s => s.status === 'completed').length;

    return (
        <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                    <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                        🎯 Mock Interview & Resume Audit Hub
                    </h1>
                    <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                        Book 1-on-1 mock interviews, resume audits, and receive detailed feedback scorecards from alumni.
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        onClick={() => {
                            if (!selectedAlumni && alumniList.length > 0) {
                                setSelectedAlumni(alumniList[0]);
                            }
                            setIsBookModalOpen(true);
                        }}
                        style={{
                            padding: '11px 20px',
                            borderRadius: '10px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: '14px',
                            cursor: 'pointer',
                            outline: 'none',
                            boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        🎯 + Book 1-on-1 Mock Session
                    </button>
                </div>
            </div>

            {/* Stat Widgets */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#64748b', margin: 0, fontWeight: 600 }}>Total Booked Sessions</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#1e293b', margin: '8px 0 0 0' }}>{sessions.length}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#2563eb', margin: 0, fontWeight: 600 }}>Scheduled Upcoming</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#2563eb', margin: '8px 0 0 0' }}>{scheduledCount}</h2>
                </div>
                <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <p style={{ fontSize: '13px', color: '#16a34a', margin: 0, fontWeight: 600 }}>Completed Scorecards 🏆</p>
                    <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#16a34a', margin: '8px 0 0 0' }}>{completedCount}</h2>
                </div>
            </div>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '24px' }}>
                {['all', 'scheduled', 'completed', 'pending'].map(st => (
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
                        {st} {st === 'all' ? `(${sessions.length})` : ''}
                    </button>
                ))}
            </div>

            {/* Sessions Grid */}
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
                    <p style={{ color: '#64748b', fontSize: '14px', maxWidth: '420px', margin: '8px auto 20px auto' }}>
                        Connect with alumni and book 1-on-1 System Design mocks, behavioral interview practice, or resume audits!
                    </p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {filteredSessions.map(session => {
                        const alumni = session.alumniId || {};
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
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                        {alumni.photo ? (
                                            <img
                                                src={alumni.photo.startsWith('http') ? alumni.photo : `${url}${alumni.photo}`}
                                                alt={alumni.name}
                                                style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <div style={{
                                                width: '56px',
                                                height: '56px',
                                                borderRadius: '50%',
                                                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                                                color: '#ffffff',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontWeight: 800,
                                                fontSize: '22px'
                                            }}>
                                                {alumni.name ? alumni.name.charAt(0) : 'A'}
                                            </div>
                                        )}

                                        <div>
                                            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                                                {session.title}
                                            </h3>
                                            <p style={{ fontSize: '14px', color: '#64748b', margin: '4px 0 0 0' }}>
                                                Mentor: <strong>{alumni.name || 'Alumni'}</strong> {alumni.company ? `(${alumni.company})` : ''} • Duration: {session.durationMinutes} mins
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

                                {/* Date, Time & Meeting Link */}
                                <div style={{ backgroundColor: '#f8fafc', padding: '14px 16px', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                                    <div>
                                        <span style={{ fontSize: '13px', color: '#64748b' }}>📅 Date & Time: </span>
                                        <strong style={{ fontSize: '14px', color: '#1e293b' }}>
                                            {new Date(session.date).toLocaleDateString()} at {session.time}
                                        </strong>
                                    </div>

                                    {session.meetingLink ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                            <button
                                                onClick={async () => {
                                                    try {
                                                        await axios.post(`${url}/api/mock-sessions/${session._id}/join`, {}, {
                                                            headers: { Authorization: `Bearer ${token}` }
                                                        });
                                                    } catch (err) {
                                                        console.error("Error notifying mentor of join", err);
                                                    }
                                                    openUnlimitedVideoCall(
                                                        session.meetingLink,
                                                        `Mock Interview: ${session.title}`,
                                                        session.alumniId?.name || 'Mentor'
                                                    );
                                                }}
                                                style={{
                                                    padding: '8px 16px',
                                                    borderRadius: '8px',
                                                    backgroundColor: '#16a34a',
                                                    color: '#ffffff',
                                                    fontWeight: 700,
                                                    fontSize: '13px',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '6px',
                                                    boxShadow: '0 2px 8px rgba(22, 163, 74, 0.3)'
                                                }}
                                            >
                                                📹 Join Video Call & Alert Mentor
                                            </button>
                                            <span style={{ fontSize: '11px', color: '#16a34a', fontWeight: 600 }}>
                                                ⚡ Alerts mentor via instant Email & in-app notification
                                            </span>
                                        </div>
                                    ) : (
                                        <span style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic', background: '#f8fafc', padding: '6px 10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                                            ⏳ Meeting link unlocks once scheduled by mentor
                                        </span>
                                    )}
                                </div>

                                {/* Pre-Call Questionnaire preview */}
                                <div style={{ fontSize: '13px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <div>
                                        <span style={{ color: '#64748b' }}>Target Role & Company: </span>
                                        <strong>{preCall.targetRole}</strong> {preCall.targetCompany ? `at ${preCall.targetCompany}` : ''}
                                    </div>
                                    <div>
                                        <span style={{ color: '#64748b' }}>Focus Areas: </span>
                                        <span>"{preCall.focusAreas}"</span>
                                    </div>
                                </div>

                                {/* Scorecard Action button */}
                                {session.status === 'completed' && session.scorecard && (
                                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <button
                                            onClick={() => setSelectedScorecardSession(session)}
                                            style={{
                                                padding: '10px 20px',
                                                borderRadius: '8px',
                                                border: 'none',
                                                background: 'linear-gradient(135deg, #312e81, #1e1b4b)',
                                                color: '#ffffff',
                                                fontWeight: 700,
                                                fontSize: '13px',
                                                cursor: 'pointer',
                                                boxShadow: '0 4px 12px rgba(49, 46, 129, 0.3)'
                                            }}
                                        >
                                            🏆 View Performance Scorecard
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Modals */}
            <BookMockSessionModal
                isOpen={isBookModalOpen}
                onClose={() => { setIsBookModalOpen(false); setSelectedAlumni(null); }}
                targetAlumni={selectedAlumni}
                alumniList={alumniList}
                onSuccess={fetchSessions}
            />

            {selectedScorecardSession && (
                <ScorecardModal
                    isOpen={!!selectedScorecardSession}
                    onClose={() => setSelectedScorecardSession(null)}
                    session={selectedScorecardSession}
                />
            )}

            {/* In-page Jitsi Video Call Modal */}
            {activeCall && (
                <JitsiVideoModal
                    roomName={activeCall.roomName || activeCall}
                    title={activeCall.title || 'Mock Session Video Call'}
                    peerName={activeCall.peerName || 'Mentor'}
                    currentUser={currentUser}
                    onClose={() => setActiveCall(null)}
                />
            )}
        </div>
    );
};

export default StudentMockSessions;
