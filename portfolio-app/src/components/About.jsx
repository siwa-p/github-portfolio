import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { getAssetUrl } from '../utils/config';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="profile-header">
        <h1 className="profile-name">{personalInfo.name}</h1>
        <p className="profile-title">Data Scientist & Engineer</p>
        <div className="profile-contact">
          <span>{personalInfo.location}</span>
          <span className="divider">·</span>
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          <span className="divider">·</span>
          <span>{personalInfo.phone}</span>
        </div>
        <div className="profile-links">
          <a href={getAssetUrl(personalInfo.resumeUrl)} target="_blank" rel="noopener noreferrer" aria-label="Download resume PDF">Resume</a>
          <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">LinkedIn</a>
          <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub</a>
          <a href={personalInfo.googleScholarUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar profile">Google Scholar</a>
        </div>
      </div>

      <div className="about-content">
        <h2 className="about-heading">About Me</h2>
        {personalInfo.bio.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
};

export default About;
