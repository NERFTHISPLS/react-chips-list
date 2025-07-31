import type { ChipsItem } from '../types';
import styles from './ChipsListItem.module.css';

interface Props {
  chipsItem: ChipsItem;
}

function ChipsListItem({ chipsItem }: Props) {
  return <li className={styles.listItem}>{chipsItem.label}</li>;
}

export default ChipsListItem;
