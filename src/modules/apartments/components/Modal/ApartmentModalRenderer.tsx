import { ApartmentModalContent } from './ApartmentModalContent';

import type { ConfirmActionType } from '../../types';

type ApartmentModalRendererProps = {
  mode: Exclude<ConfirmActionType, null>;
  onClose: () => void;
};

export const ApartmentModalRenderer = ({
  mode,
  onClose,
}: ApartmentModalRendererProps) => {
  const onDelete = () => {
    // TODO запрос на удаление услуги
    // TODO инвалидация списка услуг
    console.log('delete service id', mode.id);
    onClose();
  };

  const onArchive = () => {
    // TODO запрос на удаление услуги
    // TODO инвалидация списка услуг
    console.log('archive service id', mode.id);
    onClose();
  };

  return (
    <ApartmentModalContent
      name={mode.name}
      type={mode.type}
      onClose={onClose}
      onConfirm={mode.type === 'delete' ? onDelete : onArchive}
    />
  );
};
