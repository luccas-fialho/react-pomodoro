import styles from './styles.module.css';

interface DefaultInputProps extends React.ComponentProps<'input'> {
  id: string;
  label: string;
}

export const DefaultInput = ({ id, label, type, ...rest }: DefaultInputProps) => {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input type={type} className={styles.input} placeholder='Type something...' {...rest} />
    </>
  );
};
