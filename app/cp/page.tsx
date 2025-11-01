"use client";

import { motion } from "framer-motion";
import GitHubStatsFallback from "@/components/GitHubStatsFallback";

export default function CompetitiveProgramming() {
  const platforms = [
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/Miyuki01/",
      icon: "🟠",
      description:
        "Solving algorithmic problems and participating in weekly contests",
      color: "from-orange-400 to-yellow-500",
      stats: "View Profile",
    },
    {
      name: "Codeforces",
      url: "https://share.google/ZfFvLlFZEiTMqYrcq",
      icon: "🔵",
      description: "Regular participation in competitive programming contests",
      color: "from-blue-400 to-cyan-500",
      stats: "View Profile",
    },
  ];

  return (
    <section id="cp" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-warm">
          Competitive Programming
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          I actively participate in competitive programming to sharpen my
          problem-solving skills and algorithmic thinking.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {platforms.map((platform, index) => (
          <motion.a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -10 }}
            className="block"
          >
            <div className="glass-warm rounded-3xl p-10 hover:scale-105 transition-all duration-500 flex items-center space-x-8 shadow-2xl border border-warm-primary border-opacity-20">
              <div
                className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${platform.color} flex items-center justify-center text-4xl shadow-lg`}
              >
                {platform.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-white mb-2">
                  {platform.name}
                </h3>
                <p className="text-lg text-gray-300 mb-3">
                  {platform.description}
                </p>
                <span
                  className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-r ${platform.color} text-white font-semibold`}
                >
                  {platform.stats}
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* GitHub Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <h3 className="text-2xl font-bold text-gradient-cool mb-8">
          GitHub Stats
        </h3>

        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 max-w-6xl mx-auto p-6 sm:p-10 glass-warm rounded-3xl shadow-2xl border border-warm-primary border-opacity-20">
          {/* Stats Card */}
          <div className="rounded-2xl shadow-2xl w-full md:w-auto md:max-w-md lg:max-w-lg transition-transform duration-300 transform hover:scale-105 overflow-hidden">
            <img
              src="https://github-readme-stats.vercel.app/api?username=Whitedevil71&show_icons=true&theme=radical&hide_border=true&bg_color=0f0f23&title_color=ff6b6b&icon_color=feca57&text_color=e2e8f0"
              alt="Arpit's GitHub stats"
              className="w-full h-auto"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "block";
              }}
            />
            <div className="hidden">
              <GitHubStatsFallback type="stats" />
            </div>
          </div>

          {/* Top Languages Card */}
          <div className="rounded-2xl shadow-2xl w-full md:w-auto md:max-w-md lg:max-w-sm transition-transform duration-300 transform hover:scale-105 overflow-hidden">
            <img
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=Whitedevil71&layout=compact&theme=radical&hide_border=true&bg_color=0f0f23&title_color=ff6b6b&text_color=e2e8f0"
              alt="Top Languages"
              className="w-full h-auto"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "block";
              }}
            />
            <div className="hidden">
              <GitHubStatsFallback type="languages" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
