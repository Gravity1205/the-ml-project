import { TABS } from "../constants";

/**
 * TabBar
 * Renders the top navigation tabs.
 *
 * @param {{ activeTab: string, onTabChange: (id: string) => void }} props
 */
export function TabBar({ activeTab, onTabChange }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: "1.5rem", flexWrap: "wrap" }}>
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => onTabChange(t.id)}
          style={{
            padding: "8px 16px",
            borderRadius: "var(--border-radius-md)",
            fontSize: 13,
            fontWeight: activeTab === t.id ? 500 : 400,
            background: activeTab === t.id ? "var(--color-background-secondary)" : "transparent",
            border: activeTab === t.id
              ? "0.5px solid var(--color-border-primary)"
              : "0.5px solid var(--color-border-tertiary)",
            color: "var(--color-text-primary)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <i className={`ti ${t.icon}`} style={{ fontSize: 15 }} aria-hidden="true" />
          {t.label}
        </button>
      ))}
    </div>
  );
}
