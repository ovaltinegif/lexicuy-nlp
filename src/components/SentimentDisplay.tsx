"use client";

import { motion } from "framer-motion";
import { Heart, Frown, Meh, Sparkles } from "lucide-react";
import { BasicSentiment } from "../lib/textAnalysis";

interface SentimentDisplayProps {
  basicSentiment: BasicSentiment;
  hasText: boolean;
}

export function SentimentDisplay({
  basicSentiment,
  hasText,
}: SentimentDisplayProps) {
  const getSentimentConfig = (sent: string) => {
    switch (sent) {
      case "positive":
        return {
          icon: Heart,
          color: "text-green-600",
          bgColor: "bg-green-500",
          bgLight: "bg-green-100",
          gradient: "from-green-500 to-emerald-500",
          label: "Positive",
        };
      case "negative":
        return {
          icon: Frown,
          color: "text-red-600",
          bgColor: "bg-red-500",
          bgLight: "bg-red-100",
          gradient: "from-red-500 to-rose-500",
          label: "Negative",
        };
      default:
        return {
          icon: Meh,
          color: "text-yellow-600",
          bgColor: "bg-yellow-500",
          bgLight: "bg-yellow-100",
          gradient: "from-yellow-500 to-amber-500",
          label: "Neutral",
        };
    }
  };

  const config = getSentimentConfig(basicSentiment.sentiment);
  const Icon = config.icon;

  if (!hasText) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-wine-600" />
          <h3 className="font-semibold text-wine-800">Sentiment Analysis</h3>
        </div>
        <p className="text-wine-500 text-sm">
          Enter some text to analyze sentiment...
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.55 }}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-wine-600" />
          <h3 className="font-semibold text-wine-800">Sentiment Analysis</h3>
        </div>
        <span className="text-xs px-2 py-1 bg-wine-100 text-wine-600 rounded-full font-medium">
          Basic Analysis
        </span>
      </div>

      <div className="flex flex-col items-center">
        {/* Main Sentiment Display */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
          className={`relative w-28 h-28 rounded-full ${config.bgLight} flex items-center justify-center mb-4`}
        >
          <div
            className={`absolute inset-2 rounded-full bg-gradient-to-br ${config.gradient} flex items-center justify-center shadow-lg`}
          >
            <Icon className="w-10 h-10 text-white" />
          </div>
        </motion.div>

        <h4
          className={`text-2xl font-bold font-[family-name:var(--font-display)] ${config.color} mb-1`}
        >
          {config.label}
        </h4>

        {/* Confidence Bar */}
        <div className="w-full max-w-xs mt-4">
          <div className="flex justify-between text-xs text-wine-500 mb-1">
            <span>Confidence</span>
            <span className="font-mono">{basicSentiment.confidence}%</span>
          </div>
          <div className="h-2 bg-wine-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${basicSentiment.confidence}%` }}
              transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
              className={`h-full rounded-full bg-gradient-to-r ${config.gradient}`}
            />
          </div>
        </div>

        {/* Word Counts */}
        <div className="grid grid-cols-3 gap-4 mt-6 w-full">
          <div className="text-center p-3 bg-green-50 rounded-xl">
            <p className="text-lg font-bold text-green-700">
              {basicSentiment.positiveCount}
            </p>
            <p className="text-xs text-green-600">Positive</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-xl">
            <p className="text-lg font-bold text-yellow-700">
              {basicSentiment.neutralCount}
            </p>
            <p className="text-xs text-yellow-600">Neutral</p>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-xl">
            <p className="text-lg font-bold text-red-700">
              {basicSentiment.negativeCount}
            </p>
            <p className="text-xs text-red-600">Negative</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
