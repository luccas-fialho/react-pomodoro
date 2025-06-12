import styles from './Heading.module.css';

interface HeadingProps {
  attr?: string;
  children?: React.ReactNode;
}

export const Heading: React.FC<HeadingProps> = ({ attr, children }) => {
  return (
    <div>
      <h1 className={styles.heading}>Heading Component</h1>
      <p>{attr}</p>
      {children}
    </div>
  );
};
