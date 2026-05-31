import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { COLORS, PIPELINE_STEPS } from "../../constants";
import { SPAM_DATASET } from "../../data/dataset";

const panel = {
  background: "var(--color-background-primary)",
  border: "0.5px solid var(--color-border-tertiary)",
  borderRadius: "var(--border-radius-lg)",
  padding: "1.25rem",
};

/**
 * ModelTab
 * Displays performance metrics, confusion matrix, and pipeline summary.
 */
export function ModelTab({ metrics, metricsData, model }) {
  const acc = (metrics.accuracy * 100).toFixed(1);
  const f1  = (metrics.f1        * 100).toFixed(1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* KPI tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px,1fr))", gap: 12 }}>
        {metricsData.map((m) => (
          <div key={m.metric} style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", padding: "1rem" }}>
            <p style={{ margin: "0 0 4px", fontSize: 12, color: "var(--color-text-secondary)" }}>{m.metric}</p>
            <p style={{ margin: 0, fontSize: 26, fontWeight: 500 }}>{m.value}%</p>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div style={panel}>
        <p style={{ margin: "0 0 1rem", fontWeight: 500, fontSize: 14 }}>Performance metrics</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={metricsData} barCategoryGap="40%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)" vertical={false} />
            <XAxis dataKey="metric" tick={{ fontSize: 12, fill: "#888" }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#888" }} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(v) => [`${v}%`, ""]} />
            <Bar dataKey="value" fill={COLORS.neutral} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Confusion matrix */}
      <div style={panel}>
        <p style={{ margin: "0 0 1rem", fontWeight: 500, fontSize: 14 }}>Confusion matrix</p>
        <div style={{ display: "grid", gridTemplateColumns: "80px 1fr 1fr", gridTemplateRows: "auto 1fr 1fr", gap: 4 }}>
          <div />
          {["Predicted spam", "Predicted ham"].map((h) => (
            <div key={h} style={{ textAlign: "center", fontSize: 12, color: "var(--color-text-secondary)", padding: "6px 0", fontWeight: 500 }}>{h}</div>
          ))}
          {[
            { label: "Actual spam", cells: [{ val: metrics.tp, name: "True positive",  bg: "#EAF3DE", numColor: "#27500A", tagColor: "#3B6D11" }, { val: metrics.fn, name: "False negative", bg: "#FCEBEB", numColor: "#791F1F", tagColor: "#A32D2D" }] },
            { label: "Actual ham",  cells: [{ val: metrics.fp, name: "False positive", bg: "#FCEBEB", numColor: "#791F1F", tagColor: "#A32D2D" }, { val: metrics.tn, name: "True negative",  bg: "#EAF3DE", numColor: "#27500A", tagColor: "#3B6D11" }] },
          ].map((row) => ([
            <div key={row.label} style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 8, fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500 }}>{row.label}</div>,
            ...row.cells.map((c) => (
              <div key={c.name} style={{ background: c.bg, borderRadius: "var(--border-radius-md)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.25rem", gap: 4 }}>
                <span style={{ fontSize: 28, fontWeight: 500, color: c.numColor }}>{c.val}</span>
                <span style={{ fontSize: 11, color: c.tagColor }}>{c.name}</span>
              </div>
            )),
          ]))}
        </div>
      </div>

      {/* Pipeline summary */}
      <div style={panel}>
        <p style={{ margin: "0 0 12px", fontWeight: 500, fontSize: 14 }}>Pipeline summary</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {PIPELINE_STEPS.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 12px", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)" }}>
              <i className={`ti ${s.icon}`} style={{ fontSize: 16, color: "var(--color-text-secondary)", marginTop: 2, flexShrink: 0 }} aria-hidden="true" />
              <div>
                <p style={{ margin: "0 0 2px", fontSize: 13, fontWeight: 500 }}>{s.step}</p>
                <p style={{ margin: 0, fontSize: 12, color: "var(--color-text-secondary)" }}>
                  {s.detail(SPAM_DATASET.length, model.vocabSize, acc, f1)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
