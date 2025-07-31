import { forwardRef } from 'react';
import type { ChipsItem } from '../types';
import styles from './ChipsListItem.module.css';

interface Props {
  chipsItem: ChipsItem;
  isSelected?: boolean;
  onClick?: () => void;
}

const ChipsListItem = forwardRef<HTMLLIElement, Props>(
  ({ chipsItem, isSelected = false, onClick = () => {} }, ref) => {
    return (
      <li
        ref={ref}
        className={`${styles.listItem} ${isSelected ? styles.active : ''}`}
        onClick={onClick}
      >
        {chipsItem.label}
      </li>
    );
  }
);

export default ChipsListItem;
