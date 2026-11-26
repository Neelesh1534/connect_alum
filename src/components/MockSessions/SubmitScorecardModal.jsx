import React, { useState, useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const SubmitScorecardModal = ({ isOpen, onClose, session, onSuccess }) => {
    const { url, token } = useContext(StoreContext);
    const [overallRating, setOverallRating] = useState(5);
    const [technicalScore, setTechnicalScore] = useState(4);
    const [communicationScore, setCommunicationScore] = useState(4);
    const [problemSolvingScore, setProblemSolvingScore] = useState(4);
    const [resumeImpactScore, setResumeImpactScore] = useState(4);
    const [keyStrengths, setKeyStrengths] = useState('Clear communication, Good system design basics');
    const [areasForImprovement, setAreasForImprovement] = useState('Brush up on database indexing, STAR format for story telling');
    const [verdict, setVerdict] = useState('good_progress_needs_practice');
    const [detailedFeedback, setDetailedFeedback] = useState('');
    const [submitting, setSubmitting] = useState(false);

    if (!isOpen || !session) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            const response = await axios.post(`${url}/api/mock-sessions/${session._id}/scorecard`, {
                overallRating,
                technicalScore,
                communicationScore,
                problemSolvingScore,
                resumeImpactScore,
                keyStrengths: keyStrengths.split(',').map(s => s.trim()).filter(Boolean),
                areasForImprovement: areasForImprovement.split(',').map(s => s.trim()).filter(Boolean),
                verdict,
                detailedFeedback
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data.success) {
                toast.success("Feedback scorecard submitted successfully!");
                if (onSuccess) onSuccess();
                onClose();
            } else {
                toast.error(response.data.message || "Failed to submit scorecard.");
            }
        } catch (error) {
            console.error("Scorecard submit error:", error);
            toast.error("Error submitting scorecard.");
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
                    background: 'linear-gradient(135deg, #166534 0%, #14532d 100%)',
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
                        <span style={{ fontSize: '28px' }}>✍️</span>
                        <div>
                            <h3 style={{ fontSize: '20px', fontWeight: 800, margin: 0 }}>Create Candidate Scorecard</h3>
                            <p style={{ fontSize: '13px', color: '#bbf7d0', margin: '2px 0 0 0' }}>
                                Candidate: <strong style={{ color: '#ffffff' }}>{session.studentId?.name || 'Student'}</strong> • {session.title}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} style={{ padding: '20px 24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>

                    {/* Verdict */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>
                            Overall Hiring Verdict *
                        </label>
                        <select
                            value={verdict}
                            onChange={(e) => setVerdict(e.target.value)}
                            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', fontWeight: 600, backgroundColor: '#f8fafc' }}
                        >
                            <option value="ready_for_onsite">🚀 Ready for Onsite Interviews!</option>
                            <option value="good_progress_needs_practice">⚡ Good Progress - Needs Targeted Practice</option>
                            <option value="needs_significant_prep">📚 Needs Structured Preparation</option>
                        </select>
                    </div>

                    {/* Star Ratings sliders */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
                            Competency Scores (1 to 5 Stars)
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                                    <span>Overall Rating:</span>
                                    <strong style={{ color: '#ca8a04' }}>{overallRating} / 5</strong>
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    value={overallRating}
                                    onChange={(e) => setOverallRating(e.target.value)}
                                    style={{ width: '100%', marginTop: '6px' }}
                                />
                            </div>

                            <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                                    <span>Technical Depth:</span>
                                    <strong style={{ color: '#ca8a04' }}>{technicalScore} / 5</strong>
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    value={technicalScore}
                                    onChange={(e) => setTechnicalScore(e.target.value)}
                                    style={{ width: '100%', marginTop: '6px' }}
                                />
                            </div>

                            <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                                    <span>Communication & Clarity:</span>
                                    <strong style={{ color: '#ca8a04' }}>{communicationScore} / 5</strong>
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    value={communicationScore}
                                    onChange={(e) => setCommunicationScore(e.target.value)}
                                    style={{ width: '100%', marginTop: '6px' }}
                                />
                            </div>

                            <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                                    <span>Problem Solving & Logic:</span>
                                    <strong style={{ color: '#ca8a04' }}>{problemSolvingScore} / 5</strong>
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    value={problemSolvingScore}
                                    onChange={(e) => setProblemSolvingScore(e.target.value)}
                                    style={{ width: '100%', marginTop: '6px' }}
                                />
                            </div>

                            <div style={{ backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                                    <span>Resume & Portfolio Impact:</span>
                                    <strong style={{ color: '#ca8a04' }}>{resumeImpactScore} / 5</strong>
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    value={resumeImpactScore}
                                    onChange={(e) => setResumeImpactScore(e.target.value)}
                                    style={{ width: '100%', marginTop: '6px' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Key Strengths */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                            Key Strengths (Comma separated)
                        </label>
                        <input
                            type="text"
                            value={keyStrengths}
                            onChange={(e) => setKeyStrengths(e.target.value)}
                            placeholder="e.g., Clear explanation, Good system architecture, Strong SQL knowledge"
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                        />
                    </div>

                    {/* Areas for Improvement */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                            Areas for Improvement (Comma separated)
                        </label>
                        <input
                            type="text"
                            value={areasForImprovement}
                            onChange={(e) => setAreasForImprovement(e.target.value)}
                            placeholder="e.g., Database sharding concepts, Edge cases handling"
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                        />
                    </div>

                    {/* Detailed Coaching Notes */}
                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                            Detailed Coaching Notes & Advice
                        </label>
                        <textarea
                            value={detailedFeedback}
                            onChange={(e) => setDetailedFeedback(e.target.value)}
                            placeholder="Provide constructive feedback, recommended resources, books, or interview tips..."
                            rows={4}
                            style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', boxSizing: 'border-box', fontFamily: 'inherit' }}
                        />
                    </div>

                    {/* Buttons */}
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
                                background: 'linear-gradient(135deg, #16a34a, #15803d)',
                                color: '#ffffff',
                                fontWeight: 700,
                                cursor: submitting ? 'not-allowed' : 'pointer',
                                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.3)'
                            }}
                        >
                            {submitting ? 'Submitting Scorecard...' : '🏆 Complete Session & Send Scorecard'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SubmitScorecardModal;
