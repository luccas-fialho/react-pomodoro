// Components
import { PlayCircleIcon, StopCircleIcon } from 'lucide-react';
import { Cycles } from '../Cycles';
import { DefaultButton } from '../DefaultButton';
import { DefaultInput } from '../DefaultInput';

// Hooks
import { useRef } from 'react';

// Utils
import { getNextCycle } from '../../utils/getNextCycle';
import { getNextCycleType } from '../../utils/getNextCycleType';

import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { TaskActionTypes } from '../../contexts/TaskContext/taskActions';
import { showMessage } from '../../adapters/showMessage';
import type { TaskModel } from '../../models/TaskModel';
import styles from './styles.module.css';
import Tips from '../Tips';

export const MainForm = () => {
  const taskNameInput = useRef<HTMLInputElement>(null);
  const { state, dispatch } = useTaskContext();

  const nextCycle = getNextCycle(state.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  const lastTask = state.tasks[state.tasks.length - 1]?.name || '';

  const handleCreateNewTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    showMessage.dismiss();

    if (!taskNameInput.current) return;

    const taskName = taskNameInput.current.value.trim();

    if (!taskName) {
      showMessage.warn('Task must have a name!');
      return;
    }

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      duration: state.config[nextCycleType],
      type: nextCycleType,
    };
    dispatch({ type: TaskActionTypes.START_TASK, payload: newTask });
  };

  const handleInterruptTask = () => {
    showMessage.dismiss();
    showMessage.error('Task interrupted!');
    dispatch({ type: TaskActionTypes.INTERRUPT_TASK });
  };

  return (
    <form onSubmit={handleCreateNewTask} className={styles.form}>
      <div className={styles.formRow}>
        <DefaultInput
          id='meuInput'
          type='text'
          labelText='Task'
          placeholder='Type something...'
          ref={taskNameInput}
          disabled={!!state.activeTask}
          defaultValue={lastTask}
        />
      </div>
      <div className={styles.formRow}>
        <Tips nextCycleType={nextCycleType} />
      </div>
      {state.currentCycle > 0 && (
        <div className={styles.formRow}>
          <Cycles />
        </div>
      )}
      <div className={styles.formRow}>
        {!state.activeTask && (
          <DefaultButton aria-label='Start new task' title='Start new task' key='start_task'>
            <PlayCircleIcon />
          </DefaultButton>
        )}

        {state.activeTask && (
          <DefaultButton
            color='red'
            type='button'
            aria-label='Interrupt task'
            title='Interrupt task'
            onClick={handleInterruptTask}
          >
            <StopCircleIcon />
          </DefaultButton>
        )}
      </div>
    </form>
  );
};
