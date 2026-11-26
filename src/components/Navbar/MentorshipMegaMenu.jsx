import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { mentorshipLinks, featuredMentorship } from './MentorshipMenuData';
import './MentorshipMegaMenu.css';

const MentorshipMegaMenu = () => {
  return (
    <div className="mentorship-mega-menu-overlay">
      <div className="mega-menu-left">
        <h3 className="mega-menu-title">Mentorship Hub</h3>
        <div className="mega-menu-links">
          {mentorshipLinks.map((link, idx) => (
            <a href={link.path} className="mega-menu-link" key={idx}>
              <div className="mega-menu-icon-box">
                <FontAwesomeIcon icon={link.icon} />
              </div>
              <div className="mega-menu-text">
                <h4>{link.title}</h4>
                <p>{link.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="mega-menu-right">
        <div className="mega-menu-featured">
          <div className="mega-menu-featured-icon">
            <FontAwesomeIcon icon={featuredMentorship.icon} />
          </div>
          <h4>{featuredMentorship.title}</h4>
          <p>{featuredMentorship.desc}</p>
          <a href={featuredMentorship.btnPath} className="mega-menu-btn">
            {featuredMentorship.btnText}
          </a>
        </div>
      </div>
    </div>
  );
};

export default MentorshipMegaMenu;
