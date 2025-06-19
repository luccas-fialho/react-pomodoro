import { HistoryIcon, MoonIcon, SettingsIcon, SunIcon, TimerIcon } from 'lucide-react';

import styles from './styles.module.css';
import { useEffect, useState } from 'react';

type AvailableThemes = 'dark' | 'light';

export const Menu = () => {
  const [theme, setTheme] = useState<AvailableThemes>((localStorage.getItem('theme') as AvailableThemes) || 'dark');

  const toggleTheme = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    theme === 'dark' ? setTheme('light') : setTheme('dark');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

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
      <a href='#' className={styles.menuLink} onClick={toggleTheme}>
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </a>
    </div>
  );
};
