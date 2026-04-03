import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import './Projects.css';

const FILTERS = ['All', 'Data Engineering', 'Machine Learning', 'Visualization', 'Ongoing'];

const CATEGORY_COLORS = {
  'Data Engineering': '#3182ce',
  'Machine Learning': '#805ad5',
  'Visualization': '#38a169',
  'Ongoing': '#dd6b20',
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="projects-page">
      <div className="projects-container">
        <h2 className="projects-heading">Projects</h2>

        <div className="filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn${activeFilter === f ? ' active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project) => {
            const snippet = project.description.split('\n\n')[0];
            const trimmed = snippet.length > 160 ? snippet.slice(0, 160).trimEnd() + '…' : snippet;
            const topSkills = project.skills.split(', ').slice(0, 4);

            return (
              <div
                key={project.id}
                className="project-card-compact"
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
              >
                <div className="compact-top">
                  <h3 className="compact-title">{project.title}</h3>
                  <span
                    className="compact-category"
                    style={{ background: CATEGORY_COLORS[project.category] || '#718096' }}
                  >
                    {project.category}
                  </span>
                </div>
                <p className="compact-desc">{trimmed}</p>
                <div className="compact-skills">
                  {topSkills.map((s) => <span key={s} className="compact-skill">{s}</span>)}
                  {project.skills.split(', ').length > 4 && (
                    <span className="compact-skill more">+{project.skills.split(', ').length - 4} more</span>
                  )}
                </div>
                <span className="compact-cta">View details →</span>
              </div>
            );
          })}
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default Projects;
