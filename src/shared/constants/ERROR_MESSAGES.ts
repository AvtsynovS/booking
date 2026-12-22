export enum ERROR_MESSAGES {
  REQUIRED_FIELD = 'Поле обязательно к заполнению',
  TYPE_FIELD = 'Не верный формат значения',
}

export const DEFAULT_ERROR = {
  message: 'Ошибка',
  description:
    'Что-то пошло не так. Пожалуйста попробуйте повторить запрос позднее',
};
