import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { getNextCycle } from '../../utils/getNextCycle';
import { getNextCycleType } from '../../utils/getNextCycleType';
import styles from './style.module.css';

export const Cycles = () => {
  const { state } = useTaskContext();
  const cycleStep = Array.from({ length: state.currentCycle });

  const cycleDescription = {
    workTime: 'Focus',
    shortBreakTime: 'Short rest',
    longBreakTime: 'Long rest',
  };

  return (
    <div className={styles.cycles}>
      <span>Cycles:</span>
      <div className={styles.cyclesDots}>
        {cycleStep.map((_, index) => {
          const nextCycle = getNextCycle(index);
          const nextCycleType = getNextCycleType(nextCycle);
          return (
            <span
              key={nextCycle}
              className={`${styles.cyclesDot} ${styles[nextCycleType]}`}
              aria-label={`${cycleDescription[nextCycleType]} cycle indicator`}
              title={`${cycleDescription[nextCycleType]} cycle indicator`}
            ></span>
          );
        })}
      </div>
    </div>
  );
};
