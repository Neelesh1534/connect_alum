import React, { useState, useContext, useEffect } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const MatchPreferencesModal = ({ isOpen, onClose, currentStudent, onSuccess }) => {
    const { url, token } = useContext(StoreContext);
    const [targetRole, setTargetRole] = useState('');
    const [skillsText, setSkillsText] = useState('');
    const [department, setDepartment] = useState('');
    const [bioText, setBioText] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (currentStudent) {
            setTargetRole(currentStudent.headline || '');
            setSkillsText(Array.isArray(currentStudent.skills) ? currentStudent.skills.join(', ') : '');
            setDepartment(currentStudent.department || '');
            setBioText(currentStudent.bio || '');
        }
    }, [currentStudent]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            const parsedSkills = skillsText.split(',').map(s => s.trim()).filter(Boolean);

            const res = await axios.post(`${url}/api/student/match-preferences`, {
                skills: parsedSkills,
                headline: targetRole,
                bio: bioText,
                department
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data.success) {
                toast.success("AI Matchmaking preferences updated!");
                if (onSuccess) onSuccess();
                onClose();
            } else {
                toast.error(res.data.message || "Failed to update preferences.");
            }
        } catch (error) {
            console.error("Error updating match preferences:", error);
            toast.error("Error updating match preferences.");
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
                maxWidth: '540px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden',
                animation: 'modalSlideIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
                {/* Header */}
                <div style={{
                    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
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
                        <span style={{ fontSize: '28px' }}>🤖</span>
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>AI Matchmaking Preferences</h3>
                            <p style={{ fontSize: '12px', color: '#c7d2fe', margin: '2px 0 0 0' }}>
                                Customize your career goals to recalculate mentor compatibility.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '4px' }}>
                            Target Role / Headline *
                        </label>
                        <input
                            type="text"
                            value={targetRole}
                            onChange={(e) => setTargetRole(e.target.value)}
                            placeholder="e.g. Aspiring Frontend Engineer, Data Scientist"
                            required
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '4px' }}>
                            Your Key Skills (Comma separated) *
                        </label>
                        <input
                            type="text"
                            value={skillsText}
                            onChange={(e) => setSkillsText(e.target.value)}
                            placeholder="e.g. React, Node.js, Python, System Design"
                            required
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '4px' }}>
                                Department / Major
                            </label>
                            <input
                                type="text"
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                placeholder="e.g. Computer Science"
                                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '4px' }}>
                                Target Companies
                            </label>
                            <input
                                type="text"
                                value={bioText}
                                onChange={(e) => setBioText(e.target.value)}
                                placeholder="e.g. Google, Amazon, Meta"
                                style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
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
                                background: 'linear-gradient(135deg, #4f46e5, #3730a3)',
                                color: '#ffffff',
                                fontWeight: 700,
                                cursor: submitting ? 'not-allowed' : 'pointer',
                                boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
                            }}
                        >
                            {submitting ? 'Recalculating...' : '⚡ Recalculate AI Matches'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MatchPreferencesModal;
