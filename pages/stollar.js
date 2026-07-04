import { useEffect, useState, useCallback } from "react";
import { getOrders, updateOrder } from "../lib/api";
import TableCard from "../components/TableCard";
import Receipt from "../components/Receipt";
import styles from "./stollar.module.css";

const TABLES = [1, 2, 3, 4, 5, 6].map((id) => ({ id, name: `${id}-stol` }));

export default function Stollar() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await getOrders();
      setOrders(data.filter((o) => o.status === "active"));
      setError("");
    } catch (e) {
      console.error(e);
      setError("Ma'lumotlarni yuklashda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [load]);

  const getOrderForTable = (tableId) =>
    orders.find((o) => Number(o.tableId) === Number(tableId));

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragOver(false);
    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;
    const order = orders.find((o) => String(o.id) === String(id));
    if (!order) return;

    setFinishing(true);
    try {
      await updateOrder(order.id, {
        ...order,
        status: "arxiv",
        finishedAt: new Date().toISOString(),
      });
      setSelected(null);
      await load();
    } catch (e) {
      console.error(e);
      alert("Chekni yakunlashda xatolik yuz berdi.");
    } finally {
      setFinishing(false);
    }
  };

  return (
    <div className="page-fade">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>🍽️ Stollar</h1>
        <p className={styles.subtitle}>
          Buyurtma bo'lgan stol ustiga bosing va chekni ko'ring
        </p>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {loading ? (
        <p className={styles.loading}>Yuklanmoqda...</p>
      ) : (
        <div className={styles.hall}>
          {TABLES.map((t) => (
            <TableCard
              key={t.id}
              table={t}
              order={getOrderForTable(t.id)}
              onClick={() => {
                const o = getOrderForTable(t.id);
                if (o) setSelected(o);
              }}
            />
          ))}
        </div>
      )}

      {selected && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelected(null)}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <Receipt
              order={selected}
              draggable
              onClose={() => setSelected(null)}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", String(selected.id));
              }}
            />

            <div
              className={`${styles.dropzone} ${
                dragOver ? styles.dropzoneActive : ""
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {finishing
                ? "⏳ Yakunlanmoqda..."
                : "🗑️ Chekni shu yerga sudrab tashlang — buyurtma yakunlanadi va Arxivga tushadi"}
            </div>

            <p className={styles.hint}>
              💡 Chekni sichqoncha bilan ushlab, pastdagi maydonga sudrab
              olib boring
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
