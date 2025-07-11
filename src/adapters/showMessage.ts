import { toast } from 'react-toastify';

export const showMessage = {
  info: (msg: string) => toast.info(msg),
  warn: (msg: string) => toast.warn(msg),
  warning: (msg: string) => toast.warning(msg),
  success: (msg: string) => toast.success(msg),
  error: (msg: string) => toast.error(msg),
  dismiss: () => toast.dismiss(),
};
