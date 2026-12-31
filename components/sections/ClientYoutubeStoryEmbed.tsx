"use client";

import { useEffect, useRef, useState } from "react";
import {
  bansalLawyersYouTubeChannelUrl,
  youtubeVideoThumbnailUrl,
  youtubeVideoWatchUrl,
} from "@/lib/bansal-lawyers-youtube-channel";

type ClientYoutubeStoryEmbedProps = {
  videoId?: string;
  title: string;
};

export function ClientYoutubeStoryEmbed({ videoId, title }: ClientYoutubeStoryEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState<string | null>(null);
  const thumbRef = useRef<HTMLElement | null>(null);
  const watchHref = videoId ? youtubeVideoWatchUrl(videoId) : bansalLawyersYouTubeChannelUrl;
  const resolvedThumbSrc = videoId ? youtubeVideoThumbnailUrl(videoId) : "/images/collins-street-office.webp";

  useEffect(() => {
    const node = thumbRef.current;
    if (!node) return;

    let cancelled = false;
    const loadThumb = () => {
      if (!cancelled) setThumbSrc(resolvedThumbSrc);
    };

    const observe = () => {
      if (!("IntersectionObserver" in window)) {
        loadThumb();
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadThumb();
            observer.disconnect();
          }
        },
        { rootMargin: "200px 0px" },
      );
      observer.observe(node);
      return () => observer.disconnect();
    };

    let stopObserving: (() => void) | undefined;
    const startLazyLoad = () => {
      stopObserving = observe();
    };

    if (document.readyState === "complete") {
      startLazyLoad();
    } else {
      window.addEventListener("load", startLazyLoad, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", startLazyLoad);
      stopObserving?.();
    };
  }, [resolvedThumbSrc]);

  if (videoId && playing) {
    return (
      <iframe
        className="client-video-stories__iframe"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  const inner = (
    <>
      {thumbSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="client-video-stories__thumb-img"
          src={thumbSrc}
          alt=""
          width={480}
          height={360}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      ) : (
        <span className="client-video-stories__thumb-placeholder" aria-hidden="true" />
      )}
      <span className="client-video-stories__play" aria-hidden="true">
        <svg viewBox="0 0 68 48" width="68" height="48">
          <path
            className="client-video-stories__play-bg"
            d="M66.52 7.74a8.01 8.01 0 0 0-5.64-5.66C55.79 1 34 1 34 1S12.21 1 7.12 2.08a8.01 8.01 0 0 0-5.64 5.66C.4 12.83 0 24 0 24s.4 11.17 1.48 16.26a8.01 8.01 0 0 0 5.64 5.66C12.21 47 34 47 34 47s21.79 0 26.88-1.08a8.01 8.01 0 0 0 5.64-5.66C67.6 35.17 68 24 68 24s-.4-11.17-1.48-16.26z"
          />
          <path className="client-video-stories__play-icon" d="M45 24 27 14v20" />
        </svg>
      </span>
      <span className="client-video-stories__youtube-label">Watch on YouTube</span>
    </>
  );

  if (videoId) {
    return (
      <button
        ref={(node) => {
          thumbRef.current = node;
        }}
        type="button"
        className="client-video-stories__thumb"
        onClick={() => setPlaying(true)}
        aria-label={`Play video: ${title}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      ref={(node) => {
        thumbRef.current = node;
      }}
      className="client-video-stories__thumb client-video-stories__thumb--link"
      href={watchHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch on Bansal Lawyers YouTube: ${title}`}
    >
      {inner}
    </a>
  );
}
