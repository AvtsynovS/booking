import { useMemo } from 'react';

import { Spin } from '@common/ui-kit';

import { mockApartments, STATUS } from '../../constants/mocks';
import { mapToApartmentStatus } from '../../utils/mapToApartmentStatus';
import { ApartmentCreateForm } from './forms/ApartmentCreateForm';
import { ApartmentDuplicateForm } from './forms/ApartmentDuplicateForm';
import { ApartmentUpdateForm } from './forms/ApartmentUpdateForm';

import type { ModeType } from '../../types';

type ApartmentFormRendererProps = {
  mode: Exclude<ModeType, null>;
  onClose: () => void;
};

export const ApartmentFormRenderer = ({
  mode,
  onClose,
}: ApartmentFormRendererProps) => {
  // TODO Dict получаем с бэка
  const statusOptions = useMemo(
    () => STATUS.map((status) => mapToApartmentStatus(status)),
    [],
  );

  const dicts = {
    status: statusOptions,
  };

  switch (mode.type) {
    case 'create':
      return <ApartmentCreateForm dicts={dicts} onClose={onClose} />;

    case 'edit': {
      // TODO (savtsynov) запрос на бэк для получения информации по квартире
      const apartment = mockApartments.find(
        (apartment) => apartment.id === mode.id,
      );

      // TODO (savtsynov) отобразить лодер, пока загружается квартира
      if (!apartment) return <Spin />;

      return (
        <ApartmentUpdateForm
          apartment={apartment}
          dicts={dicts}
          onClose={onClose}
        />
      );
    }

    case 'duplicate': {
      // TODO (savtsynov) запрос на бэк для получения информации по квартире
      const apartment = mockApartments.find(
        (apartment) => apartment.id === mode.id,
      );

      // TODO (savtsynov) отобразить лодер, пока загружается квартира
      if (!apartment) return <Spin />;

      return (
        <ApartmentDuplicateForm
          apartment={apartment}
          dicts={dicts}
          onClose={onClose}
        />
      );
    }

    default:
      break;
  }
};
