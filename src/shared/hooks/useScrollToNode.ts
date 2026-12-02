import { useCallback } from 'react';

export const useScrollToNode = (behavior: ScrollBehavior = 'auto') => {
  const scrollToNode = useCallback(
    (ref?: React.RefObject<HTMLElement | null>) => {
      ref?.current?.scrollIntoView({ behavior, block: 'end' });
    },
    [],
  );

  return { scrollToNode };
};
