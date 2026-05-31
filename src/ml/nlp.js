import { STOPWORDS } from "../data/stopwords";

/**
 * Tokenize raw SMS text.
 * - Lowercases the string
 * - Strips non-alphanumeric characters
 * - Splits on whitespace
 * - Removes stopwords and single-character tokens
 *
 * @param {string} text - Raw SMS message
 * @returns {string[]} Array of meaningful tokens
 */
export function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

/**
 * Return the top-N most frequent words from a word-count map.
 *
 * @param {Record<string,number>} wordCount - Map of word → frequency
 * @param {number} n - Number of top words to return (default 15)
 * @returns {{ word: string, count: number }[]}
 */
export function getTopWords(wordCount, n = 15) {
  return Object.entries(wordCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([word, count]) => ({ word, count }));
}
