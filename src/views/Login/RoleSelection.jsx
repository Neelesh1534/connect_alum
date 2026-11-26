'use client';

/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate, Link } from '../../components/NavigationAdapter';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuilding, faGraduationCap, faBriefcase, faUsers, faStar,
  faArrowRight, faShieldAlt, faSearch, faHandshake, faLock,
  faWandMagicSparkles
} from '@fortawesome/free-solid-svg-icons';

/* ── Premium Role Card Component ─────────────────────────────────── */
const RoleCard = ({ variant, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const isStudent = variant === 'student';

  const card = isStudent
    ? {
        icon: faGraduationCap,
        title: 'I am a Student',
        desc: 'Find mentors, explore internships & jobs, and build your professional network.',
        cta: 'Continue as Student',
        bullets: [
          { icon: faSearch,    text: 'Discover job & internship opportunities' },
          { icon: faHandshake, text: 'Connect with industry mentors' },
          { icon: faStar,      text: 'Attend alumni-hosted events' },
        ],
        bg:          '#ffffff',
        border:      'rgba(15, 23, 42, 0.08)',
        borderHover: 'rgba(217, 119, 6, 0.4)',
        iconBg:      '#fffbeb',
        iconColor:   '#d97706',
        titleColor:  '#0b132a',
        descColor:   '#64748b',
        bulletBg:    '#f8fafc',
        bulletColor: '#475569',
        bulletIcon:  '#d97706',
        bulletBorder: '1px solid rgba(15, 23, 42, 0.04)',
        btnBg:       '#f8fafc',
        btnBgHover:  '#0b132a',
        btnColor:    '#0b132a',
        btnColorHover: '#ffffff',
        btnBorder:   '1px solid rgba(15, 23, 42, 0.1)',
        shadow:      '0 15px 35px -10px rgba(11, 19, 42, 0.05)',
        shadowHover: '0 25px 50px -12px rgba(217, 119, 6, 0.15)',
      }
    : {
        icon: faBuilding,
        title: 'I am an Alumni',
        desc: 'Give back to the community, mentor students, and connect with fellow alumni.',
        cta: 'Continue as Alumni',
        bullets: [
          { icon: faUsers,     text: 'Mentor students in your domain' },
          { icon: faBriefcase, text: 'Post jobs & internship openings' },
          { icon: faShieldAlt, text: 'Build your alumni network' },
        ],
        bg:          '#060b19', /* Deep Navy */
        border:      'rgba(245, 158, 11, 0.1)',
        borderHover: 'rgba(245, 158, 11, 0.6)',
        iconBg:      'rgba(245, 158, 11, 0.12)',
        iconColor:   '#f59e0b',
        titleColor:  '#ffffff',
        descColor:   '#94a3b8',
        bulletBg:    'rgba(255, 255, 255, 0.03)',
        bulletColor: '#cbd5e1',
        bulletIcon:  '#f59e0b',
        bulletBorder: '1px solid rgba(255, 255, 255, 0.05)',
        btnBg:       'rgba(245, 158, 11, 0.1)',
        btnBgHover:  'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        btnColor:    '#f59e0b',
        btnColorHover: '#ffffff',
        btnBorder:   '1px solid rgba(245, 158, 11, 0.2)',
        shadow:      '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
        shadowHover: '0 25px 50px -12px rgba(245, 158, 11, 0.25)',
      };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: card.bg,
        border: `1px solid ${hovered ? card.borderHover : card.border}`,
        borderRadius: '32px',
        padding: '40px 32px',
        cursor: 'pointer',
        boxShadow: hovered ? card.shadowHover : card.shadow,
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        width: '100%',
        boxSizing: 'border-box',
        zIndex: 10,
      }}
    >
      {/* Icon Badge */}
      <motion.div
        animate={{ 
          scale: hovered ? 1.08 : 1,
          rotate: hovered ? 2 : 0
        }}
        transition={{ type: 'spring', stiffness: 300 }}
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '20px',
          backgroundColor: hovered && !isStudent ? '#f59e0b' : card.iconBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '24px',
          border: isStudent ? '1px solid rgba(217, 119, 6, 0.15)' : '1px solid rgba(245, 158, 11, 0.2)',
          flexShrink: 0,
          transition: 'background-color 0.3s ease',
        }}
      >
        <FontAwesomeIcon
          icon={card.icon}
          style={{
            fontSize: '28px',
            color: hovered && !isStudent ? '#060b19' : card.iconColor,
            transition: 'color 0.3s ease',
          }}
        />
      </motion.div>

      {/* Title */}
      <h2
        style={{
          fontSize: '24px',
          fontWeight: 850,
          color: card.titleColor,
          margin: '0 0 12px',
          letterSpacing: '-0.02em',
        }}
      >
        {card.title}
      </h2>

      {/* Description */}
      <p
        style={{
          fontSize: '14px',
          color: card.descColor,
          lineHeight: 1.6,
          margin: '0 0 28px',
          fontWeight: 500,
        }}
      >
        {card.desc}
      </p>

      {/* Feature Bullets List */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginBottom: '32px',
        }}
      >
        {card.bullets.map((b, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              backgroundColor: card.bulletBg,
              border: card.bulletBorder,
              borderRadius: '16px',
              padding: '12px 16px',
              textAlign: 'left',
              transition: 'transform 0.2s ease',
              transform: hovered ? 'translateX(4px)' : 'translateX(0)',
              transitionDelay: `${i * 0.05}s`
            }}
          >
            <FontAwesomeIcon
              icon={b.icon}
              style={{
                fontSize: '14px',
                color: card.bulletIcon,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: '13.5px', color: card.bulletColor, fontWeight: 600 }}>
              {b.text}
            </span>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          color: hovered ? card.btnColorHover : card.btnColor,
          background: hovered ? card.btnBgHover : card.btnBg,
          border: hovered ? '1px solid transparent' : card.btnBorder,
          fontSize: '15px',
          fontWeight: 800,
          padding: '14px 28px',
          borderRadius: '16px',
          width: '100%',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <span>{card.cta}</span>
        <motion.div animate={{ x: hovered ? 6 : 0 }} transition={{ type: 'spring', stiffness: 300 }}>
          <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: '14px' }} />
        </motion.div>
      </div>
    </motion.div>
  );
};

