import { useContext } from 'react';
import { useStore } from 'zustand';

import type { StoreApi } from 'zustand';

export const createCommonStoreSelector = <T>(
  Context: React.Context<StoreApi<T> | null>,
) => {
  return <U>(selector: (state: T) => U): U => {
    const store = useContext(Context);

    if (!store) {
      throw new Error(
        'This hook must be used within its respective ScopedStoreProvider',
      );
    }

    return useStore(store, selector);
  };
};
