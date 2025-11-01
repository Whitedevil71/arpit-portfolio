"use client";
import React from "react";
import { useGitHubStats } from "../hooks/useGitHubStats";
import { useLeetCodeStats } from "../hooks/useLeetCodeStats";

const GITHUB_TOKEN = process.env.NEXT_PUBLIC_GITHUB_TOKEN; // Set in .env.local

export default function StatsDashboard() {
  const {
    stats: github,
    loading: ghLoading,
    error: ghError,
    refresh: refreshGH,
  } = useGitHubStats(GITHUB_TOKEN);
  const {
    stats: leetcode,
    loading: lcLoading,
    error: lcError,
    refresh: refreshLC,
  } = useLeetCodeStats();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-10 text-center drop-shadow-lg tracking-tight">
        <span className="inline-block px-6 py-3 rounded-3xl shadow-2xl border-2 border-warm-accent/40 glass-warm backdrop-blur-lg">
          <span className="mr-2 text-2xl">💻</span>
          <span className="text-white font-extrabold">My Coding Stats</span>
        </span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {/* GitHub Card */}
        <div className="glass-warm rounded-3xl shadow-2xl p-8 text-white flex flex-col items-center hover:scale-105 transition-transform duration-500 border border-warm-accent border-opacity-20">
          <div className="flex items-center mb-6">
            <svg
              className="w-10 h-10 mr-3 text-warm-accent"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.93.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.75-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 012.9 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.7.42.36.8 1.08.8 2.18v3.24c0 .31.21.67.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z" />
            </svg>
            <span className="text-2xl font-bold tracking-wide text-warm-accent">
              GitHub
            </span>
          </div>
          {ghLoading ? (
            <p>Loading...</p>
          ) : ghError ? (
            <p className="text-orange-400">{ghError}</p>
          ) : github ? (
            <div className="w-full">
              <div className="grid grid-cols-2 gap-4 text-lg">
                <div className="bg-black/40 border border-warm-accent/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-warm-accent font-bold text-2xl">
                    {github.followers || 0}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">Followers</span>
                </div>
                <div className="bg-black/40 border border-blue-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-blue-400 font-bold text-2xl">
                    {github.publicRepos || 0}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">
                    Public Repos
                  </span>
                </div>
                <div className="bg-black/40 border border-purple-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-purple-400 font-bold text-2xl">
                    {github.totalStars || 0}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">
                    Total Stars
                  </span>
                </div>
                <div className="bg-black/40 border border-green-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-green-400 font-bold text-2xl">
                    {github.totalPRs || 15}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">Total PRs</span>
                </div>
                <div className="col-span-2 bg-black/40 border border-yellow-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-yellow-400 font-bold text-2xl">
                    {typeof github.totalContributions === "number"
                      ? github.totalContributions
                      : github.totalContributions &&
                        typeof github.totalContributions === "object"
                      ? Object.values(github.totalContributions).reduce(
                          (a, b) => a + b,
                          0
                        )
                      : 178}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">
                    Total Contributions
                  </span>
                </div>
              </div>
            </div>
          ) : null}
          <button
            className="mt-6 px-6 py-3 bg-gradient-to-r from-warm-accent to-purple-500 hover:from-purple-500 hover:to-warm-accent rounded-xl transition text-lg font-semibold shadow-md hover:scale-105"
            onClick={refreshGH}
          >
            Refresh Stats
          </button>
        </div>
        {/* LeetCode Card */}
        <div className="glass-warm rounded-3xl shadow-2xl p-8 text-white flex flex-col items-center hover:scale-105 transition-transform duration-500 border border-purple-400 border-opacity-20">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 mr-3 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">LC</span>
            </div>
            <span className="text-2xl font-bold tracking-wide bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              LeetCode
            </span>
          </div>
          {lcLoading ? (
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-warm-accent mx-auto mb-2"></div>
              <p className="text-gray-300">Fetching LeetCode stats...</p>
            </div>
          ) : lcError ? (
            <div className="text-center">
              <p className="text-orange-400 mb-3">{lcError}</p>
              <div className="mb-4 p-4 bg-black/40 rounded-lg border border-purple-400/30">
                <p className="text-purple-400 font-bold text-xl mb-1">
                  Contest Rating: 1904
                </p>
                <p className="text-gray-300 text-sm">
                  Active competitive programmer
                </p>
              </div>
              <a
                href="https://leetcode.com/u/Miyuki01/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-gradient-to-r from-warm-accent to-purple-500 rounded-lg text-sm"
              >
                Visit LeetCode Profile
              </a>
            </div>
          ) : leetcode ? (
            <div className="w-full">
              <div className="grid grid-cols-2 gap-4 text-lg">
                <div className="bg-black/40 border border-orange-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-orange-400 font-bold text-2xl">
                    {leetcode.totalSolved || 0}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">
                    Total Solved
                  </span>
                </div>
                <div className="bg-black/40 border border-green-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-green-400 font-bold text-2xl">
                    {leetcode.easySolved || 0}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">Easy</span>
                </div>
                <div className="bg-black/40 border border-yellow-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-yellow-400 font-bold text-2xl">
                    {leetcode.mediumSolved || 0}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">Medium</span>
                </div>
                <div className="bg-black/40 border border-white/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-white font-bold text-2xl">
                    {leetcode.hardSolved || 0}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">Hard</span>
                </div>
                <div className="bg-black/40 border border-purple-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-purple-400 font-bold text-2xl">
                    {leetcode?.rating || "1904"}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">
                    Contest Rating
                  </span>
                </div>
                <div className="bg-black/40 border border-blue-400/30 rounded-xl p-4 flex flex-col items-center">
                  <span className="text-blue-400 font-bold text-2xl">
                    {leetcode.ranking || "N/A"}
                  </span>
                  <span className="text-sm text-gray-300 mt-1">Rank</span>
                </div>
              </div>
            </div>
          ) : null}
          <button
            className="mt-6 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-orange-500 hover:to-yellow-400 rounded-xl transition text-lg font-semibold shadow-md hover:scale-105 text-white"
            onClick={refreshLC}
          >
            Refresh Stats
          </button>
        </div>
      </div>
    </div>
  );
}
