import React, { useEffect } from 'react';
import { getAssetUrl } from '../utils/config';
import './ProjectModal.css';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal-header">
          <h2 className="modal-title">{project.title}</h2>
          <div className="modal-badges">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="View on GitHub">
              <img src="https://img.shields.io/badge/GitHub-View_on_GitHub-blue?logo=GitHub" alt="GitHub" />
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={project.liveLabel || 'Live App'}>
                <img
                  src={`https://img.shields.io/badge/Live-${encodeURIComponent(project.liveLabel || 'Live App')}-success?logo=amazon-aws`}
                  alt={project.liveLabel || 'Live App'}
                />
              </a>
            )}
            {project.additionalLinks && project.additionalLinks.map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                <img
                  src={link.label === 'Exploratory Data Analysis'
                    ? 'https://img.shields.io/badge/View-EDA_Repository-green?logo=Read-the-Docs'
                    : 'https://img.shields.io/badge/View-API_Repository-orange?logo=Python'}
                  alt={link.label}
                />
              </a>
            ))}
            {project.documentUrl && (
              <a href={getAssetUrl(project.documentUrl)} target="_blank" rel="noopener noreferrer" aria-label="View documentation">
                <img src="https://img.shields.io/badge/View-Project_Documentation-green?logo=Read-the-Docs" alt="Documentation" />
              </a>
            )}
          </div>
        </div>

        <div className="modal-body">
          <p className="modal-skills"><strong>Skills:</strong> {project.skills}</p>

          <div className="modal-description">
            {project.description.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
          </div>

          {project.keyAchievements && (
            <div className="modal-achievements">
              <strong>Key Technical Achievements</strong>
              <ul>
                {project.keyAchievements.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          )}

          {project.conclusionText && (
            <p className="modal-conclusion">{project.conclusionText}</p>
          )}

          {project.runCommand && (
            <div className="modal-run-command">
              <p>To run the app, use the following R command:</p>
              <pre><code>{project.runCommand}</code></pre>
            </div>
          )}

          {project.image && (
            <div className="modal-image">
              <img src={getAssetUrl(project.image)} alt={project.title} loading="lazy" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
