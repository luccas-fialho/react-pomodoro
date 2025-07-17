import type { ToastContentProps } from 'react-toastify';
import styles from './styles.module.css';
import { DefaultButton } from '../DefaultButton';
import { ThumbsDownIcon, ThumbsUpIcon } from 'lucide-react';

export const Dialog = ({ closeToast, data }: ToastContentProps<string>) => {
  return (
    <>
      <div className={styles.container}>
        <p>{data}</p>

        <div className={styles.buttonsContainer}>
          <DefaultButton
            onClick={() => closeToast(true)}
            aria-label='Confirmar ação e fechar'
            title='Confirmar ação e fechar'
          >
            <ThumbsUpIcon />
          </DefaultButton>
          <DefaultButton
            onClick={() => closeToast(false)}
            color='red'
            aria-label='Cancelar ação e fechar'
            title='Cancelar ação e fechar'
          >
            <ThumbsDownIcon />
          </DefaultButton>
        </div>
      </div>
    </>
  );
};
