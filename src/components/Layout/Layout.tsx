import { NavLink } from "react-router-dom";
import styles from "./Layout.module.css";

const NAV_ITEMS = [
  {
    section: "Learn",
    items: [
      { to: "/", label: "AI Tutor", icon: "💬" },
      { to: "/quiz", label: "Risk Quiz", icon: "📋" },
    ],
  },
  {
    section: "Tools",
    items: [
      { to: "/simulator", label: "SIP Simulator", icon: "📈" },
      { to: "/glossary", label: "Glossary", icon: "📖" },
    ],
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <span className={styles.logoText}>InvestIQ</span>
          <span className={styles.logoTag}>Your investing guide</span>
        </div>

        {NAV_ITEMS.map((section) => (
          <div key={section.section}>
            <p className={styles.sectionLabel}>{section.section}</p>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ""}`
                }
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}

        <div className={styles.sidebarFooter}>
          <p className={styles.footerText}>
            For educational purposes only. Not financial advice.
          </p>
        </div>
      </aside>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
