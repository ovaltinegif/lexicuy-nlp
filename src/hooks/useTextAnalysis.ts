import { useState, useEffect, useMemo } from "react";
import {
  analyzeText,
  getTopKeywords,
  getBasicSentiment,
  TextStats,
  WordFrequency,
  BasicSentiment,
} from "../lib/textAnalysis";

export interface TextAnalysisResult {
  stats: TextStats;
  keywords: WordFrequency[];
  basicSentiment: BasicSentiment;
}

export function useTextAnalysis(
  text: string,
  debounceMs: number = 150
): TextAnalysisResult {
  const [debouncedText, setDebouncedText] = useState(text);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(text);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [text, debounceMs]);

  const analysis = useMemo(() => {
    return {
      stats: analyzeText(debouncedText),
      keywords: getTopKeywords(debouncedText, 8),
      basicSentiment: getBasicSentiment(debouncedText),
    };
  }, [debouncedText]);

  return analysis;
}
