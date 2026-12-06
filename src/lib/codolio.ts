export interface PlatformStat {
  platform: "leetcode" | "codeforces" | "codechef" | "gfg" | "codestudio";
  name: string;
  handle: string;
  rating: number | null;
  maxRating: number | null;
  badge: string | null;
  solved: number;
  contests: number | null;
  breakdown?: {
    easy: number;
    medium: number;
    hard: number;
  };
  profileUrl: string;
}

export interface CodolioSummary {
  totalSolved: number;
  source: "live" | "snapshot";
  lastSynced: string;
  platforms: PlatformStat[];
}

const FALLBACK_CODOLIO: CodolioSummary = {
  totalSolved: 720,
  source: "snapshot",
  lastSynced: "Codolio Snapshot",
  platforms: [
    {
      platform: "leetcode",
      name: "LeetCode",
      handle: "keshavgarg521",
      rating: 1414,
      maxRating: 1453,
      badge: "1400+ Rated",
      solved: 390,
      contests: 19,
      breakdown: { easy: 140, medium: 226, hard: 24 },
      profileUrl: "https://leetcode.com/u/keshavgarg521/",
    },
    {
      platform: "codechef",
      name: "CodeChef",
      handle: "keshavgarg521",
      rating: 1409,
      maxRating: 1442,
      badge: "2-Star",
      solved: 73,
      contests: 19,
      profileUrl: "https://www.codechef.com/users/keshavgarg521",
    },
    {
      platform: "codeforces",
      name: "Codeforces",
      handle: "keshavgarg521",
      rating: 1051,
      maxRating: 1116,
      badge: "Newbie • 1116 Peak",
      solved: 160,
      contests: 22,
      profileUrl: "https://codeforces.com/profile/keshavgarg521",
    },
    {
      platform: "gfg",
      name: "GeeksforGeeks",
      handle: "keshavg2e62",
      rating: null,
      maxRating: null,
      badge: "DSA Practice",
      solved: 63,
      contests: null,
      profileUrl: "https://codolio.com/profile/keshavgarg@52",
    },
    {
      platform: "codestudio",
      name: "Code360 / Studio",
      handle: "keshavgarg521",
      rating: null,
      maxRating: null,
      badge: "Problem Solving",
      solved: 34,
      contests: null,
      profileUrl: "https://codolio.com/profile/keshavgarg@52",
    },
  ],
};

interface CodolioApiProfile {
  platform?: string;
  userStats?: {
    handle?: string | null;
    currentRating?: number | null;
    maxRating?: number | null;
    stars?: number | null;
    rank?: string | null;
  } | null;
  totalQuestionStats?: {
    totalQuestionCounts?: number | null;
    easyQuestionCounts?: number | null;
    mediumQuestionCounts?: number | null;
    hardQuestionCounts?: number | null;
  } | null;
  contestActivityStats?: {
    contestActivityList?: unknown[] | null;
  } | null;
}

import { cacheLife } from "next/cache";

export async function getCodolioStats(): Promise<CodolioSummary> {
  "use cache";
  cacheLife("hours");
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      "https://api.codolio.com/profile?userKey=keshavgarg@52",
      {
        signal: controller.signal,
      }
    );
    clearTimeout(timeout);

    if (!res.ok) return FALLBACK_CODOLIO;

    const json = await res.json();
    const rawProfiles: CodolioApiProfile[] =
      json?.data?.platformProfiles?.platformProfiles ?? [];

    if (!Array.isArray(rawProfiles) || rawProfiles.length === 0) {
      return FALLBACK_CODOLIO;
    }

    const byKey = new Map<string, CodolioApiProfile>();
    for (const item of rawProfiles) {
      if (item.platform) byKey.set(item.platform.toLowerCase(), item);
    }

    let totalSolved = 0;
    for (const item of rawProfiles) {
      totalSolved += item.totalQuestionStats?.totalQuestionCounts ?? 0;
    }

    const lc = byKey.get("leetcode");
    const cc = byKey.get("codechef");
    const cf = byKey.get("codeforces");
    const gfg = byKey.get("geeksforgeeks");
    const cs = byKey.get("codestudio");

    const platforms: PlatformStat[] = [
      {
        platform: "leetcode",
        name: "LeetCode",
        handle: lc?.userStats?.handle ?? "keshavgarg521",
        rating: lc?.userStats?.currentRating ?? 1414,
        maxRating: lc?.userStats?.maxRating ?? 1453,
        badge: "Active Contestant",
        solved: lc?.totalQuestionStats?.totalQuestionCounts ?? 390,
        contests:
          lc?.contestActivityStats?.contestActivityList?.length ?? 19,
        breakdown: {
          easy: lc?.totalQuestionStats?.easyQuestionCounts ?? 140,
          medium: lc?.totalQuestionStats?.mediumQuestionCounts ?? 226,
          hard: lc?.totalQuestionStats?.hardQuestionCounts ?? 24,
        },
        profileUrl: `https://leetcode.com/u/${
          lc?.userStats?.handle ?? "keshavgarg521"
        }/`,
      },
      {
        platform: "codechef",
        name: "CodeChef",
        handle: cc?.userStats?.handle ?? "keshavgarg521",
        rating: cc?.userStats?.currentRating ?? 1409,
        maxRating: cc?.userStats?.maxRating ?? 1442,
        badge: `${cc?.userStats?.stars ?? 2}-Star`,
        solved: cc?.totalQuestionStats?.totalQuestionCounts ?? 73,
        contests:
          cc?.contestActivityStats?.contestActivityList?.length ?? 19,
        profileUrl: `https://www.codechef.com/users/${
          cc?.userStats?.handle ?? "keshavgarg521"
        }`,
      },
      {
        platform: "codeforces",
        name: "Codeforces",
        handle: cf?.userStats?.handle ?? "keshavgarg521",
        rating: cf?.userStats?.currentRating ?? 1051,
        maxRating: cf?.userStats?.maxRating ?? 1116,
        badge: cf?.userStats?.rank
          ? `${cf.userStats.rank} • ${cf.userStats?.maxRating ?? 1116} Peak`
          : "Newbie • 1116 Peak",
        solved: cf?.totalQuestionStats?.totalQuestionCounts ?? 160,
        contests:
          cf?.contestActivityStats?.contestActivityList?.length ?? 22,
        profileUrl: `https://codeforces.com/profile/${
          cf?.userStats?.handle ?? "keshavgarg521"
        }`,
      },
      {
        platform: "gfg",
        name: "GeeksforGeeks",
        handle: gfg?.userStats?.handle ?? "keshavg2e62",
        rating: null,
        maxRating: null,
        badge: "DSA Practice",
        solved: gfg?.totalQuestionStats?.totalQuestionCounts ?? 63,
        contests: null,
        profileUrl: "https://codolio.com/profile/keshavgarg@52",
      },
      {
        platform: "codestudio",
        name: "Code360 / Studio",
        handle: "keshavgarg521",
        rating: null,
        maxRating: null,
        badge: "Problem Solving",
        solved: cs?.totalQuestionStats?.totalQuestionCounts ?? 34,
        contests: null,
        profileUrl: "https://codolio.com/profile/keshavgarg@52",
      },
    ];

    return {
      totalSolved: totalSolved > 0 ? totalSolved : FALLBACK_CODOLIO.totalSolved,
      source: "live",
      lastSynced: "Live via Codolio API",
      platforms,
    };
  } catch {
    return FALLBACK_CODOLIO;
  }
}
