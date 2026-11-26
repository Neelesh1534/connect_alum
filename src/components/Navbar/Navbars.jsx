'use client';

import React, { useState, useEffect, useContext, useRef } from 'react';
import { Link, useNavigate, useLocation } from '../NavigationAdapter';
import { StoreContext } from '../../context/StoreContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser, faSignOutAlt, faGraduationCap,
  faComments, faLayerGroup, faBell, faTimes, faChevronRight,
  faBolt, faHandshake, faBriefcase, faCalendar, faChartBar,
  faCog, faHome, faInfoCircle, faStar, faEnvelope, faUserGraduate
} from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import toast from 'react-hot-toast';
import './Navbar.css';
import MentorshipMegaMenu from './MentorshipMegaMenu';

/* ─── Nav config per role ───────────────────────────────── */
const ALUMNI_NAV = [
  { label: 'Dashboard', path: '/alumni/dashboard', icon: faBolt },
  { label: 'Requests', path: '/alumni/requests', icon: faHandshake },
  { label: 'Opportunities', path: '/alumni/opportunities', icon: faBriefcase },
  { label: 'Messages', path: '/alumni/messages', icon: faComments },
  { label: 'Events', path: '/alumni/events', icon: faCalendar },
  { label: 'Analytics', path: '/alumni/analytics', icon: faChartBar },
];

const STUDENT_NAV = [
  { label: 'Dashboard', path: '/student/dashboard', icon: faBolt },
  { label: 'Mentors', path: '/student/mentors', icon: faUserGraduate },
  { label: 'Opportunities', path: '/student/opportunities', icon: faBriefcase },
  { label: 'Internships', path: '/student/internships', icon: faGraduationCap },
  { label: 'Messages', path: '/student/messages', icon: faComments },
  { label: 'Events', path: '/student/events', icon: faCalendar },
];

