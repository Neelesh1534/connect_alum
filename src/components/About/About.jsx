'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faBriefcase, faCalendarCheck, faComments, faGraduationCap, faHandshake, faUserGroup } from '@fortawesome/free-solid-svg-icons';
import './About.css';

const capabilities = [
  { icon: faUserGroup, title: 'Discover the right alumni mentors', description: 'Browse alumni profiles using filters for company, role, skills, graduation year, and location.' },
  { icon: faHandshake, title: 'Build meaningful connections', description: 'Send mentorship requests and start one-to-one conversations after an alumni connection is accepted.' },
  { icon: faCalendarCheck, title: 'Learn through practice', description: 'Request appointments and mock interview sessions, then receive structured feedback from alumni.' },
];

const About = () => (
  <section id="about" className="about-section" aria-labelledby="about-title">
    <div className="about-shell">
      <motion.div className="about-intro" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45 }}>
        <span className="about-eyebrow"><FontAwesomeIcon icon={faGraduationCap} /> About the ConnectAlum community</span>
        <h2 id="about-title">A career community built around <span>real alumni connections for every next step.</span></h2>
        <p>ConnectAlum brings students and alumni together in one place to discover mentorship, career opportunities, mock interviews, referrals, community discussions, and events.</p>
      </motion.div>

      <div className="about-content-grid">
        <motion.div className="about-story-card" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: 0.08 }}>
          <span className="story-kicker">From profiles to progress</span>
          <h3>Career support should lead to confident action.</h3>
          <p>Instead of a static alumni directory, ConnectAlum gives students clear, practical ways to ask for guidance, practise for interviews, explore opportunities, and stay connected with their campus community.</p>
          <div className="about-actions" aria-label="Available platform workflows">
            <span><FontAwesomeIcon icon={faBriefcase} /> Opportunities & referrals</span>
            <span><FontAwesomeIcon icon={faComments} /> Discussions, events & AMAs</span>
          </div>
        </motion.div>

        <div className="about-capability-list">
          {capabilities.map((capability, index) => (
            <motion.article className="about-capability" key={capability.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: 0.12 + index * 0.08 }}>
              <div className="capability-icon"><FontAwesomeIcon icon={capability.icon} /></div>
              <div>
                <span className="capability-number">0{index + 1}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
              <FontAwesomeIcon icon={faArrowRight} className="capability-arrow" aria-hidden="true" />
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
