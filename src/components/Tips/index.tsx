import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';

type CycleType = 'workTime' | 'shortBreakTime' | 'longBreakTime';

interface TipsProps {
  nextCycleType: CycleType;
}

const Tips = ({ nextCycleType }: TipsProps) => {
  const { state } = useTaskContext();

  const tipsWhenActiveTask = {
    workTime: <span>Lock in for {state.config.workTime}min</span>,
    shortBreakTime: <span>Chill for a bit!</span>,
    longBreakTime: <span>Go touch the grass 😂</span>,
  };

  const tipsWhenNoActiveTask = {
    workTime: <span>Next cycle have {state.config.workTime}min</span>,
    shortBreakTime: <span>Chill for {state.config.shortBreakTime}min in the next cycle.</span>,
    longBreakTime: <span>Chill for {state.config.longBreakTime}min in the next cycle</span>,
  };

  return (
    <>
      {state.activeTask && tipsWhenActiveTask[state.activeTask.type]}
      {!state.activeTask && nextCycleType && tipsWhenNoActiveTask[nextCycleType]}
    </>
  );
};

export default Tips;
