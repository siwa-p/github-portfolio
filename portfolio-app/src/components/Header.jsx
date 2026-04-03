import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { getAssetUrl } from '../utils/config';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="name">{personalInfo.name}</h1>
        <div className="contact-info">
          <p>{personalInfo.location}</p>
          <p>{personalInfo.phone}</p>
          <p><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></p>
        </div>
        <div className="social-links">
          <a href={getAssetUrl(personalInfo.resumeUrl)} target="_blank" rel="noopener noreferrer" aria-label="Download resume PDF">Resume</a>
          <span>|</span>
          <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">LinkedIn</a>
          <span>|</span>
          <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub</a>
          <span>|</span>
          <a href={personalInfo.googleScholarUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar profile">Google Scholar</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
