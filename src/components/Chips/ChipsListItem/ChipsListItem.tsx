import type { ChipsItem } from '../types';
import styles from './ChipsListItem.module.css';

interface Props {
  chipsItem: ChipsItem;
  isSelected?: boolean;
  onClick?: () => void;
}

function ChipsListItem({
  chipsItem,
  isSelected = false,
  onClick = () => {},
}: Props) {
  return (
    <li
      className={`${styles.listItem} ${isSelected ? styles.active : ''}`}
      onClick={onClick}
    >
      {chipsItem.label}
    </li>
  );
}

export default ChipsListItem;
