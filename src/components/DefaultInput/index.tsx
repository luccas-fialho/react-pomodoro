import styles from './styles.module.css';

interface DefaultInputProps extends React.ComponentProps<'input'> {
  id: string;
  labelText: string;
}

export const DefaultInput = ({ id, labelText, type, ...rest }: DefaultInputProps) => {
  return (
    <>
      <label htmlFor={id}>{labelText}</label>
      <input type={type} className={styles.input} {...rest} />
    </>
  );
};
