import { HistoryIcon, MoonIcon, SettingsIcon, SunIcon, TimerIcon } from 'lucide-react';

import styles from './styles.module.css';
import { useEffect, useState } from 'react';
import { RouterLink } from '../RouterLink';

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
      <RouterLink href='/' className={styles.menuLink} aria-label='Go to homepage' title='Go to homepage'>
        <TimerIcon />
      </RouterLink>
      <RouterLink
        href='/history'
        className={styles.menuLink}
        aria-label='Go to history page'
        title='Go to history page'
      >
        <HistoryIcon />
      </RouterLink>
      <RouterLink href='/settings' className={styles.menuLink} aria-label='Go to settings' title='Go to settings'>
        <SettingsIcon />
      </RouterLink>
      <RouterLink
        href='#'
        className={styles.menuLink}
        onClick={toggleTheme}
        aria-label='Toggle page theme'
        title='Toggle page theme'
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </RouterLink>
    </div>
  );
};
