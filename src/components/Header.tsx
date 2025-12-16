"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="relative pt-12 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-wine-600 to-wine-800 flex items-center justify-center shadow-lg shadow-wine-900/30">
              <Sparkles className="w-6 h-6 text-cream-100" />
            </div>
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-wine-400 to-gold-500 opacity-40 blur-sm -z-10" />
          </div>
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-cream-50">
              Lexicuy
            </h1>
            <p className="text-wine-300 text-sm font-medium -mt-0.5">
              NLP Analysis Toolkit
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-wine-200/80 max-w-xl text-lg leading-relaxed"
        >
          Unlock insights from your text with advanced natural language
          processing. Analyze sentiment, extract entities, and discover
          patterns.
        </motion.p>
      </div>
    </header>
  );
}
