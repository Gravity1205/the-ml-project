/**
 * ResultCard
 * Displays the classifier output: verdict, confidence, probability bars,
 * and the extracted tokens.
 *
 * @param {{ result: object, tokens: string[] }} props
 */
export function ResultCard({ result, tokens }) {
  const isSpam     = result.label === "spam";
  const borderColor = isSpam ? "#E24B4A" : "#1D9E75";
  const confidence  = (Math.max(result.spamProb, result.hamProb) * 100).toFixed(1);

  const bars = [
    { label: "Spam probability", value: result.spamProb, color: "#E24B4A", bg: "#FCEBEB", textColor: "#791F1F" },
    { label: "Ham probability",  value: result.hamProb,  color: "#1D9E75", bg: "#EAF3DE", textColor: "#27500A" },
  ];

  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: `2px solid ${borderColor}`,
      borderRadius: "var(--border-radius-lg)",
      padding: "1.25rem",
      marginBottom: "1rem",
    }}>
      {/* Verdict header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: "var(--border-radius-md)",
          background: isSpam ? "#FCEBEB" : "#EAF3DE",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <i
            className={`ti ${isSpam ? "ti-ban" : "ti-shield-check"}`}
            style={{ fontSize: 22, color: isSpam ? "#A32D2D" : "#27500A" }}
            aria-hidden="true"
          />
        </div>
        <div>
          <p style={{ margin: 0, fontWeight: 500, fontSize: 16 }}>
            {isSpam ? "Spam detected" : "Legitimate message (ham)"}
          </p>
          <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-secondary)" }}>
            Confidence: {confidence}%
          </p>
        </div>
      </div>

      {/* Probability bars */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {bars.map((p) => (
          <div key={p.label} style={{ background: p.bg, borderRadius: "var(--border-radius-md)", padding: "0.75rem 1rem" }}>
            <p style={{ margin: "0 0 6px", fontSize: 12, color: p.textColor }}>{p.label}</p>
            <p style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 500, color: p.textColor }}>
              {(p.value * 100).toFixed(1)}%
            </p>
            <div style={{ height: 6, background: "rgba(0,0,0,0.08)", borderRadius: 3 }}>
              <div style={{ height: "100%", width: `${(p.value * 100).toFixed(1)}%`, background: p.color, borderRadius: 3 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Extracted tokens */}
      <div style={{ marginTop: 12, padding: "0.75rem", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)" }}>
        <p style={{ margin: "0 0 6px", fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 500 }}>
          Tokens extracted
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {tokens.map((w, i) => (
            <span
              key={i}
              style={{
                fontSize: 11, padding: "3px 8px", borderRadius: 20,
                background: "var(--color-background-primary)",
                border: "0.5px solid var(--color-border-tertiary)",
                color: "var(--color-text-secondary)",
              }}
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
