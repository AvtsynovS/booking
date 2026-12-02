import { createContext } from 'react';

import type { StoreApi } from 'zustand';

export const createCommonStoreContext = <T>() => {
  return createContext<StoreApi<T> | null>(null);
};
