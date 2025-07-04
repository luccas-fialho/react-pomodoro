import { useEffect, useState } from 'react';
import { initialTaskState } from './inititalTaskState';
import { TaskContext } from './TaskContext';

interface TaskContextProviderProps {
  children: React.ReactNode;
}

export const TaskContextProvider = ({ children }: TaskContextProviderProps) => {
  const [state, setState] = useState(initialTaskState);

  useEffect(() => {
    console.log(state);
  }, [state]);

  return <TaskContext.Provider value={{ state, setState }}>{children}</TaskContext.Provider>;
};
