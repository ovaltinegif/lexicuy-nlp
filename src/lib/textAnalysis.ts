// Text Statistics Analysis
export interface TextStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  avgWordLength: number;
  avgSentenceLength: number;
  readingTime: number; // in minutes
  speakingTime: number; // in minutes
  readabilityScore: number; // Flesch Reading Ease
  readabilityGrade: string;
  uniqueWords: number;
  lexicalDensity: number; // percentage of unique words
}

export interface WordFrequency {
  word: string;
  count: number;
  percentage: number;
}

// Common stop words to filter out for keyword extraction
const STOP_WORDS = new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "but",
  "in",
  "on",
  "at",
  "to",
  "for",
  "of",
  "with",
  "by",
  "from",
  "as",
  "is",
  "was",
  "are",
  "were",
  "been",
  "be",
  "have",
  "has",
  "had",
  "do",
  "does",
  "did",
  "will",
  "would",
  "could",
  "should",
  "may",
  "might",
  "must",
  "shall",
  "can",
  "need",
  "dare",
  "ought",
  "used",
  "it",
  "its",
  "this",
  "that",
  "these",
  "those",
  "i",
  "you",
  "he",
  "she",
  "we",
  "they",
  "what",
  "which",
  "who",
  "whom",
  "this",
  "that",
  "am",
  "is",
  "are",
  "was",
  "were",
  "being",
  "been",
  "have",
  "has",
  "having",
  "do",
  "does",
  "doing",
  "a",
  "an",
  "the",
  "and",
  "but",
  "if",
  "or",
  "because",
  "as",
  "until",
  "while",
  "of",
  "at",
  "by",
  "for",
  "with",
  "about",
  "against",
  "between",
  "into",
  "through",
  "during",
  "before",
  "after",
  "above",
  "below",
  "to",
  "from",
  "up",
  "down",
  "in",
  "out",
  "on",
  "off",
  "over",
  "under",
  "again",
  "further",
  "then",
  "once",
  "here",
  "there",
  "when",
  "where",
  "why",
  "how",
  "all",
  "each",
  "few",
  "more",
  "most",
  "other",
  "some",
  "such",
  "no",
  "nor",
  "not",
  "only",
  "own",
  "same",
  "so",
  "than",
  "too",
  "very",
  "s",
  "t",
  "just",
  "don",
  "now",
]);

export function analyzeText(text: string): TextStats {
  if (!text.trim()) {
    return {
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      avgWordLength: 0,
      avgSentenceLength: 0,
      readingTime: 0,
      speakingTime: 0,
      readabilityScore: 0,
      readabilityGrade: "N/A",
      uniqueWords: 0,
      lexicalDensity: 0,
    };
  }

  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;

  // Word counting - split by whitespace and filter empty strings
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  const wordCount = words.length;

  // Sentence counting - split by sentence-ending punctuation
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const sentenceCount = Math.max(sentences.length, 1);

  // Paragraph counting - split by double newlines or single newlines with content
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  const paragraphCount = Math.max(paragraphs.length, 1);

  // Calculate averages
  const totalWordLength = words.reduce(
    (sum, word) => sum + word.replace(/[^a-zA-Z]/g, "").length,
    0
  );
  const avgWordLength = wordCount > 0 ? totalWordLength / wordCount : 0;
  const avgSentenceLength = wordCount / sentenceCount;

  // Reading time (average 200-250 words per minute)
  const readingTime = wordCount / 225;

  // Speaking time (average 125-150 words per minute)
  const speakingTime = wordCount / 137;

  // Syllable counting for readability
  const syllableCount = countSyllables(text);

  // Flesch Reading Ease Score
  // Formula: 206.835 - 1.015 × (words/sentences) - 84.6 × (syllables/words)
  const readabilityScore =
    wordCount > 0
      ? Math.max(
          0,
          Math.min(
            100,
            206.835 -
              1.015 * avgSentenceLength -
              84.6 * (syllableCount / wordCount)
          )
        )
      : 0;

  const readabilityGrade = getReadabilityGrade(readabilityScore);

  // Unique words and lexical density
  const uniqueWordsSet = new Set(
    words
      .map((w) => w.toLowerCase().replace(/[^a-zA-Z]/g, ""))
      .filter((w) => w.length > 0)
  );
  const uniqueWords = uniqueWordsSet.size;
  const lexicalDensity = wordCount > 0 ? (uniqueWords / wordCount) * 100 : 0;

  return {
    characters,
    charactersNoSpaces,
    words: wordCount,
    sentences: sentenceCount,
    paragraphs: paragraphCount,
    avgWordLength: Math.round(avgWordLength * 10) / 10,
    avgSentenceLength: Math.round(avgSentenceLength * 10) / 10,
    readingTime: Math.round(readingTime * 10) / 10,
    speakingTime: Math.round(speakingTime * 10) / 10,
    readabilityScore: Math.round(readabilityScore),
    readabilityGrade,
    uniqueWords,
    lexicalDensity: Math.round(lexicalDensity * 10) / 10,
  };
}

