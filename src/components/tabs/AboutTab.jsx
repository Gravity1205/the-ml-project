import { PROJECT_INFO, TECH_STACK } from "../../constants";

const panel = {
  background: "var(--color-background-primary)",
  border: "0.5px solid var(--color-border-tertiary)",
  borderRadius: "var(--border-radius-lg)",
  padding: "1.25rem",
};

const FUTURE_SCOPE = [
  "Integration with real-time SMS filtering apps",
  "Deep learning models — LSTM or Transformers",
  "Multilingual spam detection",
  "Deployment via Flask or Streamlit",
  "Advanced GenAI for semantic understanding",
];

/**
 * AboutTab
 * Project metadata, tech stack, algorithm explanation, and future scope.
 */
export function AboutTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {/* Project info */}
      <div style={panel}>
        <p style={{ margin: "0 0 10px", fontWeight: 500, fontSize: 14 }}>Project info</p>
        {PROJECT_INFO.map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "0.5px solid var(--color-border-tertiary)", fontSize: 13 }}>
            <span style={{ color: "var(--color-text-secondary)" }}>{k}</span>
            <span style={{ fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div style={panel}>
        <p style={{ margin: "0 0 10px", fontWeight: 500, fontSize: 14 }}>Tech stack</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {TECH_STACK.map((t) => (
            <span key={t} style={{ fontSize: 12, padding: "4px 10px", borderRadius: 20, background: "#E6F1FB", color: "#0C447C", border: "0.5px solid #B5D4F4" }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Algorithm explanation */}
      <div style={panel}>
        <p style={{ margin: "0 0 10px", fontWeight: 500, fontSize: 14 }}>How Naive Bayes works</p>
        <p style={{ margin: "0 0 8px", fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
          Naive Bayes classifies a message by computing the probability of it being spam vs. ham given the words it contains, using Bayes' theorem:
        </p>
        <div style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", padding: "0.75rem 1rem", fontSize: 13, fontFamily: "var(--font-mono)", color: "var(--color-text-primary)", margin: "0 0 8px" }}>
          P(spam | words) ∝ P(spam) × ∏ P(word | spam)
        </div>
        <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
          Laplace smoothing (add-1) is applied to handle unseen words. Log probabilities prevent numerical underflow. The class with the higher posterior probability wins.
        </p>
      </div>

      {/* Future scope */}
      <div style={panel}>
        <p style={{ margin: "0 0 10px", fontWeight: 500, fontSize: 14 }}>Future scope</p>
        {FUTURE_SCOPE.map((f, i) => (
          <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "6px 0", fontSize: 13, color: "var(--color-text-secondary)" }}>
            <i className="ti ti-arrow-right" style={{ fontSize: 14, color: "var(--color-text-tertiary)", marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}
