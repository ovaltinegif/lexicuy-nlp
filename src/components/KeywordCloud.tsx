"use client";

import { motion } from "framer-motion";
import { Tag, TrendingUp } from "lucide-react";
import { WordFrequency } from "../lib/textAnalysis";

interface KeywordCloudProps {
  keywords: WordFrequency[];
}

export function KeywordCloud({ keywords }: KeywordCloudProps) {
  if (keywords.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Tag className="w-5 h-5 text-wine-600" />
          <h3 className="font-semibold text-wine-800">Top Keywords</h3>
        </div>
        <p className="text-wine-500 text-sm">
          Enter some text to extract keywords...
        </p>
      </motion.div>
    );
  }

  const maxCount = Math.max(...keywords.map((k) => k.count));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Tag className="w-5 h-5 text-wine-600" />
        <h3 className="font-semibold text-wine-800">Top Keywords</h3>
      </div>

      {/* Keyword Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {keywords.map((keyword, index) => {
          const intensity = keyword.count / maxCount;
          const size =
            intensity > 0.7
              ? "text-lg px-4 py-2"
              : intensity > 0.4
              ? "text-base px-3 py-1.5"
              : "text-sm px-3 py-1";

          return (
            <motion.span
              key={keyword.word}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.05 }}
              className={`${size} rounded-full font-medium transition-all hover:scale-105 cursor-default
                ${
                  intensity > 0.7
                    ? "bg-gradient-to-r from-wine-600 to-wine-700 text-white shadow-lg shadow-wine-500/20"
                    : intensity > 0.4
                    ? "bg-wine-200 text-wine-800"
                    : "bg-wine-100 text-wine-700"
                }`}
            >
              {keyword.word}
            </motion.span>
          );
        })}
      </div>

      {/* Keyword Frequency Bars */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-wine-600 mb-2">
          <TrendingUp className="w-4 h-4" />
          <span>Frequency Distribution</span>
        </div>

        {keywords.slice(0, 5).map((keyword, index) => (
          <motion.div
            key={keyword.word}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.05 }}
            className="flex items-center gap-3"
          >
            <span className="w-24 text-sm font-medium text-wine-700 truncate">
              {keyword.word}
            </span>
            <div className="flex-1 h-6 bg-wine-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(keyword.count / maxCount) * 100}%` }}
                transition={{
                  duration: 0.6,
                  delay: 0.9 + index * 0.05,
                  ease: "easeOut",
                }}
                className="h-full bg-gradient-to-r from-wine-500 to-wine-600 rounded-full flex items-center justify-end pr-2"
              >
                <span className="text-xs font-mono text-white/90">
                  {keyword.count}
                </span>
              </motion.div>
            </div>
            <span className="w-12 text-right text-xs text-wine-500 font-mono">
              {keyword.percentage}%
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
