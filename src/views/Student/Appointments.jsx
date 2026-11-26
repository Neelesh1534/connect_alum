import React, { useState, useEffect, useContext, useRef, useMemo } from 'react';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';
import JitsiVideoModal from '../../components/VideoCall/JitsiVideoModal';
import { openUnlimitedVideoCall } from '../../utils/videoCall';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCalendarCheck, faCalendarPlus, faUserTie,
    faCalendarAlt, faClock, faCheckCircle,
    faHourglassHalf, faTimesCircle, faVideo,
    faUpload, faTimes, faFilePdf, faFileWord, faFile,
    faExclamationTriangle, faSpinner
} from '@fortawesome/free-solid-svg-icons';

/* ── Status badge config ─────────────────────────────────── */
const statusBadge = {
    approved: { label: 'Approved', icon: faCheckCircle,    bg: '#f0fdf4', color: '#15803d', border: '#bbf7d0' },
    pending:  { label: 'Pending',  icon: faHourglassHalf, bg: '#fffbeb', color: '#b45309', border: '#fde68a' },
    rejected: { label: 'Rejected', icon: faTimesCircle,   bg: '#fef2f2', color: '#b91c1c', border: '#fecaca' },
};

/* ── Input style helper ──────────────────────────────────── */
const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    backgroundColor: '#f9fafb',
    fontSize: '14px',
    color: '#1f2937',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border 0.15s, background 0.15s',
};

const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#374151',
    marginBottom: '6px',
};

/* ── Main Component ──────────────────────────────────────── */
const MAX_FILE_MB = 5;
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;

const getResumeIcon = (type = '') => {
    if (type.includes('pdf')) return faFilePdf;
    if (type.includes('word') || type.includes('document')) return faFileWord;
    return faFile;
};
const getResumeIconColor = (type = '') => {
    if (type.includes('pdf')) return '#ef4444';
    if (type.includes('word') || type.includes('document')) return '#2563eb';
    return '#6366f1';
};

