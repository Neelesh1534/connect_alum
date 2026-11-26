import React, { useState, useContext, useEffect } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const sessionCategories = [
    {
        id: 'technical_mock',
        title: '💻 Technical Mock Interview',
        desc: 'System design, DSA, live coding, and technical problem-solving critique.',
        defaultDuration: 60
    },
    {
        id: 'behavioral_mock',
        title: '🗣️ Behavioral & Leadership Mock',
        desc: 'STAR method practice, leadership scenarios, culture fit, and soft skills.',
        defaultDuration: 45
    },
    {
        id: 'resume_audit',
        title: '📄 Resume & Portfolio Audit',
        desc: 'Line-by-line resume feedback, bullet impact scoring, and ATS optimization.',
        defaultDuration: 30
    },
    {
        id: 'career_strategy',
        title: '🚀 Career Strategy & Negotiation',
        desc: 'Career roadmap, switching domains, and salary negotiation tactics.',
        defaultDuration: 30
    }
];

const BookMockSessionModal = ({ isOpen, onClose, targetAlumni, alumniList = [], onSuccess }) => {
    const { url, token } = useContext(StoreContext);
    const [activeAlumni, setActiveAlumni] = useState(targetAlumni || (alumniList.length > 0 ? alumniList[0] : null));
    const [selectedCategory, setSelectedCategory] = useState(sessionCategories[0].id);
    const [targetRole, setTargetRole] = useState('');
    const [targetCompany, setTargetCompany] = useState('');
    const [focusAreas, setFocusAreas] = useState('');
    const [experienceLevel, setExperienceLevel] = useState('Student / Entry Level');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('14:00');
    const [resumeFile, setResumeFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (targetAlumni) {
            setActiveAlumni(targetAlumni);
        } else if (alumniList && alumniList.length > 0) {
            setActiveAlumni(prev => prev || alumniList[0]);
        }
    }, [targetAlumni, alumniList]);

    useEffect(() => {
        if (activeAlumni?.company) {
            setTargetCompany(activeAlumni.company);
        }
    }, [activeAlumni]);

    if (!isOpen) return null;
    const currentAlumniObj = activeAlumni || targetAlumni;
    if (!currentAlumniObj && alumniList.length === 0) return null;

    const currentCatObj = sessionCategories.find(c => c.id === selectedCategory) || sessionCategories[0];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!currentAlumniObj) {
            toast.error("Please select an Alumni mentor.");
            return;
        }
        if (!targetRole || !focusAreas || !date || !time) {
            toast.error("Please fill in all required questionnaire fields.");
            return;
        }

        try {
            setSubmitting(true);
            const formData = new FormData();
            formData.append('alumniId', currentAlumniObj._id);
            formData.append('sessionCategory', selectedCategory);
            formData.append('title', currentCatObj.title);
            formData.append('durationMinutes', currentCatObj.defaultDuration);
            formData.append('date', date);
            formData.append('time', time);
            formData.append('targetRole', targetRole);
            formData.append('targetCompany', targetCompany);
            formData.append('focusAreas', focusAreas);
            formData.append('experienceLevel', experienceLevel);

            if (resumeFile) {
                formData.append('resume', resumeFile);
            }

            const response = await axios.post(`${url}/api/mock-sessions/book`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                toast.success("Mock session requested successfully!");
                if (onSuccess) onSuccess();
                onClose();
            } else {
                toast.error(response.data.message || "Failed to book session.");
            }
        } catch (error) {
            console.error("Booking error:", error);
            toast.error(error.response?.data?.message || "Error requesting mock session.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
        }}>
            <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                width: '100%',
                maxWidth: '640px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Header */}
                <div style={{
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                    padding: '20px 24px',
                    color: '#ffffff',
                    position: 'relative'
                }}>
                    <button
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: '16px',
                            right: '16px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: 'none',
                            color: '#ffffff',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            fontSize: '16px',
                            cursor: 'pointer'
                        }}
                    >
                        ✕
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '28px' }}>🎯</span>
                        <div>
                            <h3 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>Book 1-on-1 Mock & Review Session</h3>
                            {currentAlumniObj && (
                                <p style={{ fontSize: '13px', color: '#94a3b8', margin: '2px 0 0 0' }}>
                                    Host Alumni: <strong style={{ color: '#60a5fa' }}>{currentAlumniObj.name}</strong> {currentAlumniObj.company ? `(${currentAlumniObj.company})` : ''}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Scrollable Form Body */}
                <form onSubmit={handleSubmit} style={{ padding: '20px 24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>

                    {/* Step 0: Alumni Selector if list is available */}
                    {alumniList && alumniList.length > 0 && (
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>
                                Target Alumni Mentor *
                            </label>
                            <select
                                value={currentAlumniObj?._id || ''}
                                onChange={(e) => {
                                    const selected = alumniList.find(a => a._id === e.target.value);
                                    if (selected) setActiveAlumni(selected);
                                }}
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    borderRadius: '8px',
                                    border: '1px solid #cbd5e1',
                                    fontSize: '14px',
                                    backgroundColor: '#f8fafc',
                                    fontWeight: 600,
                                    color: '#0f172a',
                                    boxSizing: 'border-box'
                                }}
                            >
                                {alumniList.map(a => (
                                    <option key={a._id} value={a._id}>
                                        {a.name} {a.company ? `(${a.company})` : ''} {a.currentRole ? `- ${a.currentRole}` : ''}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Step 1: Session Category */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
                            1. Select Session Type
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {sessionCategories.map(cat => {
                                const isSelected = selectedCategory === cat.id;
                                return (
                                    <div
                                        key={cat.id}
                                        onClick={() => setSelectedCategory(cat.id)}
                                        style={{
                                            border: isSelected ? '2px solid #2563eb' : '1px solid #e2e8f0',
                                            backgroundColor: isSelected ? '#eff6ff' : '#f8fafc',
                                            borderRadius: '10px',
                                            padding: '12px',
                                            cursor: 'pointer',
                                            transition: 'all 0.15s ease'
                                        }}
                                    >
                                        <div style={{ fontSize: '14px', fontWeight: 700, color: isSelected ? '#1d4ed8' : '#1e293b' }}>
                                            {cat.title}
                                        </div>
                                        <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px', lineHeight: '1.3' }}>
                                            {cat.desc}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Step 2: Pre-Call Questionnaire */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
                            2. Pre-Call Questionnaire (Help Alumni Prepare)
                        </label>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>
                                    Target Role *
                                </label>
                                <input
                                    type="text"
                                    value={targetRole}
                                    onChange={(e) => setTargetRole(e.target.value)}
                                    placeholder="e.g. Frontend Engineer, SDE II"
                                    required
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '12px', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>
                                    Target Company (Optional)
                                </label>
                                <input
                                    type="text"
                                    value={targetCompany}
                                    onChange={(e) => setTargetCompany(e.target.value)}
                                    placeholder="e.g. Google, Amazon, Startup"
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '12px' }}>
                            <label style={{ display: 'block', fontSize: '12px', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>
                                Specific Topics & Focus Areas *
                            </label>
                            <textarea
                                value={focusAreas}
                                onChange={(e) => setFocusAreas(e.target.value)}
                                placeholder="What specific topics, questions, or resume sections would you like to focus on during the call?"
                                rows={3}
                                required
                                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box', fontFamily: 'inherit' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>
                                    Experience Level
                                </label>
                                <select
                                    value={experienceLevel}
                                    onChange={(e) => setExperienceLevel(e.target.value)}
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', backgroundColor: '#fff' }}
                                >
                                    <option value="Student / Entry Level">Student / Entry Level</option>
                                    <option value="Junior (1-2 YOE)">Junior (1-2 YOE)</option>
                                    <option value="Mid-Level (3+ YOE)">Mid-Level (3+ YOE)</option>
                                    <option value="Career Switcher">Career Switcher</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '12px', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>
                                    Attach Resume (PDF/DOC)
                                </label>
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    onChange={(e) => setResumeFile(e.target.files[0])}
                                    style={{ width: '100%', padding: '6px', fontSize: '12px', border: '1px border-dashed #cbd5e1', borderRadius: '8px' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Step 3: Date & Time */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
                            3. Select Date & Time
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>Date *</label>
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '12px', color: '#334155', fontWeight: 600, marginBottom: '4px' }}>Preferred Time *</label>
                                <input
                                    type="time"
                                    value={time}
                                    onChange={(e) => setTime(e.target.value)}
                                    required
                                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit buttons */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                        <button
                            type="button"
                            onClick={onClose}
                            style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#475569', fontWeight: 600, cursor: 'pointer' }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            style={{
                                padding: '9px 20px',
                                borderRadius: '8px',
                                border: 'none',
                                background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                                color: '#ffffff',
                                fontWeight: 700,
                                cursor: submitting ? 'not-allowed' : 'pointer',
                                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
                            }}
                        >
                            {submitting ? 'Submitting Request...' : '📅 Request Mock Session'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookMockSessionModal;
