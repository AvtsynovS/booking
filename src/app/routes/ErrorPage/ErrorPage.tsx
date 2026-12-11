import { Link } from 'react-router-dom';

import { Flex, Typography } from '@common/ui-kit';
import { ErrorImageIcon } from '@shared';

import styles from './ErrorPage.module.scss';

const { Title, Paragraph } = Typography;

export const ErrorPage = () => {
  return (
    <Flex className={styles.wrapper} vertical align="center" justify="center">
      <ErrorImageIcon className={styles.image} />
      <Title className={styles.title} level={3}>
        Произошла непредвиденная ошибка
      </Title>
      <Paragraph type="secondary">Что-то пошло не так...</Paragraph>
      <Link to="/">Вернуться на домашнюю страницу</Link>
    </Flex>
  );
};
