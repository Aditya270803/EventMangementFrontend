import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import { APP_NAME, ROUTES } from '../../utils/constants';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to={ROUTES.HOME} className={styles.logo}>
          <span className={styles.logoIcon}>📅</span>
          <span className={styles.logoText}>{APP_NAME}</span>
        </Link>

        <nav className={styles.nav}>
          <Link
            to={ROUTES.DASHBOARD}
            className={`${styles.navLink} ${isActive(ROUTES.DASHBOARD) && location.pathname === '/' ? styles.active : ''}`}
          >
            Dashboard
          </Link>
          <Link
            to={ROUTES.USERS}
            className={`${styles.navLink} ${isActive(ROUTES.USERS) ? styles.active : ''}`}
          >
            Users
          </Link>
          <Link
            to={ROUTES.EVENTS}
            className={`${styles.navLink} ${isActive(ROUTES.EVENTS) ? styles.active : ''}`}
          >
            Events
          </Link>
          <Link
            to={ROUTES.BOOKINGS}
            className={`${styles.navLink} ${isActive(ROUTES.BOOKINGS) ? styles.active : ''}`}
          >
            Bookings
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
