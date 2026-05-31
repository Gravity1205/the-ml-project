/**
 * HistoryList
 * Renders the last 10 classification results.
 *
 * @param {{ history: Array }} props
 */
export function HistoryList({ history }) {
  if (!history.length) return null;

  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--border-radius-lg)",
      padding: "1.25rem",
    }}>
      <p style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 500 }}>Classification history</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {history.map((h, i) => (
          <div
            key={i}
            style={{
              display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
              background: "var(--color-background-secondary)",
              borderRadius: "var(--border-radius-md)",
            }}
          >
            <span style={{
              fontSize: 11, padding: "2px 8px", borderRadius: 20, fontWeight: 500, flexShrink: 0,
              background: h.label === "spam" ? "#FCEBEB" : "#EAF3DE",
              color:      h.label === "spam" ? "#A32D2D" : "#27500A",
            }}>
              {h.label}
            </span>
            <span style={{
              fontSize: 13, color: "var(--color-text-primary)",
              flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>
              {h.text}
            </span>
            <span style={{ fontSize: 11, color: "var(--color-text-tertiary)", flexShrink: 0 }}>
              {(Math.max(h.spamProb, h.hamProb) * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
