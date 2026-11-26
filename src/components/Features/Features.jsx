'use client';

import React, { useState, useEffect, useRef, useCallback } from "react";
import "./Features.css";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faUsersGear,
  faBriefcase,
  faComments,
  faCalendarCheck,
  faArrowTrendUp,
  faArrowRight,
  faWandMagicSparkles
} from "@fortawesome/free-solid-svg-icons";

const categories = ["All Platform Features", "Mentorship", "Careers & Jobs", "Community & Events"];

const featureItems = [
  {
    id: 0,
    category: "Mentorship",
    icon: faSearch,
    title: "Searchable Alumni Directory",
    badge: "Smart Filters",
    description: "Filter verified alumni by target company, tech stack, graduation year, location, and domain expertise with zero friction.",
    theme: "theme-orange",
    accentColor: "#f97316",
    route: "/alumni-discovery"
  },
  {
    id: 1,
    category: "Mentorship",
    icon: faUsersGear,
    title: "AI-Powered Mentorship Match",
    badge: "AI Algorithmic",
    description: "Intelligent pairing recommendation engine matches students directly with alumni aligned with your exact career aspirations.",
    theme: "theme-purple",
    accentColor: "#a855f7",
    route: "/mentorship"
  },
  {
    id: 2,
    category: "Careers & Jobs",
    icon: faBriefcase,
    title: "Exclusive Alumni Job Referrals",
    badge: "Direct Hiring",
    description: "Bypass traditional application black holes. Request direct job and internship referral vouchers from alumni insiders.",
    theme: "theme-green",
    accentColor: "#22c55e",
    route: "/jobs"
  },
  {
    id: 3,
    category: "Community & Events",
    icon: faComments,
    title: "Technical Knowledge Forums",
    badge: "Discussions",
    description: "Participate in structured, high-signal Q&A threads, interview prep guides, and salary negotiation insights shared by seniors.",
    theme: "theme-blue",
    accentColor: "#3b82f6",
    route: "/community"
  },
  {
    id: 4,
    category: "Community & Events",
    icon: faCalendarCheck,
    title: "Interactive Webinars & Workshops",
    badge: "Live Sessions",
    description: "Host or join live technical workshops, resume tear-downs, and alumni fireside chats integrated right into your calendar.",
    theme: "theme-pink",
    accentColor: "#ec4899",
    route: "/events"
  },
  {
    id: 5,
    category: "Careers & Jobs",
    icon: faArrowTrendUp,
    title: "Real-World Mock Interviews",
    badge: "1-on-1 Practice",
    description: "Schedule simulated technical interviews and system design practice sessions with actionable feedback scores.",
    theme: "theme-amber",
    accentColor: "#f59e0b",
    route: "/student/mock-sessions"
  },
];

const CARD_COUNT = featureItems.length; // 6 cards
const ANGLE_STEP = 360 / CARD_COUNT; // 60 deg

