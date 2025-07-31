import ChipsListItem from '../ChipsListItem/ChipsListItem';

import styles from './ChipsList.module.css';

function ChipsList() {
  return (
    <ul className={styles.chipsList}>
      <ChipsListItem />
    </ul>
  );
}

export default ChipsList;
