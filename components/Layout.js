import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./Layout.module.css";

const LINKS = [
  { href: "/stollar", label: "Stollar", icon: "🍽️" },
  { href: "/menyu", label: "Menyu", icon: "📖" },
  { href: "/aktiv", label: "Aktiv", icon: "🧾" },
  { href: "/arxiv", label: "Arxiv", icon: "🗄️" },
];

export default function Layout({ children }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      <button
        className={styles.hamburger}
        onClick={() => setOpen(true)}
        aria-label="Menyuni ochish"
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)} />
      )}

      <aside
        className={`${styles.sidebar} ${open ? styles.sidebarOpen : ""}`}
      >
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🍴</span>
          <div className={styles.logoTextWrap}>
            <div className={styles.logoText}>Baraka</div>
            <div className={styles.logoSub}>Restaurant</div>
          </div>
          <button
            className={styles.closeBtn}
            onClick={() => setOpen(false)}
            aria-label="Yopish"
          >
            ✕
          </button>
        </div>

        <nav className={styles.nav}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.navLink} ${
                router.pathname === l.href ? styles.active : ""
              }`}
              onClick={() => setOpen(false)}
            >
              <span className={styles.navIcon}>{l.icon}</span>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          © {new Date().getFullYear()} Baraka Restaurant
        </div>
      </aside>

      <div className={styles.content}>
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
