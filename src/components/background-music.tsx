"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ambient theme track. Tries to autoplay on load; browsers block audible
 * autoplay until a gesture, so we also start it on the first interaction and
 * expose a manual play/pause toggle in the bottom-right corner.
 */
export function BackgroundMusic({
  src = "/assets/song.mp3",
  volume = 0.6,
}: {
  src?: string;
  volume?: number;
}) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    a.volume = volume;
    a.loop = true;
    a.load();

    let done = false;
    const start = () => {
      if (done) return;
      a.play()
        .then(() => {
          done = true;
          cleanupGestures();
        })
        .catch(() => {});
    };

    const cleanupGestures = () => {
      a.removeEventListener("canplay", start);
      a.removeEventListener("loadeddata", start);
      window.removeEventListener("pointerdown", start, true);
      window.removeEventListener("keydown", start, true);
      window.removeEventListener("touchstart", start, true);
      window.removeEventListener("wheel", start, true);
    };

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);

    a.addEventListener("canplay", start);
    a.addEventListener("loadeddata", start);
    start();

    // fallback: the very first user gesture (capture phase = earliest possible)
    window.addEventListener("pointerdown", start, true);
    window.addEventListener("keydown", start, true);
    window.addEventListener("touchstart", start, { capture: true, passive: true });
    window.addEventListener("wheel", start, { capture: true, passive: true });

    return () => {
      cleanupGestures();
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
    };
  }, [volume]);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  return (
    <>
      <audio ref={ref} src={src} preload="auto" autoPlay loop />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        title={playing ? "Nox (pause)" : "Lumos (play)"}
        className={`music-btn fixed bottom-[clamp(16px,4vw,34px)] right-[clamp(16px,4vw,34px)] z-50 grid h-[62px] w-[62px] cursor-pointer place-items-center rounded-full border-0${playing ? " playing" : ""}`}
      >
        {playing ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
            <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5.5v13a1 1 0 0 0 1.54.84l10-6.5a1 1 0 0 0 0-1.68l-10-6.5A1 1 0 0 0 8 5.5Z" />
          </svg>
        )}
      </button>
    </>
  );
}
