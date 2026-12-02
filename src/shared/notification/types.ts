import type { NotificationArgsProps } from '@common/types';
import type { Key, ReactNode } from 'react';

type NotificationPlacement = NotificationArgsProps['placement'];

type NotificationType = 'success' | 'info' | 'warning' | 'error';

export type NotificationProps = Partial<{
  closeIcon: ReactNode;
  description: ReactNode;
  icon: ReactNode | string;
  key: Key;
  pauseOnHover: boolean;
  placement: NotificationPlacement;
  showProgress: boolean;
  title: ReactNode;
  type: NotificationType;
  onClick: () => void;
  onClose: () => void;
}>;
