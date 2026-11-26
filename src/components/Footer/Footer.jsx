import React from 'react';
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faEnvelope, faMapMarkerAlt, faPhone } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  return (
    <footer id='contact' className="footer">
      <div className="footer-glow"></div>
      <div className="container">
        {/* Left Section - Logo & Description */}
        <div className="footer-brand-col">
          <div className="logo-section">
            <div className="footer-logo-badge">
              <FontAwesomeIcon icon={faGraduationCap} />
            </div>
            <h2 className="logo">
              Connect<span className="logo-accent">Alum</span>
            </h2>
          </div>
          <p className="description">
            Enterprise full-stack platform bridging the gap between Students and Alumni through 1-on-1 mentorship, career opportunities, and verified networking.
          </p>
          {/* Social Icons */}
          <div className="social-icons">
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
            <a href="#" aria-label="GitHub"><i className="fab fa-github"></i></a>
          </div>
        </div>

        {/* Middle Section - Platform, Resources & Contact */}
        <div className="middle-section">
          <div className="footer-links-col">
            <h3 className="section-title">Platform</h3>
            <ul className="section-list">
              <li><a href="#about">About Us</a></li>
              <li><a href="#opportunities">Opportunities</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="/login/student">Student Portal</a></li>
              <li><a href="/login/alumni">Alumni Directory</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h3 className="section-title">Resources</h3>
            <ul className="section-list">
              <li><a href="#">Mentorship Guide</a></li>
              <li><a href="#">Resume Reviews</a></li>
              <li><a href="#">Mock Interviews</a></li>
              <li><a href="#">Referrals Hub</a></li>
              <li><a href="#">Events & Webinars</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h3 className="section-title">Contact Us</h3>
            <ul className="contact-list">
              <li>
                <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
                <span>support@connectalum.com</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faPhone} className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <FontAwesomeIcon icon={faMapMarkerAlt} className="contact-icon" />
                <span>Innovation Hub, Tech City</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Section - Newsletter Subscription */}
        <div className="newsletter-col">
          <h3 className="section-title">Stay Updated</h3>
          <p className="description">
            Get weekly alumni spotlight highlights, career advice, and top job openings straight to your inbox.
          </p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-button">
                Subscribe <span>→</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        <div className="bottom-container">
          <p className="copyright">© {new Date().getFullYear()} ConnectAlum. All rights reserved.</p>
          <div className="bottom-links">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Policy</a>
            <a href="#">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;