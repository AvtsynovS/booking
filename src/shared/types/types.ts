import type { ReactNode } from 'react';

export type ErrorPageType = {
  status: number;
  title: string;
  children?: ReactNode;
};
