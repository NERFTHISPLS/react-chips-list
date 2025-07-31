import styles from './ChipsListItem.module.css';

function ChipsListItem() {
  return (
    <>
      <li className={styles.listItem}>Item 1</li>
      <li className={styles.listItem}>Item 2</li>
      <li className={styles.listItem}>Item 3</li>
      <li className={styles.listItem}>Item 4</li>
      <li className={styles.listItem}>Item 5</li>
      <li className={styles.listItem}>Item 6</li>
      <li className={styles.listItem}>Item 7</li>
    </>
  );
}

export default ChipsListItem;
