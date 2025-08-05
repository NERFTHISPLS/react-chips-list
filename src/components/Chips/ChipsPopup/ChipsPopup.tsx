import { useRef } from 'react';
import type { ChipsItem, ChipsItemId } from '../types';
import styles from './ChipsPopup.module.css';
import { useCloseOnClickOutside } from '../../../hooks/useCloseOnClickOutside';
import { POPUP_Y_OFFSET } from '../../../utils/constants';
import ChipsListItem from '../ChipsListItem/ChipsListItem';
import { useCloseOnEsc } from '../../../hooks/useCloseOnEsc';

interface Props {
  items: ChipsItem[];
  selectedIds?: ChipsItemId[];
  onSelect?: (id: ChipsItemId) => void;
  onClose: () => void;
  anchorElement?: HTMLElement | null;
}

function ChipsPopup({
  items,
  selectedIds = [],
  onSelect = () => {},
  onClose,
  anchorElement = null,
}: Props) {
  const popupRef = useRef<HTMLDivElement>(null);
  useCloseOnClickOutside(popupRef, onClose, true);
  useCloseOnEsc(onClose);

  if (!anchorElement) return null;

  const rect = anchorElement.getBoundingClientRect();

  return (
    <div
      ref={popupRef}
      className={styles.popup}
      style={{
        top: rect.bottom + POPUP_Y_OFFSET,
        left: rect.left,
      }}
    >
      <div className={styles.popupContent}>
        <ul className={styles.popupList}>
          {items.map(item => (
            <ChipsListItem
              key={item.id}
              chipsItem={item}
              isSelected={selectedIds.includes(item.id)}
              onClick={() => {
                onSelect(item.id);
              }}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ChipsPopup;
