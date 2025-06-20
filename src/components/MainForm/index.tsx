import { PlayCircleIcon } from 'lucide-react';
import { Cycles } from '../Cycles';
import { DefaultButton } from '../DefaultButton';
import { DefaultInput } from '../DefaultInput';

import styles from './styles.module.css';

export const MainForm = () => {
  return (
    <form action='' className={styles.form}>
      <div className={styles.formRow}>
        <DefaultInput id='meuInput' type='text' labelText='task' placeholder='Type something...' />
      </div>
      <div className={styles.formRow}>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>
      <div className={styles.formRow}>
        <Cycles />
      </div>
      <div className={styles.formRow}>
        <DefaultButton>
          <PlayCircleIcon />
        </DefaultButton>
      </div>
    </form>
  );
};