const Appointments = () => {
    const { url, token } = useContext(StoreContext);
    const [appointments, setAppointments] = useState([]);
    const [connectedMentors, setConnectedMentors] = useState([]);
    const [allMentors, setAllMentors] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [activeCall, setActiveCall] = useState(null); // Jitsi room URL
    const [refreshing, setRefreshing] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [formData, setFormData] = useState({
        alumniId: '', date: '', time: '', topic: '', description: '',
    });
    const [currentUser, setCurrentUser] = useState(null);
    // Resume attachment
    const [resume, setResume] = useState(null); // { name, type, dataUrl }
    const [resumeError, setResumeError] = useState('');
    const resumeInputRef = useRef(null);

    // ── Initial load + auto-poll every 10 s ──
    /* eslint-disable react-hooks/exhaustive-deps */
    useEffect(() => {
        fetchAppointments();
        fetchMentorsData();
        fetchCurrentUser();

        // Auto-refresh both appointments AND mentors so UI always reflects DB state
        const interval = setInterval(() => {
            fetchAppointments();
            fetchMentorsData();
        }, 10000);

        return () => clearInterval(interval);
    }, [url, token]);
    /* eslint-enable react-hooks/exhaustive-deps */

    const fetchAppointments = async (manual = false) => {
        try {
            if (manual) setRefreshing(true);
            const res = await axios.get(url + '/api/student/appointments', { headers: { Authorization: `Bearer ${token}` } });
            if (res.data.success) {
                setAppointments(res.data.appointments);
                setLastUpdated(new Date());
            }
        } catch (err) { console.error('Error fetching appointments:', err); }
        finally { if (manual) setRefreshing(false); }
    };

    const fetchMentorsData = async () => {
        try {
            const connRes = await axios.get(url + '/api/student/connections', { headers: { Authorization: `Bearer ${token}` } });
            if (connRes.data.success) {
                const accepted = connRes.data.requests.filter(r => r.status === 'accepted');
                setConnectedMentors(accepted.map(r => r.alumniId).filter(Boolean));
            }
        } catch (err) {
            console.error('Error fetching connections:', err);
        }

        try {
            const dirRes = await axios.get(url + '/api/student/mentors', { headers: { Authorization: `Bearer ${token}` } });
            if (dirRes.data.success && Array.isArray(dirRes.data.mentors)) {
                setAllMentors(dirRes.data.mentors);
            }
        } catch (err) {
            console.error('Error fetching directory mentors:', err);
        }
    };

    // Combine connected mentors and all directory mentors
    const availableMentors = useMemo(() => {
        const list = [];
        const seenIds = new Set();

        connectedMentors.forEach(m => {
            if (m && m._id && !seenIds.has(m._id)) {
                seenIds.add(m._id);
                list.push({ ...m, isConnected: true });
            }
        });

        allMentors.forEach(m => {
            if (m && m._id && !seenIds.has(m._id)) {
                seenIds.add(m._id);
                list.push({ ...m, isConnected: false });
            }
        });

        return list;
    }, [connectedMentors, allMentors]);

    const fetchCurrentUser = async () => {
        try {
            const res = await axios.get(url + '/api/user/profile', { headers: { Authorization: `Bearer ${token}` } });
            if (res.data.success) setCurrentUser(res.data.user);
        } catch (err) { console.error('Error fetching profile:', err); }
    };

    const handleInputChange = e => {
        setErrorMessage('');
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleResumeSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setResumeError('');
        if (file.size > MAX_FILE_BYTES) {
            setResumeError(`File too large. Max ${MAX_FILE_MB}MB allowed.`);
            e.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => setResume({ name: file.name, type: file.type, dataUrl: ev.target.result, file });
        reader.readAsDataURL(file);
        e.target.value = '';
    };

    const removeResume = () => { setResume(null); setResumeError(''); };

    const handleBook = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        if (!formData.alumniId) {
            setErrorMessage('Please select an alumni mentor from the dropdown.');
            return;
        }
        if (!formData.date || !formData.time) {
            setErrorMessage('Please choose a valid date and time for the appointment.');
            return;
        }
        if (!formData.topic.trim()) {
            setErrorMessage('Please provide a topic for your session.');
            return;
        }
        if (!formData.description.trim()) {
            setErrorMessage('Please provide a short description or agenda for the mentor.');
            return;
        }

        try {
            setIsSubmitting(true);
            const localDateTime = new Date(`${formData.date}T${formData.time}`);
            const utcDateTime = localDateTime.toISOString();

            const formDataPayload = new FormData();
            formDataPayload.append('alumniId', formData.alumniId);
            formDataPayload.append('date', formData.date);
            formDataPayload.append('time', formData.time);
            formDataPayload.append('utcDateTime', utcDateTime);
            formDataPayload.append('topic', formData.topic);
            formDataPayload.append('description', formData.description);
            if (resume && resume.file) {
                formDataPayload.append('resume', resume.file);
            }

            const res = await axios.post(url + '/api/student/book-appointment', formDataPayload, { 
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                } 
            });
            if (res.data.success) {
                setSubmitted(true);
                setSuccessMessage('🎉 Appointment requested successfully! The mentor has been notified via Email & In-App Alert.');
                setFormData({ alumniId: '', date: '', time: '', topic: '', description: '' });
                setResume(null);
                fetchAppointments();
                setTimeout(() => {
                    setSubmitted(false);
                    setSuccessMessage('');
                }, 6000);
            } else {
                setErrorMessage(res.data.message || 'Failed to book appointment.');
            }
        } catch (err) {
            console.error("Booking error:", err);
            setErrorMessage(err.response?.data?.message || err.message || 'Failed to book appointment.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const noMentors = availableMentors.length === 0;

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '28px' }}>

            {/* ── Page Header ── */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '20px', borderBottom: '1px solid #e5e7eb' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{
                        width: '44px', height: '44px', borderRadius: '12px',
                        backgroundColor: '#eff6ff', color: '#2563eb',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
                    }}>
                        <FontAwesomeIcon icon={faVideo} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', margin: 0 }}>
                            Voice Calls &amp; Appointments
                        </h1>
                        <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{
                                width: '7px', height: '7px', borderRadius: '50%',
                                backgroundColor: '#22c55e', display: 'inline-block',
                                animation: 'pulse 2s infinite',
                            }} />
                            Live — auto-refreshes every 10 s
                            {lastUpdated && (
                                <span style={{ color: '#9ca3af', fontSize: '11px' }}>
                                    · Last updated {lastUpdated.toLocaleTimeString()}
                                </span>
                            )}
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => fetchAppointments(true)}
                    disabled={refreshing}
                    style={{
                        padding: '9px 18px', borderRadius: '10px',
                        backgroundColor: refreshing ? '#e5e7eb' : '#2563eb',
                        color: refreshing ? '#9ca3af' : '#fff',
                        border: 'none', fontSize: '13px', fontWeight: 600,
                        cursor: refreshing ? 'wait' : 'pointer',
                        display: 'flex', alignItems: 'center', gap: '6px',
                        transition: 'background 0.15s',
                    }}
                >
                    {refreshing ? '⟳ Refreshing…' : '🔄 Refresh Now'}
                </button>
            </div>

            {/* ── Session Identity Banner ── */}
            {currentUser && (
                <div style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    backgroundColor: currentUser.role !== 'student' ? '#fef2f2' : '#f0fdf4',
                    border: `1px solid ${currentUser.role !== 'student' ? '#fecaca' : '#bbf7d0'}`,
                    display: 'flex', alignItems: 'center', gap: '10px',
                    fontSize: '13px',
                }}>
                    <span style={{ fontSize: '18px' }}>{currentUser.role !== 'student' ? '⚠️' : '✅'}</span>
                    <div>
                        {currentUser.role !== 'student' ? (
                            <strong style={{ color: '#b91c1c' }}>
                                Wrong account! You are logged in as <em>{currentUser.name}</em> ({currentUser.role}).
                                Student data is blocked. Please log in as a Student account.
                            </strong>
                        ) : (
                            <span style={{ color: '#15803d' }}>
                                Logged in as <strong>{currentUser.name}</strong> ({currentUser.email}) · Role: Student
                            </span>
                        )}
                    </div>
                </div>
            )}

            {/* ── Two-column layout ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>

                {/* ── Left: Booking Form ── */}
                <div style={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '16px',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                    padding: '28px',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
                            <FontAwesomeIcon icon={faCalendarPlus} />
                        </div>
                        <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>Book New Appointment</h2>
                    </div>

                    {successMessage && (
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0',
                            borderRadius: '10px', padding: '12px 16px', marginBottom: '20px',
                            fontSize: '13px', fontWeight: 600, color: '#15803d',
                        }}>
                            <FontAwesomeIcon icon={faCheckCircle} />
                            {successMessage}
                        </div>
                    )}

                    {errorMessage && (
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            backgroundColor: '#fef2f2', border: '1px solid #fecaca',
                            borderRadius: '10px', padding: '12px 16px', marginBottom: '20px',
                            fontSize: '13px', fontWeight: 600, color: '#b91c1c',
                        }}>
                            <FontAwesomeIcon icon={faExclamationTriangle} />
                            {errorMessage}
                        </div>
                    )}

                    <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div>
                            <label style={labelStyle}>
                                <FontAwesomeIcon icon={faUserTie} style={{ marginRight: '6px', color: '#9ca3af' }} />
                                Select Alumni Mentor *
                            </label>
                            <select
                                name="alumniId"
                                value={formData.alumniId}
                                onChange={handleInputChange}
                                required
                                style={{ ...inputStyle, cursor: noMentors ? 'not-allowed' : 'pointer' }}
                                disabled={noMentors}
                                onFocus={e => { e.target.style.borderColor = '#93c5fd'; e.target.style.backgroundColor = '#fff'; }}
                                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.backgroundColor = '#f9fafb'; }}
                            >
                                <option value="">
                                    {noMentors ? 'No mentors found in network' : '-- Select an Alumni Mentor --'}
                                </option>
                                
                                {connectedMentors.length > 0 && (
                                    <optgroup label="⭐ Connected Mentors">
                                        {connectedMentors.map((m, i) => (
                                            <option key={`conn-${m._id || i}`} value={m._id}>
                                                ⭐ {m.name} — {m.company || m.role || 'Alumni'}
                                            </option>
                                        ))}
                                    </optgroup>
                                )}

                                {allMentors.filter(am => !connectedMentors.some(cm => cm._id === am._id)).length > 0 && (
                                    <optgroup label="👥 All Alumni Mentors">
                                        {allMentors
                                            .filter(am => !connectedMentors.some(cm => cm._id === am._id))
                                            .map((m, i) => (
                                                <option key={`all-${m._id || i}`} value={m._id}>
                                                    {m.name} — {m.company || m.position || 'Alumni Mentor'}
                                                </option>
                                            ))}
                                    </optgroup>
                                )}
                            </select>
                            {noMentors && (
                                <p style={{ fontSize: '12px', color: '#f59e0b', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <FontAwesomeIcon icon={faUserTie} style={{ fontSize: '11px' }} />
                                    Loading alumni mentors from directory...
                                </p>
                            )}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                            <div>
                                <label style={labelStyle}>
                                    <FontAwesomeIcon icon={faCalendarAlt} style={{ marginRight: '6px', color: '#9ca3af' }} />
                                    Date *
                                </label>
                                <input
                                    type="date" name="date" required
                                    min={new Date().toISOString().split('T')[0]}
                                    value={formData.date} onChange={handleInputChange}
                                    style={inputStyle}
                                    onFocus={e => { e.target.style.borderColor = '#93c5fd'; e.target.style.backgroundColor = '#fff'; }}
                                    onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.backgroundColor = '#f9fafb'; }}
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>
                                    <FontAwesomeIcon icon={faClock} style={{ marginRight: '6px', color: '#9ca3af' }} />
                                    Time *
                                </label>
                                <input
                                    type="time" name="time" required
                                    value={formData.time} onChange={handleInputChange}
                                    style={inputStyle}
                                    onFocus={e => { e.target.style.borderColor = '#93c5fd'; e.target.style.backgroundColor = '#fff'; }}
                                    onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.backgroundColor = '#f9fafb'; }}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={labelStyle}>Topic *</label>
                            <input
                                type="text" name="topic" required
                                value={formData.topic} onChange={handleInputChange}
                                placeholder="E.g., Resume Review, Mock Interview, Career Guidance"
                                style={inputStyle}
                                onFocus={e => { e.target.style.borderColor = '#93c5fd'; e.target.style.backgroundColor = '#fff'; }}
                                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.backgroundColor = '#f9fafb'; }}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Agenda / Description *</label>
                            <textarea
                                name="description" required rows={4}
                                value={formData.description} onChange={handleInputChange}
                                placeholder="Briefly describe what you'd like to discuss in this session..."
                                style={{ ...inputStyle, resize: 'none', fontFamily: 'inherit' }}
                                onFocus={e => { e.target.style.borderColor = '#93c5fd'; e.target.style.backgroundColor = '#fff'; }}
                                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.backgroundColor = '#f9fafb'; }}
                            />
                        </div>

                        {/* ── Resume Upload ── */}
                        <div>
                            <label style={labelStyle}>
                                <FontAwesomeIcon icon={faUpload} style={{ marginRight: '6px', color: '#9ca3af' }} />
                                Attach Resume <span style={{ fontWeight: 400, color: '#9ca3af' }}>(optional, PDF/Word, max 5MB)</span>
                            </label>
                            {/* Hidden file input */}
                            <input
                                ref={resumeInputRef}
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleResumeSelect}
                                style={{ display: 'none' }}
                            />
                            {resume ? (
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: '10px',
                                    padding: '10px 14px',
                                    backgroundColor: '#eff6ff',
                                    border: '1px solid #bfdbfe',
                                    borderRadius: '10px',
                                }}>
                                    <FontAwesomeIcon
                                        icon={getResumeIcon(resume.type)}
                                        style={{ fontSize: '20px', color: getResumeIconColor(resume.type), flexShrink: 0 }}
                                    />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: '#1d4ed8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {resume.name}
                                        </p>
                                        <p style={{ margin: '2px 0 0 0', fontSize: '11px', color: '#6b7280' }}>Will be shared with the mentor</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={removeResume}
                                        style={{
                                            width: '28px', height: '28px', borderRadius: '50%',
                                            border: 'none', backgroundColor: '#dbeafe', color: '#1d4ed8',
                                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '12px', flexShrink: 0,
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faTimes} />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => resumeInputRef.current?.click()}
                                    style={{
                                        width: '100%', padding: '10px 14px',
                                        border: '1.5px dashed #d1d5db',
                                        borderRadius: '10px',
                                        backgroundColor: '#f9fafb',
                                        color: '#6b7280',
                                        fontSize: '13px', fontWeight: 500,
                                        cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                        transition: 'border 0.15s, background 0.15s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.backgroundColor = '#eff6ff'; e.currentTarget.style.color = '#2563eb'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.backgroundColor = '#f9fafb'; e.currentTarget.style.color = '#6b7280'; }}
                                >
                                    <FontAwesomeIcon icon={faUpload} />
                                    Click to attach your resume
                                </button>
                            )}
                            {resumeError && (
                                <p style={{ margin: '6px 0 0 0', fontSize: '12px', color: '#b91c1c', fontWeight: 600 }}>⚠️ {resumeError}</p>
                            )}
                        </div>

                        <button
                            id="submit-appointment-btn"
                            type="submit"
                            disabled={noMentors || isSubmitting}
                            style={{
                                padding: '13px 0',
                                backgroundColor: (noMentors || isSubmitting) ? '#93c5fd' : '#2563eb',
                                color: '#fff',
                                border: 'none', borderRadius: '10px',
                                fontSize: '14px', fontWeight: 700,
                                cursor: (noMentors || isSubmitting) ? 'not-allowed' : 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                boxShadow: (noMentors || isSubmitting) ? 'none' : '0 4px 12px rgba(37,99,235,0.3)',
                                transition: 'all 0.15s ease',
                            }}
                            onMouseEnter={e => { if (!noMentors && !isSubmitting) e.currentTarget.style.backgroundColor = '#1d4ed8'; }}
                            onMouseLeave={e => { if (!noMentors && !isSubmitting) e.currentTarget.style.backgroundColor = '#2563eb'; }}
                        >
                            {isSubmitting ? (
                                <>
                                    <FontAwesomeIcon icon={faSpinner} spin />
                                    Sending Appointment Request...
                                </>
                            ) : (
                                <>
                                    <FontAwesomeIcon icon={faCalendarPlus} />
                                    {noMentors ? 'No Mentors Available' : 'Request Appointment'}
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* ── Right: Appointment History ── */}
                <div style={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '16px',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#f0fdf4', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
                                <FontAwesomeIcon icon={faCalendarCheck} />
                            </div>
                            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>My Appointments</h2>
                        </div>
                        {appointments.length > 0 && (
                            <span style={{ fontSize: '12px', fontWeight: 600, backgroundColor: '#dbeafe', color: '#1e40af', padding: '3px 10px', borderRadius: '999px' }}>
                                {appointments.length} total
                            </span>
                        )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '520px' }}>
                        {appointments.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '48px 20px', backgroundColor: '#f9fafb', borderRadius: '12px', border: '1px dashed #d1d5db' }}>
                                <FontAwesomeIcon icon={faCalendarAlt} style={{ fontSize: '32px', color: '#d1d5db', marginBottom: '12px' }} />
                                <p style={{ fontSize: '14px', fontWeight: 600, color: '#374151', margin: 0 }}>No appointments yet</p>
                                <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '6px' }}>
                                    Book your first session using the form on the left.
                                </p>
                            </div>
                        ) : appointments.map(app => {
                            const badge = statusBadge[app.status] || statusBadge.pending;
                            const isApproved = app.status === 'approved';
                            const isPending = app.status === 'pending';
                            return (
                                <div key={app._id} style={{
                                    padding: '16px',
                                    border: isApproved ? '1px solid #a5b4fc' : '1px solid #f3f4f6',
                                    borderRadius: '12px',
                                    backgroundColor: isApproved ? '#f5f3ff' : '#fafafa',
                                    display: 'flex', flexDirection: 'column', gap: '8px',
                                    transition: 'border 0.15s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = isApproved ? '#818cf8' : '#e5e7eb'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = isApproved ? '#a5b4fc' : '#f3f4f6'}
                                >
                                    {/* Topic + status */}
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                                        <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#111827', margin: 0 }}>{app.topic}</h3>
                                        <span style={{
                                            display: 'flex', alignItems: 'center', gap: '5px',
                                            fontSize: '11px', fontWeight: 700,
                                            backgroundColor: badge.bg, color: badge.color,
                                            border: `1px solid ${badge.border}`,
                                            padding: '3px 10px', borderRadius: '999px',
                                            whiteSpace: 'nowrap', flexShrink: 0,
                                        }}>
                                            <FontAwesomeIcon icon={badge.icon} style={{ fontSize: '10px' }} />
                                            {badge.label}
                                        </span>
                                    </div>

                                    {/* Mentor */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#6b7280' }}>
                                        <FontAwesomeIcon icon={faUserTie} style={{ fontSize: '11px', color: '#9ca3af' }} />
                                        <span><strong style={{ color: '#374151' }}>Mentor:</strong> {app.alumniId?.name || 'Unknown'}</span>
                                    </div>

                                    {/* Date/time */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#6b7280' }}>
                                        <FontAwesomeIcon icon={faClock} style={{ fontSize: '11px', color: '#9ca3af' }} />
                                        <span>
                                            <strong style={{ color: '#374151' }}>When:</strong>{' '}
                                            {app.utcDateTime ? new Date(app.utcDateTime).toLocaleString('en-IN', {
                                                day: 'numeric', month: 'short', year: 'numeric',
                                                hour: 'numeric', minute: '2-digit', hour12: true
                                            }) : `${new Date(app.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} at ${app.time}`}
                                        </span>
                                    </div>

                                    {/* ── Video Call CTA (approved only) ── */}
                                    {isApproved ? (
                                        <div style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <button
                                                id={`join-call-student-${app._id}`}
                                                onClick={async () => {
                                                    try {
                                                        const token = localStorage.getItem("token");
                                                        await axios.post(
                                                            `${url}/api/student/appointments/${app._id}/join`,
                                                            {},
                                                            { headers: { Authorization: `Bearer ${token}` } }
                                                        );
                                                    } catch (err) {
                                                        console.error("Error notifying alumni of call join", err);
                                                    }
                                                    openUnlimitedVideoCall(
                                                        app.meetingLink,
                                                        `Mentorship: ${app.topic || 'Appointment'}`,
                                                        app.alumniId?.name || 'Mentor'
                                                    );
                                                }}
                                                style={{
                                                    padding: '10px 0',
                                                    background: 'linear-gradient(135deg, #16a34a, #15803d)',
                                                    color: '#fff', border: 'none',
                                                    borderRadius: '10px', fontSize: '13px', fontWeight: 700,
                                                    cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                                    boxShadow: '0 3px 10px rgba(22,163,74,0.4)',
                                                    transition: 'transform 0.15s, box-shadow 0.15s',
                                                }}
                                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 18px rgba(22,163,74,0.5)'; }}
                                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 3px 10px rgba(22,163,74,0.4)'; }}
                                            >
                                                🎥 Join Video Call & Alert Mentor
                                            </button>
                                            <p style={{ fontSize: '11px', color: '#15803d', margin: 0, textAlign: 'center', fontWeight: 600 }}>
                                                ⚡ Mentor will receive an instant Email & notification alert.
                                            </p>
                                        </div>
                                    ) : isPending ? (
                                        <div style={{ marginTop: '6px', padding: '8px 12px', background: '#fffbeb', borderRadius: '8px', border: '1px solid #fde68a', textAlign: 'center' }}>
                                            <p style={{ fontSize: '12px', color: '#b45309', margin: 0, fontWeight: 600 }}>
                                                ⏳ Awaiting Mentor Approval
                                            </p>
                                            <p style={{ fontSize: '11px', color: '#92400e', margin: '2px 0 0 0' }}>
                                                Video call unlocks once your mentor accepts this request.
                                            </p>
                                        </div>
                                    ) : null}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ── In-page Jitsi Video Call Modal ── */}
            {activeCall && (
                <JitsiVideoModal
                    roomName={activeCall.roomName || activeCall}
                    title={activeCall.title || 'Live Video Mentorship'}
                    peerName={activeCall.peerName || 'Mentor'}
                    currentUser={currentUser}
                    onClose={() => setActiveCall(null)}
                />
            )}

            {/* Keyframe animations */}
            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.4; transform: scale(0.75); }
                }
            `}</style>
        </div>
    );
};

export default Appointments;
