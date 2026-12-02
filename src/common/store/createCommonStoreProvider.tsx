import { useRef } from 'react';
import { createStore } from 'zustand';

import type { ReactNode } from 'react';
import type { StoreApi } from 'zustand';

interface CreateProviderArgs<T> {
  Context: React.Context<StoreApi<T> | null>;
  storeInitializer: (
    set: StoreApi<T>['setState'],
    get: StoreApi<T>['getState'],
    store: StoreApi<T>,
  ) => T;
}

export const createCommonStoreProvider = <T,>({
  Context,
  storeInitializer,
}: CreateProviderArgs<T>) => {
  return ({ children }: { children: ReactNode }) => {
    const storeRef = useRef<StoreApi<T> | null>(null);

    if (!storeRef.current) {
      storeRef.current = createStore<T>(storeInitializer);
    }

    return (
      <Context.Provider value={storeRef.current}>{children}</Context.Provider>
    );
  };
};
