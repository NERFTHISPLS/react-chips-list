import { useCallback, useEffect, useState, type RefObject } from 'react';

interface Options<T> {
  items: T[];
  containerRef: RefObject<HTMLElement | null>;
  itemRefs: RefObject<Map<string, HTMLElement>>;
  getItemId: (item: T) => string;
  offset?: number;
}

export function useVisibleItems<T>({
  items,
  containerRef,
  itemRefs,
  getItemId,
  offset = 0,
}: Options<T>) {
  const [visibleCount, setVisibleCount] = useState(items.length);

  const updateVisibleCount = useCallback(() => {
    const containerWidth = containerRef.current?.offsetWidth || 0;

    let total = 0;
    let count = 0;

    for (const item of items) {
      const width = itemRefs.current.get(getItemId(item))?.offsetWidth ?? 0;

      if (total + width > containerWidth - offset) break;

      total += width;
      count++;
    }

    setVisibleCount(count);
  }, [containerRef, getItemId, itemRefs, items, offset]);

  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => updateVisibleCount());

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, [containerRef, updateVisibleCount]);

  return visibleCount;
}
