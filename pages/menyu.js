import { useState } from "react";
import { MENU, CATEGORIES } from "../lib/menuData";
import { getOrders, createOrder, updateOrder } from "../lib/api";
import styles from "./menyu.module.css";

const TABLES = [1, 2, 3, 4, 5, 6];

export default function Menyu() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [selectedTable, setSelectedTable] = useState(1);
  const [cart, setCart] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  };

  const decreaseCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (!existing) return prev;
      if (existing.qty <= 1) return prev.filter((p) => p.id !== item.id);
      return prev.map((p) =>
        p.id === item.id ? { ...p, qty: p.qty - 1 } : p
      );
    });
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handleSubmit = async () => {
    if (cart.length === 0) return;
    setSubmitting(true);
    setMessage("");
    try {
      const orders = await getOrders();
      const existing = orders.find(
        (o) => o.status === "active" && Number(o.tableId) === Number(selectedTable)
      );

      if (existing) {
        const mergedMap = new Map();
        (existing.items || []).forEach((i) => mergedMap.set(i.id, { ...i }));
        cart.forEach((i) => {
          if (mergedMap.has(i.id)) {
            const cur = mergedMap.get(i.id);
            mergedMap.set(i.id, { ...cur, qty: cur.qty + i.qty });
          } else {
            mergedMap.set(i.id, { ...i });
          }
        });
        const mergedItems = Array.from(mergedMap.values());
        const newTotal = mergedItems.reduce((s, i) => s + i.price * i.qty, 0);
        await updateOrder(existing.id, {
          ...existing,
          items: mergedItems,
          total: newTotal,
        });
      } else {
        await createOrder({
          tableId: selectedTable,
          tableName: `${selectedTable}-stol`,
          items: cart,
          total,
          status: "active",
          createdAt: new Date().toISOString(),
          finishedAt: null,
        });
      }

      setCart([]);
      setMessage(`✅ Buyurtma ${selectedTable}-stolga yuborildi!`);
      setTimeout(() => setMessage(""), 3500);
    } catch (e) {
      console.error(e);
      setMessage("❌ Xatolik yuz berdi, qayta urinib ko'ring.");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredItems = MENU.filter((i) => i.category === activeCategory);

  return (
    <div className="page-fade">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>📖 Menyu</h1>
        <p className={styles.subtitle}>
          Stolni tanlang, taom va ichimliklarni qo'shing
        </p>
      </div>

      <div className={styles.tableSelector}>
        <span className={styles.selectorLabel}>Stol tanlang:</span>
        <div className={styles.tableButtons}>
          {TABLES.map((t) => (
            <button
              key={t}
              className={`${styles.tableBtn} ${
                selectedTable === t ? styles.tableBtnActive : ""
              }`}
              onClick={() => setSelectedTable(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.categories}>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`${styles.categoryBtn} ${
              activeCategory === c.id ? styles.categoryActive : ""
            }`}
            onClick={() => setActiveCategory(c.id)}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      <div className={styles.layout}>
        <div className={styles.grid}>
          {filteredItems.map((item) => {
            const inCart = cart.find((c) => c.id === item.id);
            return (
              <div key={item.id} className={styles.card}>
                <div className={styles.cardEmoji}>{item.emoji}</div>
                <h3 className={styles.cardName}>{item.name}</h3>
                <p className={styles.price}>{item.price.toLocaleString()} so'm</p>
                {inCart ? (
                  <div className={styles.qtyControl}>
                    <button onClick={() => decreaseCart(item)}>−</button>
                    <span>{inCart.qty}</span>
                    <button onClick={() => addToCart(item)}>+</button>
                  </div>
                ) : (
                  <button
                    className={styles.addBtn}
                    onClick={() => addToCart(item)}
                  >
                    + Qo'shish
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.cart}>
          <h2 className={styles.cartTitle}>
            🧾 Buyurtma — {selectedTable}-stol
          </h2>
          {cart.length === 0 ? (
            <p className={styles.emptyCart}>Hali hech narsa tanlanmagan</p>
          ) : (
            <div className={styles.cartItems}>
              {cart.map((i) => (
                <div key={i.id} className={styles.cartRow}>
                  <span>
                    {i.name} <b>×{i.qty}</b>
                  </span>
                  <span>{(i.price * i.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
          <div className={styles.cartTotal}>
            <span>Jami:</span>
            <span>{total.toLocaleString()} so'm</span>
          </div>
          <button
            className={styles.submitBtn}
            disabled={cart.length === 0 || submitting}
            onClick={handleSubmit}
          >
            {submitting ? "Yuborilmoqda..." : "Buyurtmani stolga yuborish"}
          </button>
          {message && <p className={styles.message}>{message}</p>}
        </div>
      </div>
    </div>
  );
}
