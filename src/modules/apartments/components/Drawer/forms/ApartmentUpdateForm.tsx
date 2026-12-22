import { ApartmentForm } from './ApartmentForm/ApartmentForm';

import type { IApartment } from '../../../types';
import type { ApartmentValueType, DictsType } from './model/types';

type ApartmentUpdateFormProps = {
  apartment: IApartment;
  dicts: DictsType;
  onClose: () => void;
};

export const ApartmentUpdateForm = ({
  apartment,
  dicts,
  onClose,
}: ApartmentUpdateFormProps) => {
  const defaultValues = {
    ...apartment,
  };

  const handleUpdateService = (data: ApartmentValueType) => {
    console.log('Обновление квартиры', { id: apartment.id, ...data });
    onClose();
  };

  return (
    <ApartmentForm
      dicts={dicts}
      defaultValues={defaultValues}
      onSubmit={handleUpdateService}
      onClose={onClose}
    />
  );
};
