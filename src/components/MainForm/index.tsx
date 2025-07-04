import { PlayCircleIcon } from 'lucide-react';
import { Cycles } from '../Cycles';
import { DefaultButton } from '../DefaultButton';
import { DefaultInput } from '../DefaultInput';

import styles from './styles.module.css';
import { useRef } from 'react';

export const MainForm = () => {
  const taskNameInput = useRef<HTMLInputElement>(null);

  const handleCreateNewTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(taskNameInput.current?.value);
  };

  return (
    <form onSubmit={handleCreateNewTask} className={styles.form}>
      <div className={styles.formRow}>
        <DefaultInput id='meuInput' type='text' labelText='task' placeholder='Type something...' ref={taskNameInput} />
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
