import { useEffect, useState, useCallback } from "react";
import { getOrders } from "../lib/api";
import Receipt from "../components/Receipt";
import styles from "./arxiv.module.css";

const OY_NOMLARI = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr",
];

function dayKey(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function monthKey(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatDay(key) {
  const [y, m, d] = key.split("-");
  return `${d}.${m}.${y}`;
}

function formatMonth(key) {
  const [y, m] = key.split("-");
  return `${OY_NOMLARI[Number(m) - 1]} ${y}`;
}

export default function Arxiv() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await getOrders();
      setOrders(
        data
          .filter((o) => o.status === "arxiv")
          .sort(
            (a, b) =>
              new Date(b.finishedAt || b.createdAt) -
              new Date(a.finishedAt || a.createdAt)
          )
      );
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Har kun va har oy bo'yicha guruhlash — har bir kun 0 dan boshlab hisoblanadi
  const dailyMap = {};
  const monthlyMap = {};

  orders.forEach((o) => {
    const src = o.finishedAt || o.createdAt;
    if (!src) return;
    const dKey = dayKey(src);
    const mKey = monthKey(src);

    if (!dailyMap[dKey]) dailyMap[dKey] = { total: 0, count: 0, orders: [] };
    dailyMap[dKey].total += o.total || 0;
    dailyMap[dKey].count += 1;
    dailyMap[dKey].orders.push(o);

    if (!monthlyMap[mKey]) monthlyMap[mKey] = { total: 0, count: 0 };
    monthlyMap[mKey].total += o.total || 0;
    monthlyMap[mKey].count += 1;
  });

  const dailyList = Object.entries(dailyMap)
    .map(([key, val]) => ({ key, ...val }))
    .sort((a, b) => b.key.localeCompare(a.key));

  const monthlyList = Object.entries(monthlyMap)
    .map(([key, val]) => ({ key, ...val }))
    .sort((a, b) => b.key.localeCompare(a.key));

  const now = new Date();
  const todayKey = dayKey(now.toISOString());
  const currentMonthKey = monthKey(now.toISOString());

  const todayTotal = dailyMap[todayKey]?.total || 0;
  const monthTotal = monthlyMap[currentMonthKey]?.total || 0;
  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);

  return (
    <div className="page-fade">
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>🗄️ Arxiv</h1>
        <p className={styles.subtitle}>
          Yakunlangan buyurtmalar va daromad hisoboti
        </p>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>
            {todayTotal.toLocaleString()}
          </span>
          <p className={styles.statLabel}>Bugungi tushum (so'm)</p>
        </div>
        <div className={`${styles.statCard} ${styles.statCardGold}`}>
          <span className={styles.statValue}>
            {monthTotal.toLocaleString()}
          </span>
          <p className={styles.statLabel}>
            {formatMonth(currentMonthKey)} oyi tushumi (so'm)
          </p>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{orders.length}</span>
          <p className={styles.statLabel}>Jami yakunlangan chek</p>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>
            {totalRevenue.toLocaleString()}
          </span>
          <p className={styles.statLabel}>Umumiy tushum (so'm)</p>
        </div>
      </div>

      {loading ? (
        <p className={styles.loading}>Yuklanmoqda...</p>
      ) : orders.length === 0 ? (
        <p className={styles.empty}>Arxiv hozircha bo'sh</p>
      ) : (
        <>
          <div className={styles.reportSection}>
            <h2 className={styles.sectionTitle}>📅 Kunlik hisobot</h2>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Sana</th>
                    <th>Cheklar soni</th>
                    <th>Jami tushum</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyList.map((d) => (
                    <tr
                      key={d.key}
                      className={d.key === todayKey ? styles.todayRow : ""}
                    >
                      <td>
                        {formatDay(d.key)}{" "}
                        {d.key === todayKey && (
                          <span className={styles.todayTag}>Bugun</span>
                        )}
                      </td>
                      <td>{d.count}</td>
                      <td className={styles.tableTotal}>
                        {d.total.toLocaleString()} so'm
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.reportSection}>
            <h2 className={styles.sectionTitle}>📆 Oylik hisobot</h2>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Oy</th>
                    <th>Cheklar soni</th>
                    <th>Jami tushum</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyList.map((m) => (
                    <tr
                      key={m.key}
                      className={
                        m.key === currentMonthKey ? styles.todayRow : ""
                      }
                    >
                      <td>
                        {formatMonth(m.key)}{" "}
                        {m.key === currentMonthKey && (
                          <span className={styles.todayTag}>Joriy oy</span>
                        )}
                      </td>
                      <td>{m.count}</td>
                      <td className={styles.tableTotal}>
                        {m.total.toLocaleString()} so'm
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.reportSection}>
            <h2 className={styles.sectionTitle}>🧾 Barcha cheklar</h2>
            {dailyList.map((d) => (
              <div key={d.key} className={styles.dayGroup}>
                <div className={styles.dayGroupHeader}>
                  <span>{formatDay(d.key)}</span>
                  <span className={styles.dayGroupTotal}>
                    {d.count} ta chek — {d.total.toLocaleString()} so'm
                  </span>
                </div>
                <div className={styles.grid}>
                  {d.orders.map((o) => (
                    <div key={o.id} className={styles.receiptWrap}>
                      <Receipt order={o} />
                      {o.finishedAt && (
                        <p className={styles.finishedAt}>
                          Yakunlangan:{" "}
                          {new Date(o.finishedAt).toLocaleString("uz-UZ")}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
