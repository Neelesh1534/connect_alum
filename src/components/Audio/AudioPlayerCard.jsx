import React, { useState, useRef, useEffect } from 'react';

const AudioPlayerCard = ({ audioUrl, mentorName }) => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(30);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateTime = () => setCurrentTime(audio.currentTime);
        const updateDuration = () => {
            if (audio.duration && !isNaN(audio.duration)) {
                setDuration(Math.round(audio.duration));
            }
        };
        const onEnded = () => setIsPlaying(false);

        audio.addEventListener('timeupdate', updateTime);
        audio.addEventListener('loadedmetadata', updateDuration);
        audio.addEventListener('ended', onEnded);

        return () => {
            audio.removeEventListener('timeupdate', updateTime);
            audio.removeEventListener('loadedmetadata', updateDuration);
            audio.removeEventListener('ended', onEnded);
        };
    }, [audioUrl]);

    if (!audioUrl) return null;

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
    };

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = Math.floor(secs % 60);
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, rgba(239, 246, 255, 0.9), rgba(238, 242, 255, 0.9))',
            border: '1px solid #bfdbfe',
            borderRadius: '12px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginTop: '4px',
            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.06)'
        }}>
            <audio ref={audioRef} src={audioUrl} preload="metadata" />

            <button
                onClick={togglePlay}
                style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                    color: '#ffffff',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    cursor: 'pointer',
                    flexShrink: 0,
                    boxShadow: '0 4px 10px rgba(37, 99, 235, 0.3)',
                    transition: 'transform 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
                {isPlaying ? '⏸' : '▶'}
            </button>

            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#1e3a8a', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        🎙️ {mentorName ? `${mentorName}'s Voice Intro` : 'Voice Intro'}
                    </span>
                    <span style={{ fontSize: '10px', fontWeight: 600, color: '#64748b' }}>
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                </div>

                {/* Animated Sound Wave Bars */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '14px' }}>
                    {[40, 75, 100, 60, 90, 45, 80, 55, 95, 65, 35].map((h, i) => (
                        <div
                            key={i}
                            style={{
                                width: '3px',
                                height: isPlaying ? `${h}%` : '30%',
                                backgroundColor: isPlaying ? '#2563eb' : '#93c5fd',
                                borderRadius: '999px',
                                transition: 'height 0.2s ease',
                                animation: isPlaying ? `wavePulse 0.8s ease-in-out infinite alternate ${i * 0.08}s` : 'none'
                            }}
                        />
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes wavePulse {
                    0% { transform: scaleY(0.4); }
                    100% { transform: scaleY(1.1); }
                }
            `}</style>
        </div>
    );
};

export default AudioPlayerCard;
