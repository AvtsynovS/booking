import { useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { Button, Flex } from '@common/ui-kit';
import { yupResolver } from '@hookform/resolvers/yup';
import { SelectField, spaces, TextField } from '@shared';

import { apartmentSchema } from '../schemas/apartmentSchema';
import styles from './ApartmentForm.module.scss';

import type { ApartmentValueType, DictsType } from '../model/types';

type ApartmentFormProps = {
  dicts: DictsType;
  defaultValues?: ApartmentValueType;
  onClose: () => void;
  onSubmit: (data: ApartmentValueType) => void;
};

export const ApartmentForm = ({
  dicts,
  defaultValues,
  onSubmit,
  onClose,
}: ApartmentFormProps) => {
  const { status } = dicts;

  const resolver = useMemo(() => yupResolver(apartmentSchema()), []);

  const methods = useForm<ApartmentValueType>({
    resolver: resolver,
    defaultValues: defaultValues ?? {
      status: status[0]?.value,
    },
  });

  const { handleSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <form className={styles.apartmentForm} onSubmit={handleSubmit(onSubmit)}>
        <Flex vertical gap={spaces.xl} flex={1}>
          <TextField
            name="city"
            required
            label={'Город'}
            placeholder={'Введите город'}
          />
          <TextField
            name="address"
            required
            label={'Адрес'}
            placeholder={'Введите адрес'}
          />
          <TextField
            name="rooms"
            required
            label={'Количество комнат'}
            placeholder={'Укажите количество комнат'}
          />
          <TextField
            name="price"
            required
            label={'Цена'}
            placeholder={'Укажите цену'}
          />
          <SelectField
            name="status"
            required
            label={'Статус'}
            placeholder={'Выберите статус'}
            options={status}
            notFoundContent={'Нет подходящего статуса'}
            showSearch={false}
          />
        </Flex>

        <Flex gap={spaces.m} align="center" justify="space-between">
          <Button htmlType="submit" block type="primary">
            Добавить
          </Button>
          <Button block onClick={onClose}>
            Отмена
          </Button>
        </Flex>
      </form>
    </FormProvider>
  );
};
