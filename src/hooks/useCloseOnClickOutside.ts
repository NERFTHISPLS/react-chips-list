import { useEffect, type RefObject } from 'react';

export function useCloseOnClickOutside(
  refs: RefObject<HTMLElement | null>[] | RefObject<HTMLElement | null>,
  callback: () => void,
  capture = false
) {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const refsArray = Array.isArray(refs) ? refs : [refs];
      const isOutside = refsArray.every(
        ref => ref.current && !ref.current.contains(event.target as Node)
      );

      if (isOutside) {
        callback();
      }
    };

    document.addEventListener('click', handleClickOutside, capture);

    return () => document.removeEventListener('click', handleClickOutside);
  }, [refs, callback, capture]);
}
