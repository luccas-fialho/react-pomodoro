import { MainTemplate } from '../../templates/MainTemplate';
import { Container } from '../../components/Container';
import { Heading } from '../../components/Heading';
import { DefaultInput } from '../../components/DefaultInput';

import styles from './styles.module.css';
import { SaveIcon } from 'lucide-react';
import { DefaultButton } from '../../components/DefaultButton';
import { useEffect, useRef } from 'react';
import { useTaskContext } from '../../contexts/TaskContext/useTaskContext';
import { showMessage } from '../../adapters/showMessage';
import { TaskActionTypes } from '../../contexts/TaskContext/taskActions';

export const Settings = () => {
  const { state, dispatch } = useTaskContext();

  const workTimeInput = useRef<HTMLInputElement>(null);
  const shortBreakTimeInput = useRef<HTMLInputElement>(null);
  const longBreakTimeInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = 'Settings - Chronos Pomodoro';
  }, []);

  const handleSaveConfigs = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    showMessage.dismiss();

    const formErrors = [];

    const workTime = Number(workTimeInput.current?.value);
    const shortBreakTime = Number(shortBreakTimeInput.current?.value);
    const longBreakTime = Number(longBreakTimeInput.current?.value);

    if (isNaN(workTime) || isNaN(shortBreakTime) || isNaN(longBreakTime)) {
      formErrors.push('Only numbers, dumbass!');
    }

    if (workTime < 1 || workTime > 60) {
      formErrors.push('Type values between 1 and 60 minutes for focus!');
    }
    if (shortBreakTime < 1 || shortBreakTime > 20) {
      formErrors.push('Type values between 1 and 20 minutes for short rest!');
    }
    if (longBreakTime < 15 || longBreakTime > 40) {
      formErrors.push('Type values between 15 and 40 minutes for long rest!');
    }

    if (formErrors.length > 0) {
      formErrors.forEach(error => {
        showMessage.error(error);
      });
    }

    if (formErrors.length === 0) {
      dispatch({
        type: TaskActionTypes.CHANGE_SETTINGS,
        payload: {
          workTime,
          shortBreakTime,
          longBreakTime,
        },
      });
      showMessage.success('Changes saved successfully!');
    }
  };

  return (
    <MainTemplate>
      <Container>
        <Heading>Settings</Heading>
      </Container>

      <Container>
        <p style={{ textAlign: 'center' }}>Modify the settings of the app</p>
      </Container>

      <Container>
        <form action='' className={styles.form} onSubmit={handleSaveConfigs}>
          <div className={styles.formRow}>
            <DefaultInput
              id='workTime'
              labelText='Focus'
              ref={workTimeInput}
              defaultValue={state.config.workTime}
              type='number'
            />
          </div>
          <div className={styles.formRow}>
            <DefaultInput
              id='shortBreakTime'
              labelText='Short Rest'
              ref={shortBreakTimeInput}
              defaultValue={state.config.shortBreakTime}
              type='number'
            />
          </div>
          <div className={styles.formRow}>
            <DefaultInput
              id='longBreakTime'
              labelText='Long Rest'
              ref={longBreakTimeInput}
              defaultValue={state.config.longBreakTime}
              type='number'
            />
          </div>
          <div className={styles.formRow}>
            <DefaultButton aria-label='Save settings' title='Save settings'>
              <SaveIcon />
            </DefaultButton>
          </div>
        </form>
      </Container>
    </MainTemplate>
  );
};
