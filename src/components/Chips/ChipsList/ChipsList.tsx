import ChipsListItem from '../ChipsListItem/ChipsListItem';
import type { ChipsItem } from '../types';

import styles from './ChipsList.module.css';

interface Props {
  chipsData: ChipsItem[];
}

function ChipsList({ chipsData }: Props) {
  return (
    <ul className={styles.chipsList}>
      {chipsData.map(item => (
        <ChipsListItem key={item.id} chipsItem={item} />
      ))}
    </ul>
  );
}

export default ChipsList;
