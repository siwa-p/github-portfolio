import React from 'react';
import './Sidebar.css';

const NAV_ITEMS = ['About', 'Skills', 'Projects'];

const Sidebar = ({ activePage, setActivePage }) => {
  return (
    <aside className="sidebar">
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
    </aside>
  );
};

export default Sidebar;
