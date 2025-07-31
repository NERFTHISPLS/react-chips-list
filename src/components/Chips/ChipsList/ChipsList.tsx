import { useCallback, useRef } from 'react';
import ChipsListItem from '../ChipsListItem/ChipsListItem';
import type { ChipsItem, ChipsItemId } from '../types';

import styles from './ChipsList.module.css';
import { useMultipleRefs } from '../../../hooks/useMultipleRefs';
import { useVisibleItems } from '../../../hooks/useVisibleItems';

interface Props {
  chipsData: ChipsItem[];
  selectedIds?: ChipsItemId[];
  onSelect?: (id: ChipsItemId) => void;
}

function ChipsList({
  chipsData,
  selectedIds = [],
  onSelect = () => {},
}: Props) {
  const containerRef = useRef<HTMLUListElement>(null);
  const { refs: itemRefs, setRef } = useMultipleRefs<HTMLLIElement>();
  const getItemId = useCallback((item: ChipsItem) => item.id, []);
  const visibleCount = useVisibleItems({
    items: chipsData,
    containerRef,
    itemRefs,
    getItemId,
    offset: 60,
  });

  return (
    <ul ref={containerRef} className={styles.chipsList}>
      {chipsData.slice(0, visibleCount).map(item => (
        <ChipsListItem
          ref={setRef(item.id)}
          key={item.id}
          chipsItem={item}
          isSelected={selectedIds.includes(item.id)}
          onClick={() => onSelect(item.id)}
        />
      ))}
    </ul>
  );
}

export default ChipsList;
