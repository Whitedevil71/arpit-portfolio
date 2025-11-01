import { useState, useEffect, useCallback } from 'react';

export interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number | null;
  rating: number | null;
  error?: string;
}

const USERNAME = 'Miyuki01';

export function useLeetCodeStats() {
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    // Try multiple API endpoints with timeout
    const apiEndpoints = [
      `https://leetcode-stats-api.herokuapp.com/${USERNAME}`,
      `https://leetcode-api-faisalshohag.vercel.app/${USERNAME}`,
      `https://alfa-leetcode-api.onrender.com/userProfile/${USERNAME}`,
      `https://leetcode-api.vercel.app/${USERNAME}`
    ];

    for (const endpoint of apiEndpoints) {
      try {
        console.log(`Trying LeetCode API: ${endpoint}`);
        
        // Add timeout to prevent hanging
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
        
        const res = await fetch(endpoint, { 
          signal: controller.signal,
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        });
        
        clearTimeout(timeoutId);
        
        if (!res.ok) {
          console.log(`API ${endpoint} returned status: ${res.status}`);
          continue;
        }
        
        const data = await res.json();
        console.log(`API Response from ${endpoint}:`, data);
        
        // Handle different API response formats
        let stats: LeetCodeStats;
        
        if (data.totalSolved !== undefined || data.totalQuestionsSolved !== undefined) {
          // Format 1: Direct properties
          stats = {
            totalSolved: data.totalSolved || data.totalQuestionsSolved || 0,
            easySolved: data.easySolved || data.easy || 0,
            mediumSolved: data.mediumSolved || data.medium || 0,
            hardSolved: data.hardSolved || data.hard || 0,
            ranking: data.ranking || data.globalRanking || null,
            rating: data.rating || data.contestRating || null,
          };
        } else if (data.solvedProblem !== undefined) {
          // Format 2: Nested structure
          stats = {
            totalSolved: data.solvedProblem || 0,
            easySolved: data.easySolved || 0,
            mediumSolved: data.mediumSolved || 0,
            hardSolved: data.hardSolved || 0,
            ranking: data.ranking || null,
            rating: data.contestRating || null,
          };
        } else if (data.data && data.data.matchedUser) {
          // Format 3: GraphQL-like structure
          const user = data.data.matchedUser;
          stats = {
            totalSolved: user.submitStats?.acSubmissionNum?.[0]?.count || 0,
            easySolved: user.submitStats?.acSubmissionNum?.[1]?.count || 0,
            mediumSolved: user.submitStats?.acSubmissionNum?.[2]?.count || 0,
            hardSolved: user.submitStats?.acSubmissionNum?.[3]?.count || 0,
            ranking: user.profile?.ranking || null,
            rating: user.profile?.contestRating || null,
          };
        } else {
          console.log(`Unknown API format from ${endpoint}:`, data);
          continue; // Try next endpoint
        }
        
        console.log('Successfully parsed stats:', stats);
        setStats(stats);
        setLoading(false);
        return; // Success, exit the loop
        
      } catch (err: any) {
        console.log(`Error with API ${endpoint}:`, err.message);
        continue; // Try next endpoint
      }
    }
    
    // If all endpoints fail, show known data with error message
    console.log('All LeetCode APIs failed, showing known data');
    setError('Live data unavailable. Showing known stats.');
    setStats({
      totalSolved: 0, // Will be updated when API works
      easySolved: 0,
      mediumSolved: 0,
      hardSolved: 0,
      ranking: null,
      rating: 1904, // Your actual contest rating
    });
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, error, refresh: fetchStats };
}
