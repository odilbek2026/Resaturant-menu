import { useEffect, useState, useCallback } from "react";
import { getOrders, updateOrder } from "../lib/api";
import Receipt from "../components/Receipt";
import styles from "./aktiv.module.css";

export default function Aktiv() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await getOrders();
      setOrders(
        data
          .filter((o) => o.status === "active")
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      );
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [load]);

  const finish = async (order) => {
    if (!confirm(`${order.tableName} uchun chekni yakunlaysizmi?`)) return;
    try {
      await updateOrder(order.id, {
        ...order,
        status: "arxiv",
        finishedAt: new Date().toISOString(),
      });
      load();
    } catch (e) {
      console.error(e);
      alert("Xatolik yuz berdi.");
    }
  };

  return (
    <div className="page-fade">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>🧾 Faol buyurtmalar</h1>
        <p className={styles.subtitle}>
          Hozirda ochiq bo'lgan barcha cheklar
        </p>
      </div>

      {loading ? (
        <p className={styles.loading}>Yuklanmoqda...</p>
      ) : orders.length === 0 ? (
        <p className={styles.empty}>Hozircha faol buyurtmalar yo'q</p>
      ) : (
        <div className={styles.grid}>
          {orders.map((o) => (
            <div key={o.id} className={styles.receiptWrap}>
              <Receipt order={o} />
              <button className={styles.finishBtn} onClick={() => finish(o)}>
                ✅ Yakunlash
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
