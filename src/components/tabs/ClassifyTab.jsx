import { SPAM_DATASET } from "../../data/dataset";
import { SAMPLE_MESSAGES } from "../../constants";
import { StatCard }    from "../StatCard";
import { ResultCard }  from "../ResultCard";
import { HistoryList } from "../HistoryList";

/**
 * ClassifyTab
 * Main classifier interface: stats, textarea input, result, history.
 */
export function ClassifyTab({
  model, spamCount, hamCount,
  inputText, setInputText,
  result, history, isAnalyzing,
  handleClassify, handleClear,
  currentTokens,
}) {
  const stats = [
    { label: "Training samples", value: SPAM_DATASET.length, icon: "ti-database" },
    { label: "Spam messages",    value: spamCount,           icon: "ti-ban"      },
    { label: "Ham messages",     value: hamCount,            icon: "ti-check"    },
    { label: "Vocabulary size",  value: model.vocabSize,     icon: "ti-book"     },
  ];

  return (
    <div>
      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px,1fr))", gap: 12, marginBottom: "1.5rem" }}>
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Input panel */}
      <div style={{
        background: "var(--color-background-primary)",
        border: "0.5px solid var(--color-border-tertiary)",
        borderRadius: "var(--border-radius-lg)",
        padding: "1.25rem",
        marginBottom: "1rem",
      }}>
        <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 8px" }}>Enter a message to classify</p>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste an SMS message here..."
          style={{
            width: "100%", minHeight: 80, resize: "vertical", fontSize: 14,
            padding: "10px 12px", borderRadius: "var(--border-radius-md)",
            border: "0.5px solid var(--color-border-secondary)",
            background: "var(--color-background-secondary)",
            color: "var(--color-text-primary)", fontFamily: "var(--font-sans)",
            boxSizing: "border-box",
          }}
        />
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          <button
            onClick={handleClassify}
            disabled={isAnalyzing || !inputText.trim()}
            style={{
              padding: "9px 20px", borderRadius: "var(--border-radius-md)", fontSize: 13,
              fontWeight: 500, background: "var(--color-background-primary)",
              border: "0.5px solid var(--color-border-secondary)",
              color: "var(--color-text-primary)", cursor: "pointer",
            }}
          >
            <i className="ti ti-player-play" style={{ fontSize: 14, marginRight: 6 }} aria-hidden="true" />
            {isAnalyzing ? "Analyzing…" : "Classify message"}
          </button>
          <button
            onClick={handleClear}
            style={{
              padding: "9px 14px", borderRadius: "var(--border-radius-md)", fontSize: 13,
              background: "transparent", border: "0.5px solid var(--color-border-tertiary)",
              color: "var(--color-text-secondary)", cursor: "pointer",
            }}
          >
            <i className="ti ti-trash" style={{ fontSize: 14 }} aria-hidden="true" />
          </button>
        </div>

        {/* Sample messages */}
        <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: "var(--color-text-tertiary)", alignSelf: "center" }}>Try:</span>
          {SAMPLE_MESSAGES.map((m, i) => (
            <button
              key={i}
              onClick={() => { setInputText(m); }}
              style={{
                fontSize: 11, padding: "4px 10px", borderRadius: 20,
                border: "0.5px solid var(--color-border-tertiary)",
                background: "transparent", color: "var(--color-text-secondary)",
                cursor: "pointer", maxWidth: 160,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}
            >
              {m.slice(0, 28)}…
            </button>
          ))}
        </div>
      </div>

      {result && <ResultCard result={result} tokens={currentTokens} />}
      <HistoryList history={history} />
    </div>
  );
}
