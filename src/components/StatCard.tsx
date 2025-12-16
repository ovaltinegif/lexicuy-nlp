"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  delay?: number;
  description?: string;
  variant?: "default" | "accent" | "highlight";
}

export function StatCard({
  label,
  value,
  icon: Icon,
  delay = 0,
  description,
  variant = "default",
}: StatCardProps) {
  const variants = {
    default: "bg-white/90 border-wine-100",
    accent: "bg-gradient-to-br from-wine-50 to-wine-100/50 border-wine-200",
    highlight:
      "bg-gradient-to-br from-gold-400/10 to-gold-500/5 border-gold-400/30",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        delay: delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`stat-card relative p-4 rounded-2xl border backdrop-blur-sm ${variants[variant]}`}
    >
      <div className="flex items-start justify-between mb-2">
        <div
          className={`p-2 rounded-xl ${
            variant === "highlight"
              ? "bg-gold-500/20 text-gold-600"
              : "bg-wine-100 text-wine-600"
          }`}
        >
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-2xl font-bold text-wine-900 font-[family-name:var(--font-display)]">
          {typeof value === "number" ? value.toLocaleString() : value}
        </p>
        <p className="text-sm font-medium text-wine-600">{label}</p>
        {description && <p className="text-xs text-wine-500">{description}</p>}
      </div>
    </motion.div>
  );
}
