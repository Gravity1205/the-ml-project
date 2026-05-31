import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { COLORS } from "../../constants";

const panel = {
  background: "var(--color-background-primary)",
  border: "0.5px solid var(--color-border-tertiary)",
  borderRadius: "var(--border-radius-lg)",
  padding: "1.25rem",
};

const sectionTitle = { margin: "0 0 1rem", fontWeight: 500, fontSize: 14 };

/**
 * EDATab
 * Exploratory data analysis charts: distribution, message lengths, top words.
 */
export function EDATab({ pieData, lengthData, topSpamWords, topHamWords }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {/* Distribution pie */}
        <div style={panel}>
          <p style={sectionTitle}>Spam vs ham distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS.pieColors[i]} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v} messages`, ""]} />
              <Legend formatter={(v, e) => (
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                  {v} ({e.payload.value})
                </span>
              )} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Message length bar */}
        <div style={panel}>
          <p style={sectionTitle}>Average message length</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={lengthData} barCategoryGap="40%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)" vertical={false} />
              <XAxis dataKey="type" tick={{ fontSize: 11, fill: "#888" }} />
              <YAxis tick={{ fontSize: 11, fill: "#888" }} />
              <Tooltip formatter={(v) => [`${v} chars`, "Avg length"]} />
              <Bar dataKey="avg" fill={COLORS.neutral} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top spam words */}
      <div style={panel}>
        <p style={sectionTitle}>Top words in spam messages</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={topSpamWords} layout="vertical" barCategoryGap="25%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: "#888" }} />
            <YAxis dataKey="word" type="category" tick={{ fontSize: 11, fill: "#888" }} width={60} />
            <Tooltip formatter={(v) => [`${v} occurrences`, ""]} />
            <Bar dataKey="count" fill={COLORS.spam} radius={[0, 3, 3, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top ham words */}
      <div style={panel}>
        <p style={sectionTitle}>Top words in ham messages</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={topHamWords} layout="vertical" barCategoryGap="25%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-tertiary)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: "#888" }} />
            <YAxis dataKey="word" type="category" tick={{ fontSize: 11, fill: "#888" }} width={60} />
            <Tooltip formatter={(v) => [`${v} occurrences`, ""]} />
            <Bar dataKey="count" fill={COLORS.ham} radius={[0, 3, 3, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
