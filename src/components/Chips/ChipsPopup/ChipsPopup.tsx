import { useEffect, useRef } from 'react';
import type { ChipsItem, ChipsItemId } from '../types';
import styles from './ChipsPopup.module.css';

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
  anchorElement,
}: Props) {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node) &&
        anchorElement &&
        !anchorElement.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose, anchorElement]);

  if (!anchorElement) return null;

  const rect = anchorElement.getBoundingClientRect();

  return (
    <div
      ref={popupRef}
      className={styles.popup}
      style={{
        position: 'fixed',
        top: rect.bottom + 8,
        left: rect.left,
        zIndex: 1000,
      }}
    >
      <div className={styles.popupContent}>
        {items.map((item) => (
          <button
            key={item.id}
            className={`${styles.popupItem} ${
              selectedIds.includes(item.id) ? styles.active : ''
            }`}
            onClick={() => {
              onSelect(item.id);
              onClose();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ChipsPopup; 