import { Suspense } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LinearProgress, Typography } from '@mui/material';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import FormatListBulletedOutlinedIcon from '@mui/icons-material/FormatListBulletedOutlined';

import styles from './AppLayout.module.css';

const navigationItems = [
  {
    label: 'Request Certificate',
    path: '/request-certificate',
    icon: DescriptionOutlinedIcon,
  },
  {
    label: 'Requests List',
    path: '/requests-list',
    icon: FormatListBulletedOutlinedIcon,
  },
];

export function AppLayout() {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.logo}>Z</div>

          <div>
            <Typography variant="h6" component="div">
              Zalex Inc.
            </Typography>

            <Typography variant="caption">
              Employee portal
            </Typography>
          </div>
        </div>

        <nav
          className={styles.navigation}
          aria-label="Main navigation"
        >
          {navigationItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `${styles.navLink} ${
                  isActive ? styles.active : ''
                }`
              }
            >
              <Icon fontSize="small" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.footer}>
          Employee Services
        </div>
      </aside>

      <div className={styles.workspace}>
        <header className={styles.header}>
          <Typography color="text.secondary" variant="body2">
            Employee Services / Certificates
          </Typography>
        </header>

        <main className={styles.content}>
          <Suspense fallback={<LinearProgress aria-label="Loading page" />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
