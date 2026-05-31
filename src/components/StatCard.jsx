/**
 * StatCard
 * Displays a single numeric KPI with an icon and label.
 *
 * @param {{ icon: string, value: number|string, label: string }} props
 */
export function StatCard({ icon, value, label }) {
  return (
    <div style={{
      background: "var(--color-background-secondary)",
      borderRadius: "var(--border-radius-md)",
      padding: "1rem",
      display: "flex",
      flexDirection: "column",
      gap: 4,
    }}>
      <i className={`ti ${icon}`} style={{ fontSize: 18, color: "var(--color-text-secondary)" }} aria-hidden="true" />
      <span style={{ fontSize: 22, fontWeight: 500 }}>{value}</span>
      <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{label}</span>
    </div>
  );
}
