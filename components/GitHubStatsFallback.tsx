"use client";

import { motion } from "framer-motion";

interface GitHubStatsFallbackProps {
  type: "stats" | "languages";
}

export default function GitHubStatsFallback({
  type,
}: GitHubStatsFallbackProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 text-center glass-warm rounded-2xl border border-warm-primary border-opacity-20"
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-warm-primary to-warm-secondary flex items-center justify-center">
        <span className="text-2xl">📊</span>
      </div>
      <h3 className="text-xl font-bold text-warm-primary mb-2">
        {type === "stats" ? "GitHub Stats" : "Top Languages"}
      </h3>
      <p className="text-gray-300 mb-4">
        {type === "stats"
          ? "Visit my GitHub profile to see my contributions and activity"
          : "JavaScript, TypeScript, Python, CSS, and more"}
      </p>
      <a
        href="https://github.com/Whitedevil71"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-6 py-2 btn-primary rounded-xl font-semibold"
      >
        View GitHub Profile
      </a>
    </motion.div>
  );
}
