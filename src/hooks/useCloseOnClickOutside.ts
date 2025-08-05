import { useEffect, type RefObject } from 'react';

export function useCloseOnClickOutside(
  ref: RefObject<HTMLElement | null>,
  callback: () => void,
  capture = false
) {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener('click', handleClickOutside, capture);

    return () => document.removeEventListener('click', handleClickOutside);
  }, [ref, callback, capture]);
}
