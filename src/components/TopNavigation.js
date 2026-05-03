'use client';

import styles from './TopNavigation.module.css';

export default function TopNavigation({ activeSubmodule, onOpenSubmodule }) {
  const navItems = [
    { id: 'events', label: 'Events' },
    { id: 'sponsorship', label: 'Sponsorship' },
    { id: 'leasing', label: 'Leasing' },
    { id: 'venues', label: 'Venues' }
  ];

  return (
    <nav className={styles.topNav}>
      <div className={styles.logo}>
        <span className="luxury-text">AMERICAN DREAM</span>
      </div>
      <div className={styles.navLinks}>
        {navItems.map(item => (
          <button
            key={item.id}
            className={`${styles.navButton} ${activeSubmodule === item.id ? styles.active : ''}`}
            onClick={() => onOpenSubmodule(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
