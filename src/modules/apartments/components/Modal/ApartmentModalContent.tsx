import { Flex, Typography } from '@common/ui-kit';
import { ModalFooter, spaces } from '@shared';

import type { ConfirmActionType } from '../../types';

const { Text } = Typography;

type ApartmentModalContentProps = {
  name: string;
  type: NonNullable<ConfirmActionType>['type'];
  onClose: () => void;
  onConfirm: () => void;
};

const getApartmentModalContent = (
  type: NonNullable<ConfirmActionType>['type'],
  name: string,
) => {
  return type === 'archive' ? (
    <Text>
      Вы действительно хотите перенести квартиру по адресу{' '}
      <Text strong>{name}</Text> в архив?
    </Text>
  ) : (
    <Text>
      Вы действительно хотите удалить квартиру по адресу{' '}
      <Text strong>{name}</Text>?
    </Text>
  );
};

export const ApartmentModalContent = ({
  name,
  type,
  onClose,
  onConfirm,
}: ApartmentModalContentProps) => {
  const content = getApartmentModalContent(type, name);

  return (
    <Flex vertical gap={spaces.l}>
      {content}
      <ModalFooter
        confirmText={type === 'archive' ? 'Архивировать' : 'Удалить'}
        cancelText={'Отмена'}
        onClose={onClose}
        onConfirm={onConfirm}
        // TODO передать loader когда будет запрос
        isLoading={false}
      />
    </Flex>
  );
};
