import styles from './styles.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <a href='#'>Understand how the pomodoro tech works 🍎</a>
      <a href='#'>Chronos Pomodoro &copy; {new Date().getFullYear()} - Done with 💚</a>
    </footer>
  );
};
