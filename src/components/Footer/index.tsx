import { RouterLink } from '../RouterLink';
import styles from './styles.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <RouterLink href='/about-pomodoro'>Understand how the pomodoro tech works 🍎</RouterLink>
      <RouterLink href='/'>Chronos Pomodoro &copy; {new Date().getFullYear()} - Done with 💚</RouterLink>
    </footer>
  );
};