function countSyllables(text: string): number {
  const words = text.toLowerCase().split(/\s+/);
  let totalSyllables = 0;

  for (const word of words) {
    totalSyllables += countWordSyllables(word);
  }

  return totalSyllables;
}

function countWordSyllables(word: string): number {
  word = word.toLowerCase().replace(/[^a-z]/g, "");
  if (word.length <= 3) return 1;

  // Remove silent e at end
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "");
  word = word.replace(/^y/, "");

  // Count vowel groups
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

function getReadabilityGrade(score: number): string {
  if (score >= 90) return "Very Easy";
  if (score >= 80) return "Easy";
  if (score >= 70) return "Fairly Easy";
  if (score >= 60) return "Standard";
  if (score >= 50) return "Fairly Hard";
  if (score >= 30) return "Hard";
  return "Very Hard";
}

export function getTopKeywords(
  text: string,
  count: number = 10
): WordFrequency[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-zA-Z\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));

  const wordCounts = new Map<string, number>();

  for (const word of words) {
    wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
  }

  const totalWords = words.length;

  return Array.from(wordCounts.entries())
    .map(([word, wordCount]) => ({
      word,
      count: wordCount,
      percentage: Math.round((wordCount / totalWords) * 1000) / 10,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, count);
}

// Sentiment-related word lists for basic client-side analysis
const POSITIVE_WORDS = new Set([
  "good",
  "great",
  "excellent",
  "amazing",
  "wonderful",
  "fantastic",
  "awesome",
  "love",
  "happy",
  "joy",
  "beautiful",
  "perfect",
  "best",
  "brilliant",
  "outstanding",
  "superb",
  "magnificent",
  "delightful",
  "pleasant",
  "positive",
  "success",
  "win",
  "winning",
  "winner",
  "celebrate",
  "celebration",
  "excited",
  "exciting",
  "thrilled",
]);

const NEGATIVE_WORDS = new Set([
  "bad",
  "terrible",
  "awful",
  "horrible",
  "worst",
  "hate",
  "sad",
  "angry",
  "poor",
  "disappointing",
  "disappointed",
  "failure",
  "fail",
  "failed",
  "ugly",
  "boring",
  "annoying",
  "frustrated",
  "frustrating",
  "unhappy",
  "miserable",
  "pathetic",
  "dreadful",
  "disgusting",
  "offensive",
  "negative",
  "lose",
  "losing",
  "loser",
]);

export interface BasicSentiment {
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  sentiment: "positive" | "negative" | "neutral";
  confidence: number;
}

export function getBasicSentiment(text: string): BasicSentiment {
  const words = text.toLowerCase().split(/\s+/);
  let positiveCount = 0;
  let negativeCount = 0;

  for (const word of words) {
    const cleanWord = word.replace(/[^a-z]/g, "");
    if (POSITIVE_WORDS.has(cleanWord)) positiveCount++;
    if (NEGATIVE_WORDS.has(cleanWord)) negativeCount++;
  }

  const total = positiveCount + negativeCount;
  const neutralCount = words.length - total;

  let sentiment: "positive" | "negative" | "neutral";
  let confidence: number;

  if (total === 0) {
    sentiment = "neutral";
    confidence = 50;
  } else if (positiveCount > negativeCount) {
    sentiment = "positive";
    confidence = Math.min(
      95,
      50 + ((positiveCount - negativeCount) / total) * 50
    );
  } else if (negativeCount > positiveCount) {
    sentiment = "negative";
    confidence = Math.min(
      95,
      50 + ((negativeCount - positiveCount) / total) * 50
    );
  } else {
    sentiment = "neutral";
    confidence = 50;
  }

  return {
    positiveCount,
    negativeCount,
    neutralCount,
    sentiment,
    confidence: Math.round(confidence),
  };
}
