import { Timer } from 'lucide-react';
import { RouterLink } from '../RouterLink';

import styles from './styles.module.css';

export const Logo = () => {
  return (
    <div className={styles.logo}>
      <RouterLink href='/' className={styles.logoLink}>
        <Timer />
        <span>Chronos</span>
      </RouterLink>
    </div>
  );
};
