import React, { useState, useContext, useEffect } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const RequestReferralModal = ({ isOpen, onClose, targetAlumni, alumniList = [], onSuccess }) => {
    const { url, token } = useContext(StoreContext);
    const [selectedAlumniId, setSelectedAlumniId] = useState(targetAlumni?._id || '');
    const [company, setCompany] = useState('');
    const [jobTitle, setJobTitle] = useState('');
    const [jobUrl, setJobUrl] = useState('');
    const [jobIdOrCode, setJobIdOrCode] = useState('');
    const [pitch, setPitch] = useState('');
    const [resumeFile, setResumeFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (targetAlumni) {
            setSelectedAlumniId(targetAlumni._id);
            setCompany(targetAlumni.company || '');
        } else if (alumniList.length > 0) {
            setSelectedAlumniId(prev => prev || alumniList[0]._id);
            setCompany(prev => prev || (alumniList[0].company || ''));
        }
    }, [targetAlumni, alumniList]);

    if (!isOpen) return null;

    const activeAlumni = targetAlumni || alumniList.find(a => a._id === selectedAlumniId);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!activeAlumni) {
            toast.error("Please select a target alumni.");
            return;
        }
        if (!company || !jobTitle || !pitch) {
            toast.error("Please fill in company, job title, and pitch note.");
            return;
        }

        try {
            setSubmitting(true);
            const formData = new FormData();
            formData.append('alumniId', activeAlumni._id);
            formData.append('company', company);
            formData.append('jobTitle', jobTitle);
            formData.append('jobUrl', jobUrl);
            formData.append('jobIdOrCode', jobIdOrCode);
            formData.append('pitch', pitch);

            if (resumeFile) {
                formData.append('resume', resumeFile);
            }

            const response = await axios.post(`${url}/api/referrals/request`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                toast.success("Job referral request submitted successfully!");
                if (onSuccess) onSuccess();
                onClose();
            } else {
                toast.error(response.data.message || "Failed to submit referral request.");
            }
        } catch (error) {
            console.error("Referral request error:", error);
            toast.error(error.response?.data?.message || "Error submitting referral request.");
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
                maxWidth: '560px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden',
                animation: 'modalSlideIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
                {/* Header */}
                <div style={{
                    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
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
                            fontSize: '18px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        ✕
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        {activeAlumni?.photo ? (
                            <img
                                src={activeAlumni.photo.startsWith('http') ? activeAlumni.photo : `${url}${activeAlumni.photo}`}
                                alt={activeAlumni.name}
                                style={{ width: '52px', height: '52px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #3b82f6' }}
                            />
                        ) : (
                            <div style={{
                                width: '52px',
                                height: '52px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                                color: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '20px',
                                fontWeight: 800,
                                flexShrink: 0
                            }}>
                                {activeAlumni?.name ? activeAlumni.name[0].toUpperCase() : 'A'}
                            </div>
                        )}
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>
                                Request Referral {activeAlumni ? `from ${activeAlumni.name}` : ''}
                            </h3>
                            <p style={{ fontSize: '13px', color: '#94a3b8', margin: '4px 0 0 0' }}>
                                {activeAlumni ? `${activeAlumni.company || 'Alumni'} · ${activeAlumni.currentRole || 'Industry Professional'}` : 'Select target alumni below'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    {/* Alumni Selector if targetAlumni not pre-selected */}
                    {alumniList.length > 0 && !targetAlumni && (
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#334155', textTransform: 'uppercase', marginBottom: '6px' }}>
                                Target Alumni Mentor *
                            </label>
                            <select
                                value={selectedAlumniId}
                                onChange={(e) => {
                                    const id = e.target.value;
                                    setSelectedAlumniId(id);
                                    const alm = alumniList.find(a => a._id === id);
                                    if (alm) setCompany(alm.company || '');
                                }}
                                style={{
                                    width: '100%', padding: '10px 14px', borderRadius: '10px',
                                    border: '1px solid #cbd5e1', fontSize: '14px', fontWeight: 600,
                                    backgroundColor: '#f8fafc', color: '#1e293b'
                                }}
                            >
                                {alumniList.map(alumni => (
                                    <option key={alumni._id} value={alumni._id}>
                                        {alumni.name} ({alumni.company || 'Alumni'}) — {alumni.currentRole || 'Mentor'}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '6px', uppercase: 'true' }}>
                                Company Name *
                            </label>
                            <input
                                type="text"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                                placeholder="e.g. Google, Microsoft"
                                required
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    borderRadius: '8px',
                                    border: '1px solid #cbd5e1',
                                    fontSize: '14px',
                                    outline: 'none',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                                Job Title / Role *
                            </label>
                            <input
                                type="text"
                                value={jobTitle}
                                onChange={(e) => setJobTitle(e.target.value)}
                                placeholder="e.g. Software Engineer"
                                required
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    borderRadius: '8px',
                                    border: '1px solid #cbd5e1',
                                    fontSize: '14px',
                                    outline: 'none',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                                Job Listing URL (Optional)
                            </label>
                            <input
                                type="url"
                                value={jobUrl}
                                onChange={(e) => setJobUrl(e.target.value)}
                                placeholder="https://careers.company.com/job/123"
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    borderRadius: '8px',
                                    border: '1px solid #cbd5e1',
                                    fontSize: '14px',
                                    outline: 'none',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                                Job Req ID / Code (Optional)
                            </label>
                            <input
                                type="text"
                                value={jobIdOrCode}
                                onChange={(e) => setJobIdOrCode(e.target.value)}
                                placeholder="e.g. REQ-9842"
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    borderRadius: '8px',
                                    border: '1px solid #cbd5e1',
                                    fontSize: '14px',
                                    outline: 'none',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                            Personalized Pitch / Why You're a Great Fit *
                        </label>
                        <textarea
                            value={pitch}
                            onChange={(e) => setPitch(e.target.value)}
                            placeholder="Briefly state your key achievements, relevant skills, and why you are excited for this role..."
                            rows={4}
                            required
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                fontSize: '14px',
                                outline: 'none',
                                boxSizing: 'border-box',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '6px' }}>
                            Attach Resume (PDF / DOC)
                        </label>
                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => setResumeFile(e.target.files[0])}
                            style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '8px',
                                border: '1px border-dashed #cbd5e1',
                                fontSize: '13px'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                        <button
                            type="button"
                            onClick={onClose}
                            style={{
                                padding: '10px 18px',
                                borderRadius: '8px',
                                border: '1px solid #cbd5e1',
                                backgroundColor: '#f8fafc',
                                color: '#475569',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            style={{
                                padding: '10px 20px',
                                borderRadius: '8px',
                                border: 'none',
                                background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                                color: '#ffffff',
                                fontWeight: 600,
                                cursor: submitting ? 'not-allowed' : 'pointer',
                                opacity: submitting ? 0.7 : 1,
                                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
                            }}
                        >
                            {submitting ? 'Submitting Request...' : '🚀 Submit Referral Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RequestReferralModal;
