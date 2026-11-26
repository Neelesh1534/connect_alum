'use client';

import React from "react";
import "./StatesSection.css";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserGroup,
  faHandshake,
  faBuilding,
  faStar,
  faAward
} from "@fortawesome/free-solid-svg-icons";

const stats = [
  {
    value: "5,000+",
    label: "Verified Network",
    sub: "Alumni & Active Students",
    icon: faUserGroup,
  },
  {
    value: "1,200+",
    label: "1-on-1 Sessions",
    sub: "Mock Interviews & Mentorship",
    icon: faHandshake,
  },
  {
    value: "350+",
    label: "Direct Referrals",
    sub: "Hired at Top Tech Companies",
    icon: faBuilding,
  },
  {
    value: "98.4%",
    label: "Satisfaction Rate",
    sub: "Positive Mentee Reviews",
    icon: faStar,
  },
];

const companyLogos = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple", "Uber", "Stripe", "Netflix"
];

const StatsSection = () => {
  return (
    <section id="opportunities" className="stats-section">
      {/* Background Glow */}
      <div className="stats-glow-bg"></div>

      <div className="stats-container">

        {/* Top Header */}
        <div className="stats-header">
          <motion.div
            className="stats-premium-badge"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FontAwesomeIcon icon={faAward} className="badge-icon-gold" />
            <span>Platform Impact</span>
          </motion.div>
          <motion.h2
            className="stats-main-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Quantifiable Outcomes For Every <br /> <span className="gradient-text-gold">Connection</span>
          </motion.h2>
          <motion.p
            className="stats-main-desc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Empowering students and alumni through transparent, outcome-driven mentorship networks.
          </motion.p>
        </div>

        {/* 4 Stats Metric Cards Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="stat-metric-card"
            >
              <div className="metric-icon-wrapper">
                <FontAwesomeIcon icon={stat.icon} className="metric-icon-svg" />
                <div className="metric-icon-glow"></div>
              </div>
              <h3 className="metric-value">{stat.value}</h3>
              <p className="metric-label">{stat.label}</p>
              <p className="metric-sub">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Alumni Hiring Logos Row */}
        <motion.div
          className="alumni-hiring-banner"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <p className="hiring-banner-title">OUR ALUMNI WORK AT WORLD-CLASS COMPANIES</p>
          <div className="logos-row">
            {companyLogos.map((logo, idx) => (
              <motion.div
                key={idx}
                className="company-logo-chip"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + (idx * 0.05), duration: 0.4 }}
              >
                <span>{logo}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default StatsSection;
