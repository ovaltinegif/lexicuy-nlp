"use client";

import { motion } from "framer-motion";
import {
  Type,
  FileText,
  AlignLeft,
  Clock,
  Mic,
  BookOpen,
  Hash,
  Percent,
  BarChart3,
} from "lucide-react";
import { StatCard } from "./StatCard";
import { TextStats } from "../lib/textAnalysis";

interface TextStatisticsProps {
  stats: TextStats;
}

export function TextStatistics({ stats }: TextStatisticsProps) {
  const readabilityColor =
    stats.readabilityScore >= 60
      ? "text-green-600"
      : stats.readabilityScore >= 40
      ? "text-yellow-600"
      : "text-red-600";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="space-y-6"
    >
      {/* Section Header */}
      <div className="flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-wine-300" />
        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-cream-50">
          Text Statistics
        </h2>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Words"
          value={stats.words}
          icon={Type}
          delay={0.1}
          variant="accent"
        />
        <StatCard
          label="Characters"
          value={stats.characters}
          icon={Hash}
          delay={0.15}
        />
        <StatCard
          label="Sentences"
          value={stats.sentences}
          icon={AlignLeft}
          delay={0.2}
        />
        <StatCard
          label="Paragraphs"
          value={stats.paragraphs}
          icon={FileText}
          delay={0.25}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Reading Time"
          value={`${stats.readingTime} min`}
          icon={Clock}
          delay={0.3}
          description="@ 225 wpm"
        />
        <StatCard
          label="Speaking Time"
          value={`${stats.speakingTime} min`}
          icon={Mic}
          delay={0.35}
          description="@ 137 wpm"
        />
        <StatCard
          label="Avg Word Length"
          value={`${stats.avgWordLength} chars`}
          icon={Type}
          delay={0.4}
        />
        <StatCard
          label="Avg Sentence"
          value={`${stats.avgSentenceLength} words`}
          icon={AlignLeft}
          delay={0.45}
        />
      </div>

      {/* Readability Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-wine-600" />
          <h3 className="font-semibold text-wine-800">Readability Analysis</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Readability Score Gauge */}
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 100 100"
              >
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-wine-100"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${stats.readabilityScore * 2.83} 283`}
                  className={`${
                    stats.readabilityScore >= 60
                      ? "text-green-500"
                      : stats.readabilityScore >= 40
                      ? "text-yellow-500"
                      : "text-wine-500"
                  } transition-all duration-1000 ease-out gauge-animated`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  className={`text-3xl font-bold font-[family-name:var(--font-display)] ${readabilityColor}`}
                >
                  {stats.readabilityScore}
                </span>
                <span className="text-xs text-wine-500">Flesch Score</span>
              </div>
            </div>
            <p className={`mt-2 font-semibold ${readabilityColor}`}>
              {stats.readabilityGrade}
            </p>
          </div>

          {/* Readability Details */}
          <div className="md:col-span-2 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-wine-50/50 rounded-xl">
                <p className="text-sm text-wine-600">Unique Words</p>
                <p className="text-xl font-bold text-wine-800">
                  {stats.uniqueWords}
                </p>
              </div>
              <div className="p-3 bg-wine-50/50 rounded-xl">
                <p className="text-sm text-wine-600 flex items-center gap-1">
                  Lexical Density
                  <Percent className="w-3 h-3" />
                </p>
                <p className="text-xl font-bold text-wine-800">
                  {stats.lexicalDensity}%
                </p>
              </div>
            </div>

            <div className="text-sm text-wine-600 space-y-2">
              <p>
                <strong>Flesch Reading Ease</strong> measures text readability
                on a 0-100 scale.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                  90-100: Very Easy
                </span>
                <span className="px-2 py-1 bg-green-50 text-green-600 rounded-full">
                  70-89: Easy
                </span>
                <span className="px-2 py-1 bg-yellow-50 text-yellow-700 rounded-full">
                  50-69: Standard
                </span>
                <span className="px-2 py-1 bg-red-50 text-red-600 rounded-full">
                  0-49: Difficult
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
