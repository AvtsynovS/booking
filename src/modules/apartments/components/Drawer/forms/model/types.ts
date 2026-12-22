import type { ApartmentStatus, IApartment } from '../../../../types';

export type DictsType = {
  status: {
    label: string;
    value: ApartmentStatus;
  }[];
};

export type ApartmentValueType = Omit<IApartment, 'id'>;
