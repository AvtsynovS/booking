import { ApartmentForm } from './ApartmentForm/ApartmentForm';

import type { ApartmentValueType, DictsType } from './model/types';

type ApartmentCreateFormProps = {
  dicts: DictsType;
  onClose: () => void;
};

export const ApartmentCreateForm = ({
  onClose,
  dicts,
}: ApartmentCreateFormProps) => {
  const handleCreateService = (apartment: ApartmentValueType) => {
    console.log('новая квартира', apartment);
    onClose();
  };

  return (
    <ApartmentForm
      dicts={dicts}
      onSubmit={handleCreateService}
      onClose={onClose}
    />
  );
};
