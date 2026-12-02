import { ruRU } from '@common/ui-kit';

export const antConfigRu = {
  ...ruRU,
  DatePicker: {
    ...ruRU.DatePicker!,
    lang: {
      ...ruRU.DatePicker!.lang,
      fieldDateFormat: 'DD.MM.YYYY',
      fieldDateTimeFormat: 'DD.MM.YYYY HH:mm:ss',
      yearFormat: 'YYYY',
      cellYearFormat: 'YYYY',
    },
  },
  Pagination: {
    ...ruRU.Pagination,
    items_per_page: '/ страниц',
    jump_to: 'Перейти',
    jump_to_confirm: 'Ок',
    page: '',
    prev_page: 'Предыдущая страница',
    next_page: 'Следующая страница',
    prev_5: 'Предыдущие 5',
    next_5: 'Следующие 5',
    prev_3: 'Предыдущие 3',
    next_3: 'Следующие 3',
  },
};
