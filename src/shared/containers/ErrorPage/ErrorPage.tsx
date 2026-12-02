import { useLocation } from 'react-router';

import { Flex, Typography } from '@common/ui-kit';

import { spaces } from '../../constants/constants';
import { ERROR_PAGE } from './constants';

const { Title, Paragraph } = Typography;

export const ErrorPage = () => {
  const location = useLocation();
  const { title, status, children } =
    ERROR_PAGE[location.pathname.replace('/', '')] ?? ERROR_PAGE['404'];

  return (
    <div className="container">
      <Flex gap={spaces.s}>
        <Title level={3}>
          {title} {status}
        </Title>
      </Flex>
      <Paragraph>Что-то пошло не так...</Paragraph>
      {children}
    </div>
  );
};
