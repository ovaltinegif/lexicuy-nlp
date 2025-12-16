"use client";

import { motion } from "framer-motion";
import { FileText, Trash2, ClipboardPaste } from "lucide-react";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SAMPLE_TEXT = `Artificial Intelligence has revolutionized the way we interact with technology. From virtual assistants like Siri and Alexa to sophisticated recommendation systems on Netflix and Spotify, AI is everywhere.

The field of Natural Language Processing, a subset of AI, focuses on enabling computers to understand, interpret, and generate human language. This technology powers everything from chatbots to translation services, making global communication easier than ever.

Recent advances in large language models, such as GPT and BERT, have pushed the boundaries of what's possible. These models can write essays, answer questions, summarize documents, and even engage in creative writing. The potential applications are endless, from healthcare diagnostics to legal document analysis.

However, with great power comes great responsibility. Ethical considerations around bias, privacy, and misinformation remain crucial challenges that researchers and developers must address as AI continues to evolve.`;

export function TextInput({ value, onChange }: TextInputProps) {
  const handleClear = () => onChange("");

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
    } catch {
      console.log("Failed to read clipboard");
    }
  };

  const handleSample = () => onChange(SAMPLE_TEXT);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative"
    >
      <div className="glass-card rounded-3xl p-6 shadow-xl shadow-black/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-wine-600" />
            <span className="font-medium text-wine-800">Input Text</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePaste}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-wine-600 hover:text-wine-800 hover:bg-wine-100/50 rounded-lg transition-colors"
            >
              <ClipboardPaste className="w-4 h-4" />
              Paste
            </button>
            <button
              onClick={handleSample}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-wine-600 hover:text-wine-800 hover:bg-wine-100/50 rounded-lg transition-colors"
            >
              <FileText className="w-4 h-4" />
              Sample
            </button>
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-wine-600 hover:text-wine-800 hover:bg-wine-100/50 rounded-lg transition-colors"
              disabled={!value}
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>

        <div className="relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Enter or paste your text here to analyze..."
            className="w-full h-64 p-4 bg-wine-50/50 border border-wine-200/50 rounded-2xl resize-none font-[family-name:var(--font-body)] text-wine-900 placeholder:text-wine-400 focus:border-wine-400 focus:ring-2 focus:ring-wine-200 transition-all"
          />

          {/* Character count */}
          <div className="absolute bottom-3 right-3 text-xs text-wine-400 font-mono">
            {value.length.toLocaleString()} characters
          </div>
        </div>
      </div>
    </motion.div>
  );
}
