import { Controller, useFormContext } from 'react-hook-form';

import { Select } from '@common/ui-kit';

import { Error } from '../Error/Error';
import { FieldWrapper } from '../FieldWrapper/FieldWrapper';
import { Label } from '../Label/Label';
import styles from './SelectField.module.scss';

import type { SelectProps } from '@common/types';
import type { FieldValues, Path } from 'react-hook-form';

type SelectFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label?: string;
  required?: boolean;
  handleChange?: () => void;
} & SelectProps;

export const SelectField = <T extends FieldValues>({
  name,
  required,
  label,
  className,
  handleChange,
  ...props
}: SelectFieldProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <FieldWrapper className={className}>
          {label && (
            <Label htmlFor={name} required={required}>
              {label}
            </Label>
          )}
          <Select
            {...props}
            className={styles.select}
            value={value ?? null}
            onChange={(value) => {
              handleChange?.();
              onChange(value);
            }}
            status={error ? 'error' : undefined}
          />
          {error?.message && <Error error={error.message} />}
        </FieldWrapper>
      )}
    />
  );
};