const PUBLIC_NAV = [
  { label: 'About', path: '#about', icon: faInfoCircle },
  { label: 'Mentorship', path: '#mentors', icon: faHandshake },
  { label: 'Opportunities', path: '#opportunities', icon: faBriefcase },
  { label: 'Events', path: '#events', icon: faCalendar },
  { label: 'Testimonials', path: '#testimonials', icon: faStar },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { token, setToken, url, role: contextRole } = useContext(StoreContext);
  const [role, setRole] = useState(null);
  // `mounted` stays false during SSR and the first client render so both
  // agree on the same HTML. It flips to true after hydration is complete.
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropRef = useRef(null);

  const [notifications, setNotifications] = useState([]);
  const [notifDropOpen, setNotifDropOpen] = useState(false);
  const notifRef = useRef(null);
  const [incomingCall, setIncomingCall] = useState(null);

  // Only read from localStorage after mount — never during SSR or first render.
  // This prevents the server/client HTML mismatch that causes hydration errors.
  const effectiveRole = mounted ? (role || contextRole || localStorage.getItem('role') || 'student') : null;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mark as mounted so role-dependent rendering activates only on the client.
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    setRole(localStorage.getItem('role'));
  }, [token]);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifDropOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!token) return;
    let lastUnreadIds = new Set();
    let isFirstFetch = true;

    const fetchNotifs = async () => {
      try {
        const res = await axios.get(`${url}/api/notifications`, { headers: { Authorization: `Bearer ${token}` } });
        if (res.data.success) {
          const fetched = res.data.notifications;
          setNotifications(fetched);
          const unreadIds = new Set(fetched.filter(n => !n.isRead).map(n => n._id));
          if (!isFirstFetch) {
            for (let id of unreadIds) {
              if (!lastUnreadIds.has(id)) {
                const newNotif = fetched.find(n => n._id === id);
                if (newNotif.type === 'call') {
                  setIncomingCall(newNotif);
                } else {
                  toast(newNotif.message, { icon: '🔔', style: { borderRadius: '10px', background: '#333', color: '#fff' } });
                }
              }
            }
          }
          isFirstFetch = false;
          lastUnreadIds = unreadIds;
        }
      } catch (err) {
        console.warn('Failed to fetch notifications:', err);
      }
    };

    fetchNotifs();
    const intervalId = setInterval(fetchNotifs, 10000);
    return () => clearInterval(intervalId);
  }, [token, url]);

  useEffect(() => { setMobileOpen(false); setDropOpen(false); }, [location?.pathname]);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setToken('');
    setRole(null);
    navigate('/');
  };

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const scrollToHash = (event, path) => {
    event.preventDefault();
    const targetId = path.substring(1);
    const scroll = () => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (location.pathname === '/') {
      scroll();
    } else {
      navigate('/' + path);
      window.setTimeout(scroll, 100);
    }
    setMobileOpen(false);
  };

  // Before mount: always render PUBLIC_NAV so SSR and first client render agree.
  // After mount: pick the correct nav for the authenticated role.
  const navLinks = (!mounted || !token)
    ? PUBLIC_NAV
    : effectiveRole === 'alumni'
      ? ALUMNI_NAV
      : effectiveRole === 'student'
        ? STUDENT_NAV
        : PUBLIC_NAV;

  return (
    <>
      {incomingCall && (
        <div className="incoming-call-overlay">
          <div className="incoming-call-modal">
            <div className="incoming-call-avatar">
              <FontAwesomeIcon icon={faUser} />
            </div>
            <h3>Incoming Video Call</h3>
            <p>{incomingCall.message.replace('📞 ', '')}</p>
            <div className="incoming-call-actions">
              <button className="ic-btn-decline" onClick={() => setIncomingCall(null)}>
                <FontAwesomeIcon icon={faTimes} /> Decline
              </button>
              <button className="ic-btn-accept" onClick={() => {
                setIncomingCall(null);
                navigate(incomingCall.link || (effectiveRole === 'alumni' ? '/alumni/appointments' : '/student/appointments'));
              }}>
                <FontAwesomeIcon icon={faBolt} /> Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── UNIFIED STICKY NAVBAR ── */}
      <header className={`navbar-header ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="navbar-container">

          {/* Logo */}
          <Link to={token ? (effectiveRole === 'student' ? '/student/dashboard' : '/alumni/dashboard') : '/'} className="navbar-logo">
            <div className="logo-badge">
              <FontAwesomeIcon icon={faGraduationCap} />
            </div>
            <span className="logo-brand">
              Connect<span className="logo-accent">Alum</span>
            </span>
          </Link>

          {/* Nav Links Center */}
          <nav className="navbar-center">
            <ul className="nav-menu">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <li key={link.path}>
                    {link.path.startsWith('#') ? (
                      <a
                        href={link.path}
                        onClick={(e) => scrollToHash(e, link.path)}
                        className={`nav-link-item ${active ? 'nav-active' : ''} ${link.label === 'Mentorship' ? 'nav-item-has-menu' : ''}`}
                      >
                        <FontAwesomeIcon icon={link.icon} className="nav-icon" />
                        <span>{link.label}</span>
                        {link.label === 'Mentorship' && <MentorshipMegaMenu />}
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className={`nav-link-item ${active ? 'nav-active' : ''}`}
                      >
                        <FontAwesomeIcon icon={link.icon} className="nav-icon" />
                        <span>{link.label}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Action Controls */}
          <div className="navbar-right">
            {token && (
              <Link
                to={effectiveRole === 'alumni' ? '/alumni/messages' : '/student/messages'}
                className="icon-action-btn"
                title="Messages"
              >
                <FontAwesomeIcon icon={faComments} />
                <span className="badge-dot dot-blue" />
              </Link>
            )}

            {token && (
              <div ref={notifRef} style={{ position: 'relative' }}>
                <button
                  className="icon-action-btn"
                  title="Notifications"
                  onClick={() => setNotifDropOpen(p => !p)}
                >
                  <FontAwesomeIcon icon={faBell} />
                  {notifications.filter(n => !n.isRead).length > 0 && (
                    <span className="badge-dot dot-amber" />
                  )}
                </button>

                {/* Notification Dropdown */}
                <div className={`nav-dropdown ${notifDropOpen ? 'dropdown-visible' : ''}`} style={{ right: 0, width: '320px' }}>
                  <div className="dropdown-header">
                    <h3>Notifications</h3>
                  </div>
                  <div className="dropdown-body" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                    {notifications.length === 0 ? (
                      <div className="no-notif-msg">No new notifications.</div>
                    ) : (
                      notifications.slice(0, 4).map(notif => (
                        <div key={notif._id} className={`notif-item ${notif.isRead ? 'notif-read' : 'notif-unread'}`}
                          onClick={async () => {
                            setNotifDropOpen(false);
                            if (!notif.isRead) {
                              try {
                                await axios.post(`${url}/api/notifications/read`, { notificationId: notif._id }, { headers: { Authorization: `Bearer ${token}` } });
                                setNotifications(prev => prev.map(n => n._id === notif._id ? { ...n, isRead: true } : n));
                              } catch (e) {
                                console.warn('Notification read error:', e);
                              }
                            }
                            if (notif.link) navigate(notif.link);
                          }}>
                          <div className="notif-dot" />
                          <div className="notif-text-wrap">
                            <p className="notif-msg">{notif.message}</p>
                            <span className="notif-time">{new Date(notif.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="dropdown-footer">
                    <Link to={effectiveRole === 'alumni' ? '/alumni/notifications' : '/student/notifications'} className="footer-link" onClick={() => setNotifDropOpen(false)}>
                      View All Notifications
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {!token ? (
              <button className="auth-action-btn" onClick={() => navigate('/login')}>
                <FontAwesomeIcon icon={faUser} />
                <span>Sign In</span>
              </button>
            ) : (
              <div ref={dropRef} style={{ position: 'relative' }}>
                <button
                  className={`avatar-circle-btn ${dropOpen ? 'avatar-active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDropOpen(p => !p);
                  }}
                >
                  {(effectiveRole || 'U')[0].toUpperCase()}
                </button>

                <div className={`nav-dropdown ${dropOpen ? 'dropdown-visible' : ''}`}>
                  <div className="dropdown-profile-header">
                    <div className="profile-avatar">
                      {(effectiveRole || 'U')[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="signed-as">Signed in as</p>
                      <p className="signed-role">{effectiveRole}</p>
                    </div>
                  </div>
                  <div className="dropdown-items-wrap">
                    <button className="dropdown-menu-item" onClick={() => { navigate(effectiveRole === 'alumni' ? '/alumni/profile' : '/profile'); setDropOpen(false); }}>
                      <FontAwesomeIcon icon={faUser} className="item-icon" />
                      <span>My Profile</span>
                      <FontAwesomeIcon icon={faChevronRight} className="item-arrow" />
                    </button>
                    <button className="dropdown-menu-item" onClick={() => { navigate(effectiveRole === 'student' ? '/student/dashboard' : '/alumni/dashboard'); setDropOpen(false); }}>
                      <FontAwesomeIcon icon={faLayerGroup} className="item-icon" />
                      <span>Dashboard</span>
                      <FontAwesomeIcon icon={faChevronRight} className="item-arrow" />
                    </button>
                    <button className="dropdown-menu-item" onClick={() => { navigate(effectiveRole === 'alumni' ? '/alumni/settings' : '/profile'); setDropOpen(false); }}>
                      <FontAwesomeIcon icon={faCog} className="item-icon" />
                      <span>Settings</span>
                      <FontAwesomeIcon icon={faChevronRight} className="item-arrow" />
                    </button>
                    <div className="item-divider" />
                    <button className="dropdown-menu-item item-danger" onClick={logout}>
                      <FontAwesomeIcon icon={faSignOutAlt} className="item-icon" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button className="hamburger-toggle" onClick={() => setMobileOpen(p => !p)}>
              {mobileOpen ? <FontAwesomeIcon icon={faTimes} /> : '☰'}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`mobile-nav-drawer ${mobileOpen ? 'drawer-open' : ''}`}>
          {navLinks.map(link => (
            link.path.startsWith('#') ? (
              <a key={link.path} href={link.path} onClick={(e) => scrollToHash(e, link.path)} className={`mobile-link-item ${isActive(link.path) ? 'mobile-active' : ''}`}>
                <FontAwesomeIcon icon={link.icon} className="mobile-icon" />
                <span>{link.label}</span>
              </a>
            ) : (
              <Link key={link.path} to={link.path} className={`mobile-link-item ${isActive(link.path) ? 'mobile-active' : ''}`}>
                <FontAwesomeIcon icon={link.icon} className="mobile-icon" />
                <span>{link.label}</span>
              </Link>
            )
          ))}
          {token && (
            <button className="mobile-logout-btn" onClick={logout}>
              <FontAwesomeIcon icon={faSignOutAlt} />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
