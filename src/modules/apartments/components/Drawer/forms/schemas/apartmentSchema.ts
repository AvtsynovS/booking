import * as yup from 'yup';

import { ERROR_MESSAGES } from '@shared';

import type { ApartmentStatus } from '../../../../types';
import type { ApartmentValueType } from '../model/types';
import type { ObjectSchema } from 'yup';

const STATUS = [
  'archive',
  'booked',
  'free',
] as const satisfies readonly ApartmentStatus[];

export const apartmentSchema = () => {
  return yup.object({
    address: yup.string().required(ERROR_MESSAGES.REQUIRED_FIELD),
    city: yup.string().required(ERROR_MESSAGES.REQUIRED_FIELD),
    price: yup
      .number()
      .typeError(ERROR_MESSAGES.TYPE_FIELD)
      .required(ERROR_MESSAGES.REQUIRED_FIELD),
    rooms: yup
      .number()
      .typeError(ERROR_MESSAGES.TYPE_FIELD)
      .required(ERROR_MESSAGES.REQUIRED_FIELD),
    status: yup
      .mixed<ApartmentStatus>()
      .oneOf(STATUS)
      .required(ERROR_MESSAGES.REQUIRED_FIELD),
  }) satisfies ObjectSchema<ApartmentValueType>;
};
