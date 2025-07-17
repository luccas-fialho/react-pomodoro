import { ListFilterIcon, TrashIcon } from 'lucide-react';
import { Container } from '../../components/Container';
import { DefaultButton } from '../../components/DefaultButton';
import { Heading } from '../../components/Heading';
import { MainTemplate } from '../../templates/MainTemplate';

import styles from './styles.module.css';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { formatDate } from '../../utils/formatDate';
import { getTaskStatus } from '../../utils/getTaskStatus';
import { sortTasks, type SortTasksOptions } from '../../utils/sortTasks';
import { useEffect, useState } from 'react';
import { showMessage } from '../../adapters/showMessage';
import { TaskActionTypes } from '../../contexts/TaskContext/taskActions';

export const History = () => {
  const { state, dispatch } = useTaskContext();
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  const hasTasks = state.tasks.length > 0;

  const [sortTaskOptions, setSortTaskOptions] = useState<SortTasksOptions>(() => {
    return {
      tasks: sortTasks({ tasks: state.tasks }),
      field: 'startDate',
      direction: 'desc',
    };
  });

  useEffect(() => {
    if (!confirmClearHistory) return;
    setConfirmClearHistory(false);
    dispatch({ type: TaskActionTypes.RESET_STATE });
  }, [confirmClearHistory, dispatch]);

  useEffect(() => {
    document.title = 'History - Chronos Pomodoro';
    return () => {
      showMessage.dismiss();
    };
  }, []);

  const handleSortTask = ({ field }: Pick<SortTasksOptions, 'field'>) => {
    const newDirection = sortTaskOptions.direction === 'desc' ? 'asc' : 'desc';

    setSortTaskOptions({
      tasks: sortTasks({
        tasks: sortTaskOptions.tasks,
        direction: newDirection,
        field,
      }),
      direction: newDirection,
      field,
    });
  };

  const handleEraseTasks = () => {
    showMessage.dismiss();
    showMessage.confirm('Are you sure?', confirmation => {
      setConfirmClearHistory(confirmation);
    });
  };

  useEffect(() => {
    setSortTaskOptions(prevState => ({
      ...prevState,
      tasks: sortTasks({
        tasks: state.tasks,
        direction: prevState.direction,
        field: prevState.field,
      }),
    }));
  }, [state.tasks]);

  return (
    <MainTemplate>
      <Container>
        <Heading>
          <span>History</span>
          {hasTasks && (
            <span className={styles.buttonContainer}>
              <DefaultButton
                color='red'
                aria-label='Erase all task history'
                title='Erase all task history'
                onClick={handleEraseTasks}
              >
                <TrashIcon />
              </DefaultButton>
            </span>
          )}
        </Heading>
      </Container>
      <Container>
        {hasTasks && (
          <div className={styles.responsiveTable}>
            <table>
              <thead>
                <tr>
                  <th onClick={() => handleSortTask({ field: 'name' })} className={styles.tableThSort}>
                    <div className={styles.thContent}>
                      <span>Task</span>
                      <ListFilterIcon />
                    </div>
                  </th>
                  <th onClick={() => handleSortTask({ field: 'duration' })} className={styles.tableThSort}>
                    <div className={styles.thContent}>
                      <span>Duration</span>
                      <ListFilterIcon />
                    </div>
                  </th>
                  <th onClick={() => handleSortTask({ field: 'startDate' })} className={styles.tableThSort}>
                    <div className={styles.thContent}>
                      <span>Date</span>
                      <ListFilterIcon />
                    </div>
                  </th>
                  <th>Status</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                {sortTaskOptions.tasks.map(task => {
                  const taskTypeDict = {
                    workTime: 'Lock in',
                    shortBreakTime: 'Short rest',
                    longBreakTime: 'Long rest',
                  };

                  return (
                    <tr key={task.id}>
                      <td>{task.name}</td>
                      <td>{task.duration}</td>
                      <td>{formatDate(task.startDate)}</td>
                      <td>{getTaskStatus(task, state.activeTask)}</td>
                      <td>{taskTypeDict[task.type]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {!hasTasks && <p style={{ textAlign: 'center', fontWeight: 'bold' }}>You don't have any task yet 😂</p>}
      </Container>
    </MainTemplate>
  );
};
