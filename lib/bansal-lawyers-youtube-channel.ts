const BANSAL_LAWYERS_VIDEOS_URL = "https://www.youtube.com/@BansalLawyers/videos";

/** Used when YouTube HTML cannot be fetched (e.g. bot block); keep in sync with channel uploads. */
const FALLBACK_LATEST_VIDEO_IDS = ["ERvBaZ1Bres", "P9ovKhZmyps", "hnEqefdKNu0"] as const;

/** Latest uploads on https://www.youtube.com/@BansalLawyers (newest first). */
export async function getBansalLawyersLatestYoutubeVideoIds(limit = 3): Promise<string[]> {
  try {
    const response = await fetch(BANSAL_LAWYERS_VIDEOS_URL, {
      next: { revalidate: 60 * 60 * 6 },
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; BansalLawyersSite/1.0; +https://www.bansallawyers.com.au)",
        "Accept-Language": "en-AU,en;q=0.9",
      },
    });

    if (!response.ok) {
      return [];
    }

    const html = await response.text();
    const ids: string[] = [];
    const re = /"videoId":"([a-zA-Z0-9_-]{11})"/g;
    let match: RegExpExecArray | null;

    while ((match = re.exec(html)) && ids.length < limit) {
      const id = match[1];
      if (!ids.includes(id)) {
        ids.push(id);
      }
    }

    if (ids.length >= limit) {
      return ids.slice(0, limit);
    }

    for (const fallbackId of FALLBACK_LATEST_VIDEO_IDS) {
      if (ids.length >= limit) break;
      if (!ids.includes(fallbackId)) ids.push(fallbackId);
    }

    return ids.slice(0, limit);
  } catch {
    return [...FALLBACK_LATEST_VIDEO_IDS].slice(0, limit);
  }
}

export const bansalLawyersYouTubeChannelUrl = "https://www.youtube.com/@BansalLawyers";

export function youtubeVideoWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function youtubeVideoThumbnailUrl(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}