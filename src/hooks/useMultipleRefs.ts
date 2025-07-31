import { useRef, useCallback } from 'react';

export function useMultipleRefs<T extends HTMLElement>() {
  const refsMap = useRef<Map<string, T>>(new Map());

  const setRef = useCallback((key: string) => {
    return (el: T | null) => {
      if (el) {
        refsMap.current.set(key, el);
      } else {
        refsMap.current.delete(key);
      }
    };
  }, []);

  return {
    refs: refsMap,
    setRef,
  };
}
