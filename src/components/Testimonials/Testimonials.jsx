'use client';

import React from "react";
import "./Testimonials.css";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faQuoteLeft, faUserGraduate, faBriefcase } from "@fortawesome/free-solid-svg-icons";

const stories = [
  {
    student: "Aarav Sharma",
    studentRole: "CS Senior @ DTU",
    mentor: "Rohan Varma",
    mentorRole: "Senior SDE @ Google",
    company: "Google",
    outcome: "Landed SDE-1 Offer",
    quote: "My alumni mentor conducted 3 mock system design interviews and referred me directly. The 1-on-1 guidance was game-changing for my confidence!"
  },
  {
    student: "Priya Patel",
    studentRole: "Final Year ECE",
    mentor: "Ananya Iyer",
    mentorRole: "Product Manager @ Microsoft",
    company: "Microsoft",
    outcome: "Product Internship",
    quote: "ConnectAlum matched me with an alumni PM who reviewed my resume line by line. I secured my dream APM internship within 3 weeks!"
  },
  {
    student: "Vikram Malhotra",
    studentRole: "Information Tech '25",
    mentor: "Karthik Raja",
    mentorRole: "Backend Lead @ Amazon",
    company: "Amazon",
    outcome: "Off-Campus Placement",
    quote: "Getting direct feedback from an Amazon Lead helped me pinpoint my exact weak areas in data structures. Highly recommend to all students!"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">

        {/* Header */}
        <div className="testimonials-header">
          <motion.div
            className="testimonials-badge"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FontAwesomeIcon icon={faStar} className="badge-star-icon" />
            <span>Success Stories</span>
          </motion.div>

          <motion.h2
            className="testimonials-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Real Stories From Our <span className="gradient-text-gold">Community</span>
          </motion.h2>

          <motion.p
            className="testimonials-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            See how direct alumni mentorship turns student ambition into real-world career success.
          </motion.p>
        </div>

        {/* Story Cards Grid */}
        <div className="testimonials-grid">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="testimonial-card"
            >
              <div className="card-quote-icon">
                <FontAwesomeIcon icon={faQuoteLeft} />
              </div>

              {/* Rating Stars */}
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} className="star-icon" />
                ))}
              </div>

              {/* Quote */}
              <p className="testimonial-quote">"{story.quote}"</p>

              {/* Outcome Badge */}
              <div className="outcome-pill">
                <FontAwesomeIcon icon={faBriefcase} className="outcome-icon" />
                <span>{story.outcome} • <strong>{story.company}</strong></span>
              </div>

              {/* Mentee & Mentor Footprint */}
              <div className="people-footer">
                <div className="person-block">
                  <div className="person-avatar">{story.student[0]}</div>
                  <div>
                    <p className="person-name">{story.student}</p>
                    <p className="person-role">{story.studentRole}</p>
                  </div>
                </div>

                <div className="mentor-chip">
                  <FontAwesomeIcon icon={faUserGraduate} className="mentor-icon" />
                  <span>Mentored by <strong>{story.mentor}</strong> ({story.company})</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
