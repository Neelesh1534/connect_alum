'use client';

import React, { useState, useEffect, useRef } from 'react';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faVideo, faPhoneSlash, faExpand, faCompress,
    faCopy, faCheck, faCircle, faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';
import toast from 'react-hot-toast';

/**
 * JitsiVideoModal Component
 *
 * Props:
 * - roomName (string): The unique room identifier or meeting link
 * - title (string): Meeting title / topic
 * - peerName (string): Name of the student / mentor on the other side
 * - currentUser (object): { name, email, photo }
 * - onClose (function): Handler called when user hangs up or closes modal
 */
const JitsiVideoModal = ({
    roomName,
    title = 'Live Video Call',
    peerName = '',
    currentUser = null,
    onClose
}) => {
    const [copied, setCopied] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [duration, setDuration] = useState(0);
    const [isJitsiLoading, setIsJitsiLoading] = useState(true);
    const modalRef = useRef(null);
    const apiRef = useRef(null);

    const jaasAppId = process.env.NEXT_PUBLIC_JAAS_APP_ID || '';

    // Extract clean alphanumeric room name if full URL was passed
    const cleanRoomName = React.useMemo(() => {
        if (!roomName) return 'connectalum-room';
        const str = String(roomName).trim();
        if (str.includes('meet.jit.si/')) {
            return str.split('meet.jit.si/')[1].split('?')[0].split('#')[0];
        }
        if (str.includes('8x8.vc/')) {
            const parts = str.split('8x8.vc/')[1].split('/');
            return parts[parts.length - 1].split('?')[0].split('#')[0];
        }
        return str.replace(/[^a-zA-Z0-9-_]/g, '-');
    }, [roomName]);

    const fullMeetingUrl = jaasAppId 
        ? `https://8x8.vc/${jaasAppId}/${cleanRoomName}`
        : `https://meet.jit.si/${cleanRoomName}`;

    // Timer for live call duration
    useEffect(() => {
        const timer = setInterval(() => {
            setDuration(prev => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Format duration in MM:SS or HH:MM:SS
    const formatDuration = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        if (hrs > 0) {
            return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
        }
        return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    // Copy direct room URL
    const handleCopyLink = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(fullMeetingUrl);
            setCopied(true);
            toast.success('Meeting link copied to clipboard!');
            setTimeout(() => setCopied(false), 2500);
        }
    };

    // Open dedicated standalone popup window (bypasses 5-min embed restriction on public meet.jit.si)
    const handleOpenStandalone = () => {
        const width = 1200;
        const height = 800;
        const left = (window.screen.width - width) / 2;
        const top = (window.screen.height - height) / 2;
        window.open(
            fullMeetingUrl,
            `JitsiCall_${cleanRoomName}`,
            `width=${width},height=${height},top=${top},left=${left},toolbar=no,menubar=no,scrollbars=yes,resizable=yes`
        );
    };

    // Toggle full screen mode
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            modalRef.current?.requestFullscreen?.();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen?.();
            setIsFullscreen(false);
        }
    };

    // Handle hangup via Jitsi API or Close button
    const handleHangup = () => {
        if (apiRef.current) {
            try {
                apiRef.current.executeCommand('hangup');
            } catch (e) {
                console.warn('Jitsi hangup error:', e);
            }
        }
        if (onClose) onClose();
    };

    return (
        <div
            ref={modalRef}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 99999,
                backgroundColor: 'rgba(5, 7, 15, 0.92)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: isFullscreen ? '0' : '16px',
                boxSizing: 'border-box',
                animation: 'fadeIn 0.2s ease-out',
            }}
        >
            <div
                style={{
                    width: isFullscreen ? '100vw' : '94vw',
                    maxWidth: isFullscreen ? '100vw' : '1240px',
                    height: isFullscreen ? '100vh' : '90vh',
                    maxHeight: isFullscreen ? '100vh' : '860px',
                    backgroundColor: '#0f172a',
                    borderRadius: isFullscreen ? '0' : '20px',
                    border: isFullscreen ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 25px 70px rgba(0, 0, 0, 0.7), 0 0 40px rgba(99, 102, 241, 0.15)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                }}
            >
                {/* ── Top Bar ── */}
                <div
                    style={{
                        padding: '12px 20px',
                        background: 'linear-gradient(90deg, #1e1b4b 0%, #0f172a 60%, #1e1b4b 100%)',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '12px',
                    }}
                >
                    {/* Left: Info & Live Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '10px',
                                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#fff',
                                fontSize: '16px',
                                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
                            }}
                        >
                            <FontAwesomeIcon icon={faVideo} />
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#f8fafc' }}>
                                    {title}
                                </h3>
                                <span
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '5px',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        color: '#22c55e',
                                        backgroundColor: 'rgba(34, 197, 94, 0.12)',
                                        border: '1px solid rgba(34, 197, 94, 0.25)',
                                        padding: '2px 8px',
                                        borderRadius: '12px',
                                    }}
                                >
                                    <FontAwesomeIcon icon={faCircle} style={{ fontSize: '7px', animation: 'pulse 1.5s infinite' }} />
                                    LIVE ({formatDuration(duration)})
                                </span>
                            </div>
                            {peerName && (
                                <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#94a3b8' }}>
                                    In call with: <strong style={{ color: '#cbd5e1' }}>{peerName}</strong>
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Right: Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {/* Open in Dedicated Unlimited Window Button */}
                        <button
                            onClick={handleOpenStandalone}
                            title="Open in Dedicated Video Window (No 5-Min Timeout / 100% Unlimited Free)"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '7px 14px',
                                borderRadius: '8px',
                                background: 'linear-gradient(135deg, #059669, #10b981)',
                                border: 'none',
                                color: '#ffffff',
                                fontSize: '12px',
                                fontWeight: 700,
                                cursor: 'pointer',
                                boxShadow: '0 2px 8px rgba(16, 185, 129, 0.35)',
                                transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.1)'}
                            onMouseLeave={e => e.currentTarget.style.filter = 'none'}
                        >
                            <FontAwesomeIcon icon={faExternalLinkAlt} />
                            <span>Pop-out (Unlimited Time)</span>
                        </button>

                        {/* Direct Room Link Button */}
                        <button
                            onClick={handleCopyLink}
                            title="Copy Direct Meeting Link"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '7px 12px',
                                borderRadius: '8px',
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                color: copied ? '#22c55e' : '#cbd5e1',
                                fontSize: '12px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.14)'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'}
                        >
                            <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
                            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                        </button>

                        {/* Fullscreen Toggle */}
                        <button
                            onClick={toggleFullscreen}
                            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '32px',
                                height: '32px',
                                borderRadius: '8px',
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                color: '#cbd5e1',
                                fontSize: '13px',
                                cursor: 'pointer',
                                transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.14)'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'}
                        >
                            <FontAwesomeIcon icon={isFullscreen ? faCompress : faExpand} />
                        </button>

                        {/* End Call / Close Button */}
                        <button
                            onClick={handleHangup}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '7px 16px',
                                borderRadius: '8px',
                                backgroundColor: '#dc2626',
                                color: '#ffffff',
                                border: 'none',
                                fontSize: '13px',
                                fontWeight: 700,
                                cursor: 'pointer',
                                boxShadow: '0 4px 12px rgba(220, 38, 38, 0.35)',
                                transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#b91c1c'}
                            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#dc2626'}
                        >
                            <FontAwesomeIcon icon={faPhoneSlash} />
                            <span>Leave Call</span>
                        </button>
                    </div>
                </div>

                {/* ── Jitsi React SDK Meeting Viewport ── */}
                <div style={{ flex: 1, position: 'relative', backgroundColor: '#020617' }}>
                    {isJitsiLoading && (
                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#0f172a',
                                color: '#f8fafc',
                                zIndex: 10,
                                gap: '14px',
                            }}
                        >
                            <div
                                style={{
                                    width: '42px',
                                    height: '42px',
                                    borderRadius: '50%',
                                    border: '3px solid rgba(99, 102, 241, 0.2)',
                                    borderTopColor: '#6366f1',
                                    animation: 'spin 0.8s linear infinite',
                                }}
                            />
                            <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#cbd5e1' }}>
                                Connecting to secure video room...
                            </p>
                        </div>
                    )}

                    <JitsiMeeting
                        domain={jaasAppId ? "8x8.vc" : "meet.jit.si"}
                        appId={jaasAppId || undefined}
                        roomName={jaasAppId ? `${jaasAppId}/${cleanRoomName}` : cleanRoomName}
                        configOverwrite={{
                            startWithAudioMuted: false,
                            startWithVideoMuted: false,
                            prejoinPageEnabled: false,
                            disableDeepLinking: true,
                            enableClosePage: false,
                            disableInviteFunctions: true,
                            enableWelcomePage: false,
                            toolbarButtons: [
                                'camera',
                                'chat',
                                'desktop',
                                'fullscreen',
                                'microphone',
                                'raisehand',
                                'settings',
                                'tileview',
                                'hangup',
                            ],
                        }}
                        interfaceConfigOverwrite={{
                            SHOW_JITSI_WATERMARK: false,
                            SHOW_WATERMARK_FOR_GUESTS: false,
                            SHOW_BRAND_WATERMARK: false,
                            SHOW_POWERED_BY: false,
                            DISABLE_JOIN_LEAVE_NOTIFICATIONS: false,
                            TOOLBAR_ALWAYS_VISIBLE: false,
                        }}
                        userInfo={{
                            displayName: currentUser?.name || 'ConnectAlum User',
                            email: currentUser?.email || '',
                        }}
                        onApiReady={(externalApi) => {
                            apiRef.current = externalApi;
                            setIsJitsiLoading(false);

                            externalApi.on('videoConferenceJoined', () => {
                                setIsJitsiLoading(false);
                            });

                            externalApi.on('participantJoined', (participant) => {
                                toast.success(`${participant.displayName || 'Participant'} joined the call!`);
                            });

                            externalApi.on('participantLeft', (participant) => {
                                toast(`${participant.displayName || 'Participant'} left the call.`);
                            });
                        }}
                        onReadyToClose={handleHangup}
                        getIFrameRef={(iframeRef) => {
                            if (iframeRef) {
                                iframeRef.style.width = '100%';
                                iframeRef.style.height = '100%';
                                iframeRef.style.border = 'none';
                            }
                        }}
                    />
                </div>
            </div>

            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(0.8); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default JitsiVideoModal;