/* ── Main Role Selection View ────────────────────────────── */
const RoleSelection = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const role = localStorage.getItem('role');
      if (token && role) {
        if (role === 'student') navigate('/student/dashboard');
        else if (role === 'alumni') navigate('/alumni/dashboard');
      }
    }
  }, [navigate]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 280, damping: 22 } },
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#faf7f2', /* Ivory background */
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        position: 'relative',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: "'Inter', system-ui, sans-serif"
      }}
    >
      {/* Subtle Glowing Mesh Background */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at center, rgba(245, 158, 11, 0.08) 0%, transparent 60%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {/* Brand Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '40px', zIndex: 1 }}
      >
        <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #f59e0b, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem', boxShadow: '0 4px 15px rgba(217, 119, 6, 0.3)' }}>
            <FontAwesomeIcon icon={faGraduationCap} />
          </div>
          <span style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0b132a', letterSpacing: '-0.03em' }}>
            Connect<span style={{ color: '#d97706' }}>Alum</span>
          </span>
        </Link>
        <br />
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#fef3c7',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: '9999px',
            padding: '6px 20px',
            fontSize: '13px',
            fontWeight: 750,
            color: '#b45309',
            boxShadow: '0 4px 15px rgba(245, 158, 11, 0.1)',
          }}
        >
          <FontAwesomeIcon icon={faWandMagicSparkles} style={{ fontSize: '12px' }} />
          Premium Alumni Network
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        style={{
          maxWidth: '1320px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 1,
        }}
      >
        {/* Title Header */}
        <motion.div variants={itemVariants} style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 900,
              color: '#0b132a',
              margin: '0 0 16px',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Welcome to{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ConnectAlum
            </span>
          </h1>
          <p
            style={{
              fontSize: '17px',
              color: '#64748b',
              margin: 0,
              lineHeight: 1.6,
              maxWidth: '650px',
              marginInline: 'auto',
              fontWeight: 500,
            }}
          >
            Bridge the gap between your academic journey and professional career.{' '}
            <strong style={{ color: '#0b132a', fontWeight: 800 }}>How would you like to continue?</strong>
          </p>
        </motion.div>

        {/* ── Single Horizontal 4-Column Layout Row ── */}
        <motion.div
          variants={itemVariants}
          className="role-selection-grid"
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '260px minmax(320px, 400px) minmax(320px, 400px) 260px',
            gap: '32px',
            alignItems: 'stretch',
            justifyContent: 'center',
          }}
        >
          {/* 1. Left Student Cutout */}
          <div
            className="cutout-wrapper"
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <img
              src="/student_portrait.jpg"
              alt="Student Portrait"
              style={{
                width: '100%',
                maxHeight: '480px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 20px 40px rgba(11,19,42,0.1))',
              }}
            />
          </div>

          {/* 2. Student Role Card */}
          <div style={{ display: 'flex' }}>
            <RoleCard variant="student" onClick={() => navigate('/login/student')} />
          </div>

          {/* 3. Alumni Role Card */}
          <div style={{ display: 'flex' }}>
            <RoleCard variant="alumni" onClick={() => navigate('/login/alumni')} />
          </div>

          {/* 4. Right Alumni Cutout */}
          <div
            className="cutout-wrapper"
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <img
              src="/alumni_portrait.jpg"
              alt="Alumni Portrait"
              style={{
                width: '100%',
                maxHeight: '480px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 20px 40px rgba(245,158,11,0.15))',
              }}
            />
          </div>
        </motion.div>

        {/* Security Note Footer */}
        <motion.div
          variants={itemVariants}
          style={{
            marginTop: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontSize: '14px',
            color: '#64748b',
            fontWeight: 600,
            padding: '12px 24px',
            backgroundColor: 'rgba(255,255,255,0.6)',
            backdropFilter: 'blur(10px)',
            borderRadius: '100px',
            border: '1px solid rgba(15,23,42,0.05)'
          }}
        >
          <FontAwesomeIcon icon={faLock} style={{ color: '#d97706', fontSize: '14px' }} />
          <span>Enterprise-grade security — your data is always protected.</span>
        </motion.div>
      </motion.div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 1280px) {
          .role-selection-grid {
            grid-template-columns: minmax(320px, 420px) minmax(320px, 420px) !important;
          }
          .cutout-wrapper {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .role-selection-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default RoleSelection;
