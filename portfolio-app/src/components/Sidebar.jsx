import React from 'react';
import './Sidebar.css';

const NAV_ITEMS = ['About', 'Skills', 'Projects'];

const Sidebar = ({ activePage, setActivePage, theme, toggleTheme }) => {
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

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? 'Dark' : 'Light'}
      </button>
    </aside>
  );
};

export default Sidebar;
