"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Scroll-scrubbed cinematic. The pre-rendered "First Task" sequence is pinned
 * and its `currentTime` is driven by scroll progress. Nothing else on screen —
 * just the film, scrubbed by the scroll.
 */

const START = 0;
const FALLBACK_DURATION = 35;

export function Cinematic() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const v = video.current;
      if (!v) return;

      let end = FALLBACK_DURATION;
      const onMeta = () => {
        end = v.duration || FALLBACK_DURATION;
      };
      v.addEventListener("loadedmetadata", onMeta);
      if (v.readyState >= 1) onMeta();

      // nudge the decoder so the first seek is instant
      v.play().then(() => v.pause()).catch(() => {});

      let hintHidden = false;
      const apply = (p: number) => {
        const t = START + p * (end - START);
        if (Number.isFinite(t) && !v.seeking) v.currentTime = t;

        if (hint.current && !hintHidden && p > 0.01) {
          hint.current.style.opacity = "0";
          hintHidden = true;
        }
      };

      apply(0);

      gsap.to(
        {},
        {
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=600%",
            scrub: 1,
            pin: ".cine-stage",
            onUpdate: (self) => apply(self.progress),
          },
        }
      );

      return () => v.removeEventListener("loadedmetadata", onMeta);
    },
    { scope: root }
  );

  return (
    <section
      id="film"
      ref={root}
      className="cine-root relative"
      style={{ minHeight: "700vh" }}
    >
      <div className="cine-stage relative flex h-screen h-[100dvh] items-center justify-center overflow-hidden bg-black">
        <video
          ref={video}
          className="cine-video absolute inset-0 h-full w-full object-cover md:object-contain"
          src="/video/cinematic-scrub.mp4"
          poster="/video/cine-poster.jpg"
          muted
          playsInline
          preload="auto"
          disableRemotePlayback
        />

        {/* reduced-motion / no-JS fallback */}
        <div className="cine-fallback absolute inset-0 hidden items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/video/cine-poster.jpg"
            alt="The First Task"
            className="h-full w-full object-cover md:object-contain"
          />
        </div>

        {/* edge vignette for depth */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_58%,rgba(0,0,0,0.6)_100%)]" />

        {/* scroll hint, fades on first scroll */}
        <div
          ref={hint}
          className="pointer-events-none absolute bottom-[6vh] left-1/2 -translate-x-1/2 text-center font-display text-xs uppercase tracking-[0.3em] text-gold/80 transition-opacity duration-500"
        >
          Scroll
          <span className="mx-auto mt-3 block h-7 w-px bg-gradient-to-b from-gold/70 to-transparent" />
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .cine-root { min-height: auto !important; }
          .cine-stage { position: static; height: 100dvh; }
          .cine-video { display: none; }
          .cine-fallback { display: flex !important; }
        }
      `}</style>
    </section>
  );
}
