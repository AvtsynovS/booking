import { ApartmentForm } from './ApartmentForm/ApartmentForm';

import type { IApartment } from '../../../types';
import type { ApartmentValueType, DictsType } from './model/types';

type ApartmentDuplicateFormProps = {
  apartment: IApartment;
  dicts: DictsType;
  onClose: () => void;
};

export const ApartmentDuplicateForm = ({
  apartment,
  dicts,
  onClose,
}: ApartmentDuplicateFormProps) => {
  const defaultValues: ApartmentValueType = {
    ...apartment,
    address: '',
    status: 'free',
  };

  const handleDuplicateService = (data: ApartmentValueType) => {
    console.log('Дублирование квартиры', { id: apartment.id, ...data });
    onClose();
  };

  return (
    <ApartmentForm
      dicts={dicts}
      defaultValues={defaultValues}
      onSubmit={handleDuplicateService}
      onClose={onClose}
    />
  );
};
