import styles from './styles.module.css';

interface DefaultButtonProps extends React.ComponentProps<'button'> {
  children: React.ReactNode;
  color?: 'green' | 'red';
}

export const DefaultButton = ({ children, color = 'green', ...rest }: DefaultButtonProps) => {
  return (
    <button className={`${styles.button} ${styles[color]}`} {...rest}>
      {children}
    </button>
  );
};
