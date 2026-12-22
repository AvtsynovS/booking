import clsx from 'clsx';

import styles from './Label.module.scss';

import type { LabelHTMLAttributes } from 'react';

type LabelProps = {
  htmlFor: string;
  required?: boolean;
} & LabelHTMLAttributes<HTMLLabelElement>;

export const Label = ({
  children,
  required,
  className,
  ...props
}: LabelProps) => {
  return (
    <label
      className={clsx(styles.label, { [styles.required]: required }, className)}
      {...props}
    >
      {children}
    </label>
  );
};
