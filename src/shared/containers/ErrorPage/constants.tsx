import { Button } from '@common/ui-kit';

import type { ErrorPageType } from '../../types/types';

export const ERROR_PAGE: Record<string, ErrorPageType> = {
  '403': {
    title: 'Forbidden/Вам не разрешено производить данное действие.',
    status: 403,
    children: (
      <Button type="primary" href="/">
        Главная
      </Button>
    ),
  },
  '404': {
    title: 'Not Found/Страница не найдена.',
    status: 404,
  },
};
