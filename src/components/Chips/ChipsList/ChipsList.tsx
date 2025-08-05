import { useCallback, useRef, useState } from 'react';
import ChipsListItem from '../ChipsListItem/ChipsListItem';
import type { ChipsItem, ChipsItemId } from '../types';

import styles from './ChipsList.module.css';
import { useMultipleRefs } from '../../../hooks/useMultipleRefs';
import { useVisibleItems } from '../../../hooks/useVisibleItems';
import ChipsPopup from '../ChipsPopup/ChipsPopup';
import { VISIBLE_ITEMS_OFFSET } from '../../../utils/constants';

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
    offset: VISIBLE_ITEMS_OFFSET,
  });
  const [isPopupOpen, setPopupOpen] = useState(false);
  const moreButtonRef = useRef<HTMLLIElement>(null);

  const togglePopup = () => {
    setPopupOpen(prev => !prev);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };

  const visibleItems = chipsData.slice(0, visibleCount);
  const hiddenItems = chipsData.slice(visibleCount);

  return (
    <ul ref={containerRef} className={styles.chipsList}>
      {visibleItems.map(item => (
        <ChipsListItem
          ref={setRef(item.id)}
          key={item.id}
          chipsItem={item}
          isSelected={selectedIds.includes(item.id)}
          onClick={() => onSelect(item.id)}
        />
      ))}

      {hiddenItems.length > 0 && (
        <ChipsListItem
          ref={moreButtonRef}
          chipsItem={{ id: 'more', label: '...' }}
          onClick={togglePopup}
          isSelected={isPopupOpen}
        />
      )}

      {isPopupOpen && hiddenItems.length > 0 && (
        <ChipsPopup
          items={hiddenItems}
          selectedIds={selectedIds}
          onSelect={onSelect}
          onClose={closePopup}
          anchorElement={moreButtonRef.current}
          anchorRef={moreButtonRef}
        />
      )}
    </ul>
  );
}

export default ChipsList;
