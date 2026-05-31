/** Chart colour palette */
export const COLORS = {
  spam: "#E24B4A",
  ham: "#1D9E75",
  neutral: "#378ADD",
  pieColors: ["#E24B4A", "#1D9E75"],
};

/** Tab definitions */
export const TABS = [
  { id: "classify", label: "Classifier",     icon: "ti-brain" },
  { id: "eda",      label: "EDA",            icon: "ti-chart-bar" },
  { id: "model",    label: "Model metrics",  icon: "ti-chart-dots" },
  { id: "about",    label: "About",          icon: "ti-info-circle" },
];

/** Quick-try sample messages shown below the textarea */
export const SAMPLE_MESSAGES = [
  "Congratulations! You have won a £1000 prize. Call 09061743810 to claim.",
  "Hey, are you free for lunch tomorrow? Let me know!",
  "FREE msg: You have been selected for a cash reward. Text CLAIM to 87070.",
  "The meeting has been rescheduled to 3pm. Please confirm attendance.",
];

/** Static project metadata (About tab) */
export const PROJECT_INFO = [
  ["Course",       "CSM355 — Machine Learning"],
  ["Student",      "Garvit Jain"],
  ["Registration", "12312826"],
  ["Section",      "K23UP"],
  ["University",   "Lovely Professional University"],
  ["Supervisor",   "Hritwiz Yash"],
];

/** Tech stack badges (About tab) */
export const TECH_STACK = [
  "Python","Scikit-learn","NLTK","Pandas","NumPy",
  "Matplotlib","Seaborn","Naive Bayes","TF-IDF",
  "Bag of Words","Jupyter Notebook","Google Colab",
];

/** ML pipeline steps (Model tab) */
export const PIPELINE_STEPS = [
  { icon: "ti-database",  step: "1. Data collection",    detail: (samples) => `${samples} SMS messages labeled (spam/ham)` },
  { icon: "ti-filter",    step: "2. Text preprocessing", detail: () => "Lowercase, remove punctuation, stopword removal, tokenization" },
  { icon: "ti-text-size", step: "3. Feature extraction", detail: (_s, vocab) => `Bag-of-Words vocabulary: ${vocab} unique tokens` },
  { icon: "ti-brain",     step: "4. Model training",     detail: () => "Multinomial Naive Bayes with Laplace smoothing (α=1)" },
  { icon: "ti-chart-bar", step: "5. Evaluation",         detail: (_s, _v, acc, f1) => `Accuracy ${acc}%, F1 ${f1}%` },
];
