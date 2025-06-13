import { Timer } from 'lucide-react';

import styles from './styles.module.css';

export const Logo = () => {
  return (
    <div className={styles.logo}>
      <a href='#' className={styles.logoLink}>
        <Timer />
        <span>Chronos</span>
      </a>
    </div>
  );
};
