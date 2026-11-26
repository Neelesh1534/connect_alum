'use client';

/* eslint-disable no-unused-vars */
import React, { useContext } from "react";
import "./Hero.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "../NavigationAdapter";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUsers,
    faBriefcase,
    faChartLine,
    faGraduationCap,
    faUserGraduate,
    faLayerGroup,
    faWandMagicSparkles,
    faArrowRight,
    faShield,
    faCheckCircle,
    faQuoteLeft
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

const Hero = () => {
    const { token, setShowLogin } = useContext(StoreContext);
    const navigate = useNavigate();

    const handleExplore = () => {
        if (token) {
            navigate("/alumni-discovery");
        } else {
            setShowLogin(true);
        }
    };

    const handleBookSession = () => {
        if (token) {
            navigate("/student/mock-sessions");
        } else {
            setShowLogin(true);
        }
    };

    return (
        <section className="hero-container">
            {/* Ambient Background Glow Orbs */}
            <div className="ambient-orb orb-primary"></div>
            <div className="ambient-orb orb-secondary"></div>
            <div className="ambient-orb orb-accent"></div>

            <div className="hero-content-grid">
                {/* Left Content Column */}
                <motion.div
                    className="hero-text-wrapper"
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Top Text */}
                    <div className="hero-top-text">
                        CONNECT &bull; LEARN &bull; GROW
                    </div>

                    {/* Headline */}
                    <h1 className="hero-headline stylish-headline">
                        One campus.<br />
                        Two generations.<br />
                        <span className="gradient-text-blue">One network.</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="hero-subtitle">
                        Every alumnus was once a student. Every student can be an alumnus who gives back.
                    </p>

                    {/* Animated Quote Box */}
                    <div className="hero-quote-box">
                        <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon" />
                        <p className="quote-text">
                            "Every expert was once a beginner who found the right person to ask."
                        </p>
                    </div>

                    {/* CTA Action Buttons */}
                    <div className="hero-action-buttons">
                        <button className="primary-action-btn" onClick={handleExplore}>
                            <span>Explore Network</span>
                            <FontAwesomeIcon icon={faArrowRight} className="btn-icon-right" />
                        </button>
                        <button className="secondary-action-btn" onClick={handleBookSession}>
                            <FontAwesomeIcon icon={faUserGraduate} />
                            <span>Book Mentorship</span>
                        </button>
                    </div>

                    {/* Trust Badges Bar */}
                    <div className="hero-trust-bar">
                        <div className="trust-item">
                            <FontAwesomeIcon icon={faCheckCircle} className="trust-icon" />
                            <span>Verified Alumni Profiles</span>
                        </div>
                        <div className="trust-item">
                            <FontAwesomeIcon icon={faCheckCircle} className="trust-icon" />
                            <span>Zero Cost For Students</span>
                        </div>
                    </div>

                    {/* Live Stats Row */}
                    <div className="hero-live-stats">
                        <div className="stat-card glass">
                            <div className="stat-icon-bg icon-blue">
                                <FontAwesomeIcon icon={faUsers} />
                            </div>
                            <div>
                                <span className="stat-number">5,000+</span>
                                <span className="stat-label">Active Alumni</span>
                            </div>
                        </div>
                        <div className="stat-card glass">
                            <div className="stat-icon-bg icon-purple">
                                <FontAwesomeIcon icon={faGraduationCap} />
                            </div>
                            <div>
                                <span className="stat-number">1,200+</span>
                                <span className="stat-label">Sessions Done</span>
                            </div>
                        </div>
                        <div className="stat-card glass">
                            <div className="stat-icon-bg icon-emerald">
                                <FontAwesomeIcon icon={faBriefcase} />
                            </div>
                            <div>
                                <span className="stat-number">350+</span>
                                <span className="stat-label">Job Placements</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Visual Interactive Card Column */}
                <motion.div
                    className="hero-visual-wrapper"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                >
                    <div className="hero-image-frame">
                        <Image
                            src="/home5.png"
                            alt="Platform Preview"
                            width={850}
                            height={650}
                            priority
                            className="hero-main-preview"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
