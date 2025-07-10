import { useEffect, useReducer } from 'react';
import { initialTaskState } from './inititalTaskState';
import { TaskContext } from './TaskContext';
import { taskReducer } from './taskReducer';
import { TimerWorkerManager } from '../../workers/TimerWorkerManager';
import { TaskActionTypes } from './taskActions';

interface TaskContextProviderProps {
  children: React.ReactNode;
}

export const TaskContextProvider = ({ children }: TaskContextProviderProps) => {
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  const worker = TimerWorkerManager.getInstance();

  worker.onmessage(e => {
    const countDownSeconds = e.data;

    console.log(countDownSeconds);

    if (countDownSeconds <= 0) {
      dispatch({ type: TaskActionTypes.COMPLETE_TASK });
      worker.terminate();
    } else {
      dispatch({ type: TaskActionTypes.COUNTDOWN, payload: { secondsRemaining: countDownSeconds } });
    }
  });

  useEffect(() => {
    console.log(state);

    if (!state.activeTask) {
      console.log('Worker terminated by lack of active task');
      worker.terminate();
    }

    worker.postMessage(state);
  }, [worker, state]);

  return <TaskContext.Provider value={{ state, dispatch }}>{children}</TaskContext.Provider>;
};
