import React, { useState } from 'react';
import './Sidebar.css';

type SidebarProps = {
  items: { label: string; url: string }[];
};

const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(true)}
      >
        <div className="hamburger-icon"></div>
      </button>

      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <button
          className="sidebar-close"
          onClick={() => setIsOpen(false)}
        >
          ×
        </button>
        {items.map((item) => (
          <a
            key={item.url}
            href={item.url}
            className="sidebar-item"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
