import ChipsListItem from '../ChipsListItem/ChipsListItem';
import type { ChipsItem, ChipsItemId } from '../types';

import styles from './ChipsList.module.css';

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
  return (
    <ul className={styles.chipsList}>
      {chipsData.map(item => (
        <ChipsListItem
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
