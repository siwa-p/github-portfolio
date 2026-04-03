import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { getAssetUrl } from '../utils/config';
import './Sidebar.css';

const NAV_ITEMS = ['About', 'Skills', 'Projects'];

const Sidebar = ({ activePage, setActivePage }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <h1 className="sidebar-name">{personalInfo.name}</h1>
        <p className="sidebar-title">Data Scientist & Engineer</p>
        <div className="sidebar-contact">
          <p>{personalInfo.location}</p>
          <p><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></p>
          <p>{personalInfo.phone}</p>
        </div>
        <div className="sidebar-links">
          <a href={getAssetUrl(personalInfo.resumeUrl)} target="_blank" rel="noopener noreferrer" aria-label="Download resume PDF">Resume</a>
          <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">LinkedIn</a>
          <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub</a>
          <a href={personalInfo.googleScholarUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar profile">Scholar</a>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item}
            className={`nav-item${activePage === item ? ' active' : ''}`}
            onClick={() => setActivePage(item)}
            aria-current={activePage === item ? 'page' : undefined}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>&copy; {new Date().getFullYear()} Prahlad Siwakoti</p>
      </div>
    </aside>
  );
};

export default Sidebar;
