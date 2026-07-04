import styles from "./TableCard.module.css";

export default function TableCard({ table, order, onClick }) {
  const occupied = !!order;

  return (
    <div
      className={styles.tableWrap}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <span className={`${styles.chair} ${styles.chairTop}`} />
      <span className={`${styles.chair} ${styles.chairBottom}`} />
      <span className={`${styles.chair} ${styles.chairLeft}`} />
      <span className={`${styles.chair} ${styles.chairRight}`} />

      <div
        className={`${styles.table} ${
          occupied ? styles.occupied : styles.free
        }`}
      >
        <span className={styles.tableIcon}>🍽️</span>
        <span className={styles.tableNumber}>{table.id}-stol</span>
        <span
          className={`${styles.badge} ${
            occupied ? styles.badgeBusy : styles.badgeFree
          }`}
        >
          {occupied ? "Band" : "Bo'sh"}
        </span>
        {occupied && (
          <span className={styles.total}>
            {order.total.toLocaleString()} so'm
          </span>
        )}
      </div>
    </div>
  );
}
