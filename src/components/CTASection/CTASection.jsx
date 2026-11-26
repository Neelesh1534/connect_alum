'use client';

import React, { useContext } from "react";
import "./CTASection.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faUserCheck, faGraduationCap, faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "../NavigationAdapter";
import { motion } from "framer-motion";

const CTASection = () => {
  const { token, setShowLogin } = useContext(StoreContext);
  const navigate = useNavigate();

  const handleJoinStudent = () => {
    if (token) {
      navigate("/student/dashboard");
    } else {
      setShowLogin(true);
    }
  };

  const handleJoinAlumni = () => {
    if (token) {
      navigate("/alumni/dashboard");
    } else {
      setShowLogin(true);
    }
  };

  return (
    <section id="contact" className="cta-section">
      <div className="cta-container">

        <motion.div
          className="cta-premium-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Animated Background Mesh */}
          <div className="cta-bg-mesh">
            <div className="mesh-blob blob-1"></div>
            <div className="mesh-blob blob-2"></div>
            <div className="mesh-blob blob-3"></div>
          </div>

          {/* Glass Overlay */}
          <div className="cta-glass-overlay"></div>

          <div className="cta-content-wrapper">

            {/* Header Badge */}
            <motion.div
              className="cta-premium-badge"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="badge-icon-wrapper">
                <FontAwesomeIcon icon={faShieldHalved} className="badge-icon" />
              </div>
              <span>Join 5,000+ Verified Members</span>
            </motion.div>

            <motion.h2
              className="cta-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Ready To Elevate Your <br />
              <span className="gradient-text-hero">Professional Journey?</span>
            </motion.h2>

            <motion.p
              className="cta-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Whether you're a student seeking guidance or an alumnus ready to pay it forward, your powerful network starts exactly here.
            </motion.p>

            {/* Segmented Action Buttons */}
            <motion.div
              className="cta-actions"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <button className="cta-btn btn-primary" onClick={handleJoinStudent}>
                <div className="btn-content">
                  <FontAwesomeIcon icon={faGraduationCap} className="btn-icon" />
                  <span>Join as Student</span>
                  <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
                </div>
                <div className="btn-glow"></div>
              </button>

              <button className="cta-btn btn-secondary" onClick={handleJoinAlumni}>
                <div className="btn-content">
                  <FontAwesomeIcon icon={faUserCheck} className="btn-icon" />
                  <span>Join as Alumni</span>
                  <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
                </div>
              </button>
            </motion.div>

            <motion.p
              className="cta-disclaimer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <span className="lock-icon">🔒</span> 100% Free & Verified for participating university students and alumni.
            </motion.p>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CTASection;
