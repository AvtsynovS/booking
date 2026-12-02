import { createCommonStoreContext } from './createCommonStoreContext';
import { createCommonStoreProvider } from './createCommonStoreProvider';
import { createCommonStoreSelector } from './createCommonStoreSelector';

import type { StoreApi } from 'zustand';

export const createScopedState = <T,>(
  storeInitializer: (
    set: StoreApi<T>['setState'],
    get: StoreApi<T>['getState'],
    store: StoreApi<T>,
  ) => T,
) => {
  const Context = createCommonStoreContext<T>();

  const Provider = createCommonStoreProvider<T>({ Context, storeInitializer });
  const useScopedSelector = createCommonStoreSelector<T>(Context);

  return { Provider, useScopedSelector };
};
