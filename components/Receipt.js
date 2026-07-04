import styles from "./Receipt.module.css";

export default function Receipt({ order, draggable = false, onDragStart, onClose }) {
  if (!order) return null;

  return (
    <div
      className={`${styles.receipt} ${draggable ? styles.draggable : ""}`}
      draggable={draggable}
      onDragStart={onDragStart}
    >
      {onClose && (
        <button className={styles.closeBtn} onClick={onClose} aria-label="Yopish">
          ✕
        </button>
      )}

      <div className={styles.zigzagTop} />

      <div className={styles.body}>
        <div className={styles.receiptHeader}>
          <h3>BARAKA RESTORAN</h3>
          <p className={styles.tableName}>{order.tableName}</p>
          <p className={styles.date}>
            {order.createdAt
              ? new Date(order.createdAt).toLocaleString("uz-UZ")
              : ""}
          </p>
        </div>

        <div className={styles.divider} />

        <div className={styles.items}>
          {order.items?.map((item) => (
            <div key={item.id} className={styles.itemRow}>
              <span className={styles.itemName}>
                {item.name} <b>×{item.qty}</b>
              </span>
              <span className={styles.itemPrice}>
                {(item.price * item.qty).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className={styles.divider} />

        <div className={styles.totalRow}>
          <span>JAMI</span>
          <span>{order.total?.toLocaleString()} so'm</span>
        </div>

        <p className={styles.thanks}>Xaridingiz uchun rahmat! 🙏</p>

        {draggable && (
          <p className={styles.dragHint}>✋ Ushlab sudrang</p>
        )}
      </div>

      <div className={styles.zigzagBottom} />
    </div>
  );
}
