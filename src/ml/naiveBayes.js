import { tokenize } from "./nlp";

/**
 * Train a Multinomial Naive Bayes model on labeled SMS data.
 *
 * @param {{ text: string, label: "spam"|"ham" }[]} data - Labeled dataset
 * @returns {NaiveBayesModel} Trained model parameters
 *
 * @typedef {Object} NaiveBayesModel
 * @property {number}              pSpam          - Prior probability of spam
 * @property {number}              pHam           - Prior probability of ham
 * @property {Record<string,number>} spamWordCount - Word counts in spam messages
 * @property {Record<string,number>} hamWordCount  - Word counts in ham messages
 * @property {number}              totalSpamWords - Total tokens in spam corpus
 * @property {number}              totalHamWords  - Total tokens in ham corpus
 * @property {number}              vocabSize      - Size of the combined vocabulary
 */
export function trainNaiveBayes(data) {
  const spamDocs = data.filter((d) => d.label === "spam");
  const hamDocs  = data.filter((d) => d.label === "ham");

  const pSpam = spamDocs.length / data.length;
  const pHam  = hamDocs.length  / data.length;

  const spamWordCount = {};
  const hamWordCount  = {};
  let totalSpamWords  = 0;
  let totalHamWords   = 0;
  const vocab         = new Set();

  spamDocs.forEach((d) => {
    tokenize(d.text).forEach((w) => {
      spamWordCount[w] = (spamWordCount[w] || 0) + 1;
      totalSpamWords++;
      vocab.add(w);
    });
  });

  hamDocs.forEach((d) => {
    tokenize(d.text).forEach((w) => {
      hamWordCount[w] = (hamWordCount[w] || 0) + 1;
      totalHamWords++;
      vocab.add(w);
    });
  });

  return { pSpam, pHam, spamWordCount, hamWordCount, totalSpamWords, totalHamWords, vocabSize: vocab.size };
}

/**
 * Classify a single SMS message using a trained Naive Bayes model.
 * Uses log-probabilities to avoid numerical underflow.
 * Applies Laplace (add-1) smoothing for unseen words.
 *
 * @param {NaiveBayesModel} model - Trained model from `trainNaiveBayes`
 * @param {string}          text  - Raw SMS message to classify
 * @returns {{ label: "spam"|"ham", spamProb: number, hamProb: number }}
 */
export function classify(model, text) {
  const { pSpam, pHam, spamWordCount, hamWordCount, totalSpamWords, totalHamWords, vocabSize } = model;
  const tokens = tokenize(text);

  let logSpam = Math.log(pSpam);
  let logHam  = Math.log(pHam);

  tokens.forEach((w) => {
    logSpam += Math.log(((spamWordCount[w] || 0) + 1) / (totalSpamWords + vocabSize));
    logHam  += Math.log(((hamWordCount[w]  || 0) + 1) / (totalHamWords  + vocabSize));
  });

  const spamProb = Math.exp(logSpam) / (Math.exp(logSpam) + Math.exp(logHam));
  return {
    label:    logSpam > logHam ? "spam" : "ham",
    spamProb,
    hamProb:  1 - spamProb,
  };
}

/**
 * Compute classification metrics by running the model over a labeled dataset.
 *
 * @param {NaiveBayesModel} model - Trained model
 * @param {{ text: string, label: "spam"|"ham" }[]} data - Evaluation dataset
 * @returns {{ accuracy, precision, recall, f1, tp, fp, tn, fn }}
 */
export function computeMetrics(model, data) {
  let tp = 0, fp = 0, tn = 0, fn = 0;

  data.forEach((d) => {
    const pred = classify(model, d.text).label;
    if (pred === "spam" && d.label === "spam") tp++;
    else if (pred === "spam" && d.label === "ham") fp++;
    else if (pred === "ham"  && d.label === "ham") tn++;
    else fn++;
  });

  const accuracy  = (tp + tn) / data.length;
  const precision = tp / (tp + fp) || 0;
  const recall    = tp / (tp + fn) || 0;
  const f1        = 2 * (precision * recall) / (precision + recall) || 0;

  return { accuracy, precision, recall, f1, tp, fp, tn, fn };
}