const Features = () => {
  const [activeTab, setActiveTab] = useState("All Platform Features");
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [ringRadius, setRingRadius] = useState(410);

  const sectionRef = useRef(null);
  const ringRef = useRef(null);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const targetRotationRef = useRef(0);
  const currentRotationRef = useRef(0);
  const animationFrameRef = useRef(null);
  const isInteractingRef = useRef(false);

  // Dynamic radius calculated responsively based on window width
  const updateRadius = useCallback(() => {
    if (typeof window !== "undefined") {
      const width = window.innerWidth;
      if (width < 380) {
        setRingRadius(195);
      } else if (width < 480) {
        setRingRadius(225);
      } else if (width < 768) {
        setRingRadius(280);
      } else if (width < 1024) {
        setRingRadius(340);
      } else {
        setRingRadius(410);
      }
    }
  }, []);

  useEffect(() => {
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, [updateRadius]);

  // Smooth rotation render loop with requestAnimationFrame
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      if (!isInteractingRef.current && !isDragging) {
        targetRotationRef.current -= 10 * delta; // gentle ambient rotation
      }

      // Smooth lerp towards target rotation
      const diff = targetRotationRef.current - currentRotationRef.current;
      currentRotationRef.current += diff * 0.12;

      setRotationAngle(currentRotationRef.current);

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isDragging]);

  // Scroll handler: spins the ring dynamically on vertical page scroll
  useEffect(() => {
    let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // When Features section is in viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        targetRotationRef.current -= delta * 0.35;
        isInteractingRef.current = true;

        clearTimeout(sectionRef.current.scrollTimeout);
        sectionRef.current.scrollTimeout = setTimeout(() => {
          isInteractingRef.current = false;
        }, 700);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    isInteractingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartAngleRef.current = targetRotationRef.current;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartXRef.current;
    targetRotationRef.current = dragStartAngleRef.current + deltaX * 0.45;
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setTimeout(() => {
      isInteractingRef.current = false;
    }, 1200);
  };

  // Touch handlers optimized for mobile gestures
  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length > 0) {
      setIsDragging(true);
      isInteractingRef.current = true;
      dragStartXRef.current = e.touches[0].clientX;
      dragStartYRef.current = e.touches[0].clientY;
      dragStartAngleRef.current = targetRotationRef.current;
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !e.touches || e.touches.length === 0) return;
    const deltaX = e.touches[0].clientX - dragStartXRef.current;
    const deltaY = e.touches[0].clientY - dragStartYRef.current;

    // Apply horizontal rotation swipe
    targetRotationRef.current = dragStartAngleRef.current + deltaX * 0.55;
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setTimeout(() => {
      isInteractingRef.current = false;
    }, 1200);
  };

  const rotateToCard = (index) => {
    isInteractingRef.current = true;
    const currentNorm = ((-targetRotationRef.current % 360) + 360) % 360;
    const targetNorm = index * ANGLE_STEP;
    let diff = targetNorm - currentNorm;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    targetRotationRef.current -= diff;
    setTimeout(() => {
      isInteractingRef.current = false;
    }, 1500);
  };

  // Tab Filtering & Navigation
  const handleTabChange = (cat) => {
    setActiveTab(cat);
    if (cat !== "All Platform Features") {
      const matchIndex = featureItems.findIndex(item => item.category === cat);
      if (matchIndex !== -1) {
        rotateToCard(matchIndex);
      }
    }
  };

  return (
    <section id="features" ref={sectionRef} className="features-section" aria-labelledby="features-title">
      <div className="features-ambient-glow glow-1"></div>
      <div className="features-ambient-glow glow-2"></div>

      <div className="features-container">
        {/* Section Header */}
        <div className="features-header">
          <motion.div
            className="features-badge"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FontAwesomeIcon icon={faWandMagicSparkles} className="badge-sparkle-icon" />
            <span>Comprehensive Ecosystem</span>
          </motion.div>

          <motion.h2
            id="features-title"
            className="features-main-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Engineered To Accelerate Your <span className="gradient-text-gold">Tech Career</span>
          </motion.h2>

          <motion.p
            className="features-main-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            An end-to-end suite of collaborative tools designed to connect students and alumni into a powerhouse network.
          </motion.p>

          {/* Interactive Category Filter Tabs (Compact pill bar) */}
          <motion.div
            className="features-tabs-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="features-tabs">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  className={`tab-btn ${activeTab === cat ? 'active-tab' : ''}`}
                  onClick={() => handleTabChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ========================================================================= */}
        {/* 3D INFINITE ROTATING CARD RING (SINGLE-AXIS)                              */}
        {/* ========================================================================= */}
        <div
          className="ring-interactive-area"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Spatial 3D Ring Viewport */}
          <div className="ring-stage-viewport">
            {/* Center Floor Glow */}
            <div className="ring-stage-floor">
              <div className="floor-glow"></div>
              <div className="floor-rings"></div>
            </div>

            {/* 3D Rotational Cylinder Container */}
            <div
              id="ring"
              ref={ringRef}
              className={`ring-cylinder ${isDragging ? 'is-dragging' : ''}`}
              style={{
                transform: `rotateY(${rotationAngle}deg)`,
              }}
            >
              {featureItems.map((feature, index) => {
                const cardAngle = index * ANGLE_STEP;
                const relativeAngle = ((rotationAngle + cardAngle) % 360 + 540) % 360 - 180;
                const isFront = Math.abs(relativeAngle) < 38;
                const isBack = Math.abs(relativeAngle) > 88;
                const isMatchingCategory = activeTab === "All Platform Features" || feature.category === activeTab;

                const rad = (relativeAngle * Math.PI) / 180;
                const depthFactor = Math.cos(rad); // 1 at front, 0 at sides, -1 at back

                // Hide cards facing away to prevent backward mirrored text
                const dynamicOpacity = isBack ? 0 : (isMatchingCategory ? 0.35 + depthFactor * 0.65 : 0.1);
                const dynamicScale = depthFactor > 0 ? 0.88 + depthFactor * 0.14 : 0.82;

                return (
                  <div
                    key={feature.id}
                    className={`ring-card-wrapper ${feature.theme} ${isFront ? 'is-front' : ''} ${isBack ? 'is-back' : ''} ${!isMatchingCategory ? 'is-filtered-out' : ''}`}
                    style={{
                      transform: `rotateY(${cardAngle}deg) translateZ(${ringRadius}px) scale(${dynamicScale})`,
                      opacity: dynamicOpacity,
                      pointerEvents: isBack ? 'none' : 'auto',
                    }}
                    onClick={() => rotateToCard(index)}
                  >
                    <div className="feature-card ring-card-inner">
                      {/* Top Bar with Icon & Badge */}
                      <div className="card-top-bar">
                        <div className="icon-wrapper">
                          <div className="feature-icon-box">
                            <FontAwesomeIcon icon={feature.icon} />
                          </div>
                          <div className="dot-pattern"></div>
                        </div>
                        <span className="card-badge">{feature.badge}</span>
                      </div>

                      {/* Card Content */}
                      <h3 className="feature-card-title">{feature.title}</h3>
                      <p className="feature-card-desc">{feature.description}</p>

                      {/* Card Footer CTA */}
                      <div className="card-footer">
                        <span className="learn-more-link">
                          Explore Feature
                        </span>
                        <div className="link-arrow-circle">
                          <FontAwesomeIcon icon={faArrowRight} className="link-arrow" />
                        </div>
                      </div>

                      {/* Front Card Highlight Halo */}
                      {isFront && <div className="card-front-halo"></div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
