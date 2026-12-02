import { notification } from 'antd';
import axios from 'axios';

import { DEFAULT_ERROR } from '@shared';

type BaseApiError = {
  code: number;
  message: string;
  module: string;
  name: string;
  status: 'error';
};

export type ApiErrorType = BaseApiError &
  (
    | {
        errors: null;
        type: 'HttpException';
      }
    | {
        errors: Record<string, string[]>;
        type: 'ValidateException';
      }
  );

type SuccessNotifyType = {
  success: {
    title: string;
    description?: string;
  };
};

type ErrorNotifyType = {
  error: {
    description?: string;
    title?: string;
  };
};

const getBackError = (error: ApiErrorType) => {
  if (error.type === 'HttpException') {
    return {
      title: error.name,
      description: error.message,
    };
  }

  if (error.type === 'ValidateException') {
    const title = error.message;

    const description = Object.entries(error.errors)
      .flatMap(([field, msgs]) => msgs.map((msg) => `Поле '${field}': ${msg}`))
      .join('\n');

    return { title, description };
  }
};

// возвращаем сообщение об успехе
export const handleGlobalApiSuccess = (notify?: SuccessNotifyType) => {
  if (notify?.success) {
    notification.success({
      message: notify.success.title,
      description: notify.success.description,
    });
  }
};

// возвращаем ошибки с бэка по мере их готовности
export const handleGlobalApiError = (
  error: Error,
  notify?: ErrorNotifyType,
) => {
  if (axios.isAxiosError<ApiErrorType>(error) && error.response) {
    const backError = getBackError(error.response.data);

    return notification.error({
      message:
        backError?.title || notify?.error?.title || DEFAULT_ERROR.message,
      description:
        backError?.description ||
        notify?.error?.description ||
        DEFAULT_ERROR.description,
      style: { whiteSpace: 'pre-line' },
    });
  }

  notification.error({
    message: notify?.error?.title || DEFAULT_ERROR.message,
    description: notify?.error?.description || DEFAULT_ERROR.description,
  });
};
