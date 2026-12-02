import { useCallback, useMemo } from 'react';
import { notification } from 'antd';

import { NotificationContext } from '@shared';

import type { NotificationArgsProps } from 'antd';
import type { Key, PropsWithChildren } from 'react';

export const NotificationProvider = ({ children }: PropsWithChildren) => {
  // ! Error to antd lib issues https://github.com/ant-design/ant-design/issues/59412
  // ! Solution: Set stack: false or pauseOnHover: false
  const [api, contextHolder] = notification.useNotification({
    stack: false,
  });

  const destroyNotification = useCallback(
    (key?: Key) => api.destroy(key),
    [api],
  );

  const showNotification = useCallback(
    ({
      type = 'info',
      placement = 'topRight',
      icon,
      key,
      showProgress = false,
      pauseOnHover = false,
      onClick,
      ...rest
    }: NotificationArgsProps) => {
      const normalizedIcon =
        typeof icon === 'string' ? <img src={icon} alt="icon" /> : icon;

      api[type]({
        ...rest,
        key,
        placement,
        icon: normalizedIcon,
        duration: 6,
        showProgress,
        pauseOnHover,
        onClick: () => {
          destroyNotification(key);
          onClick?.();
        },
      });
    },
    [api, destroyNotification],
  );

  const notificationContextValue = useMemo(
    () => ({ showNotification }),
    [showNotification],
  );

  return (
    <NotificationContext.Provider value={notificationContextValue}>
      {contextHolder}
      {children}
    </NotificationContext.Provider>
  );
};
