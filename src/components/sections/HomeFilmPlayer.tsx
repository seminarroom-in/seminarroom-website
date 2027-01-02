"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function HomeFilmPlayer({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;
    try {
      await el.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, []);

  return (
    <div className={cn("mx-auto w-full max-w-[20.5rem]", className)}>
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-brand-950 shadow-elevated">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 z-10 h-32 w-32 rounded-full border border-white/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-3 top-6 z-10 h-20 w-20 rounded-full border border-accent/25"
        />
        <div className="relative aspect-[4/5]">
          <video
            ref={videoRef}
            src="/videos/seminarroom.mp4"
            playsInline
            preload="metadata"
            controls={playing}
            className="h-full w-full object-contain"
            onLoadedData={() => {
              if (videoRef.current?.paused) setPlaying(false);
            }}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              const el = videoRef.current;
              if (el) el.currentTime = 0;
            }}
            title="Seminarroom campus and industry programs"
          >
            Your browser does not support embedded video.
          </video>
          {playing ? null : (
            <button
              type="button"
              onClick={play}
              aria-label="Play Seminarroom film"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-gradient-to-t from-brand-950/75 via-brand-900/20 to-transparent"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink shadow-accent transition-transform duration-300 ease-smooth hover:scale-105">
                <svg viewBox="0 0 24 24" aria-hidden className="ml-1 h-8 w-8">
                  <path fill="currentColor" d="M8.5 6.8v10.4L18 12 8.5 6.8Z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-white">Play film</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
