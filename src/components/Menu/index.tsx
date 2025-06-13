import { HistoryIcon, SettingsIcon, SunIcon, TimerIcon } from 'lucide-react';

import styles from './styles.module.css';

export const Menu = () => {
  return (
    <div className={styles.menu}>
      <a href='#' className={styles.menuLink}>
        <TimerIcon />
      </a>
      <a href='#' className={styles.menuLink}>
        <HistoryIcon />
      </a>
      <a href='#' className={styles.menuLink}>
        <SettingsIcon />
      </a>
      <a href='#' className={styles.menuLink}>
        <SunIcon />
      </a>
    </div>
  );
};
