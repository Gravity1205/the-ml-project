import { useState } from "react";
import { SPAM_DATASET } from "../data/dataset";
import { trainNaiveBayes, classify, computeMetrics } from "../ml/naiveBayes";
import { tokenize, getTopWords } from "../ml/nlp";

const ANALYSIS_DELAY_MS = 600;

/**
 * useSpamClassifier
 *
 * Encapsulates all model state and classifier logic.
 * Exposes derived data ready for use in UI components.
 */
export function useSpamClassifier() {
  // ─── Model (trained once on mount) ────────────────────────────────────────
  const [model]   = useState(() => trainNaiveBayes(SPAM_DATASET));
  const [metrics] = useState(() => computeMetrics(trainNaiveBayes(SPAM_DATASET), SPAM_DATASET));

  // ─── Classifier UI state ──────────────────────────────────────────────────
  const [inputText,   setInputText]   = useState("");
  const [result,      setResult]      = useState(null);
  const [history,     setHistory]     = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // ─── Actions ──────────────────────────────────────────────────────────────
  const handleClassify = () => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const res = classify(model, inputText);
      setResult(res);
      setHistory((prev) => [
        { text: inputText, ...res, time: new Date().toLocaleTimeString() },
        ...prev.slice(0, 9),
      ]);
      setIsAnalyzing(false);
    }, ANALYSIS_DELAY_MS);
  };

  const handleClear = () => {
    setInputText("");
    setResult(null);
  };

  // ─── Derived / chart data ─────────────────────────────────────────────────
  const spamDocs = SPAM_DATASET.filter((d) => d.label === "spam");
  const hamDocs  = SPAM_DATASET.filter((d) => d.label === "ham");
  const spamCount = spamDocs.length;
  const hamCount  = hamDocs.length;

  const pieData = [
    { name: "Spam", value: spamCount },
    { name: "Ham",  value: hamCount  },
  ];

  const msgLengths = {
    spamAvg: Math.round(spamDocs.reduce((s, d) => s + d.text.length, 0) / spamCount),
    hamAvg:  Math.round(hamDocs.reduce((s, d)  => s + d.text.length, 0) / hamCount),
  };

  const lengthData = [
    { type: "Spam messages", avg: msgLengths.spamAvg },
    { type: "Ham messages",  avg: msgLengths.hamAvg  },
  ];

  const metricsData = [
    { metric: "Accuracy",  value: parseFloat((metrics.accuracy  * 100).toFixed(1)) },
    { metric: "Precision", value: parseFloat((metrics.precision * 100).toFixed(1)) },
    { metric: "Recall",    value: parseFloat((metrics.recall    * 100).toFixed(1)) },
    { metric: "F1-Score",  value: parseFloat((metrics.f1        * 100).toFixed(1)) },
  ];

  const topSpamWords = getTopWords(model.spamWordCount, 12);
  const topHamWords  = getTopWords(model.hamWordCount,  12);

  const currentTokens = result ? tokenize(inputText) : [];

  return {
    // model
    model,
    metrics,
    // classifier state
    inputText, setInputText,
    result,
    history,
    isAnalyzing,
    handleClassify,
    handleClear,
    currentTokens,
    // dataset stats
    spamCount,
    hamCount,
    // chart-ready data
    pieData,
    lengthData,
    metricsData,
    topSpamWords,
    topHamWords,
  };
}
