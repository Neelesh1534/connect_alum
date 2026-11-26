import React from 'react';

const verdictConfig = {
    ready_for_onsite: { label: '🚀 Ready for Onsite Interviews!', color: '#16a34a', bg: '#dcfce7' },
    good_progress_needs_practice: { label: '⚡ Good Progress - Needs Targeted Practice', color: '#d97706', bg: '#fef3c7' },
    needs_significant_prep: { label: '📚 Needs Structured Preparation', color: '#dc2626', bg: '#fee2e2' },
    n_a: { label: 'Completed Session', color: '#475569', bg: '#f1f5f9' }
};

const renderStars = (rating = 5) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
};

const ScorecardModal = ({ isOpen, onClose, session }) => {
    if (!isOpen || !session || !session.scorecard) return null;

    const { scorecard, alumniId, title } = session;
    const verdict = verdictConfig[scorecard.verdict] || verdictConfig.n_a;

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
                maxWidth: '600px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Header */}
                <div style={{
                    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
                    padding: '24px',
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <span style={{ fontSize: '32px' }}>🏆</span>
                        <div>
                            <h3 style={{ fontSize: '20px', fontWeight: 800, margin: 0 }}>Session Feedback Scorecard</h3>
                            <p style={{ fontSize: '13px', color: '#c7d2fe', margin: '2px 0 0 0' }}>
                                Evaluated by mentor <strong style={{ color: '#ffffff' }}>{alumniId?.name || 'Alumni'}</strong> • {title}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Scorecard Content */}
                <div style={{ padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* Verdict Banner */}
                    <div style={{
                        backgroundColor: verdict.bg,
                        border: `1px solid ${verdict.color}`,
                        borderRadius: '12px',
                        padding: '16px',
                        textAlign: 'center'
                    }}>
                        <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: verdict.color, display: 'block', marginBottom: '4px' }}>
                            Alumni Evaluation Verdict
                        </span>
                        <h2 style={{ fontSize: '20px', fontWeight: 800, color: verdict.color, margin: 0 }}>
                            {verdict.label}
                        </h2>
                    </div>

                    {/* Star Ratings Grid */}
                    <div>
                        <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '12px' }}>
                            Competency Breakdown
                        </h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div style={{ backgroundColor: '#f8fafc', padding: '12px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>Overall Performance</span>
                                <div style={{ fontSize: '18px', color: '#eab308', marginTop: '4px', fontWeight: 700 }}>
                                    {renderStars(scorecard.overallRating)} <span style={{ fontSize: '14px', color: '#1e293b' }}>({scorecard.overallRating}/5)</span>
                                </div>
                            </div>
                            <div style={{ backgroundColor: '#f8fafc', padding: '12px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>Technical Depth</span>
                                <div style={{ fontSize: '18px', color: '#eab308', marginTop: '4px', fontWeight: 700 }}>
                                    {renderStars(scorecard.technicalScore)} <span style={{ fontSize: '14px', color: '#1e293b' }}>({scorecard.technicalScore}/5)</span>
                                </div>
                            </div>
                            <div style={{ backgroundColor: '#f8fafc', padding: '12px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>Communication & Clarity</span>
                                <div style={{ fontSize: '18px', color: '#eab308', marginTop: '4px', fontWeight: 700 }}>
                                    {renderStars(scorecard.communicationScore)} <span style={{ fontSize: '14px', color: '#1e293b' }}>({scorecard.communicationScore}/5)</span>
                                </div>
                            </div>
                            <div style={{ backgroundColor: '#f8fafc', padding: '12px 14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                                <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>Problem Solving & Logic</span>
                                <div style={{ fontSize: '18px', color: '#eab308', marginTop: '4px', fontWeight: 700 }}>
                                    {renderStars(scorecard.problemSolvingScore)} <span style={{ fontSize: '14px', color: '#1e293b' }}>({scorecard.problemSolvingScore}/5)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Key Strengths */}
                    {scorecard.keyStrengths && scorecard.keyStrengths.length > 0 && (
                        <div>
                            <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#15803d', textTransform: 'uppercase', marginBottom: '8px' }}>
                                🌟 Key Strengths
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {scorecard.keyStrengths.map((str, i) => (
                                    <span key={i} style={{ backgroundColor: '#dcfce7', color: '#14532d', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600 }}>
                                        ✓ {str}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Areas for Improvement */}
                    {scorecard.areasForImprovement && scorecard.areasForImprovement.length > 0 && (
                        <div>
                            <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#b91c1c', textTransform: 'uppercase', marginBottom: '8px' }}>
                                🎯 Areas to Focus & Improve
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {scorecard.areasForImprovement.map((area, i) => (
                                    <span key={i} style={{ backgroundColor: '#fee2e2', color: '#7f1d1d', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600 }}>
                                        • {area}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Detailed Feedback Note */}
                    {scorecard.detailedFeedback && (
                        <div>
                            <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '8px' }}>
                                📝 Mentor Coaching Notes
                            </h4>
                            <div style={{ backgroundColor: '#f1f5f9', padding: '14px 16px', borderRadius: '10px', fontSize: '14px', color: '#1e293b', lineHeight: '1.6' }}>
                                "{scorecard.detailedFeedback}"
                            </div>
                        </div>
                    )}
                </div>

                <div style={{ padding: '16px 24px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                        onClick={onClose}
                        style={{ padding: '9px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#312e81', color: '#ffffff', fontWeight: 600, cursor: 'pointer' }}
                    >
                        Close Scorecard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ScorecardModal;
