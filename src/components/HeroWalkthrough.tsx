import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const POSTER = "/media/hero-poster.jpg";

/**
 * Full-bleed cinematic hero background using the room-walkthrough clip.
 * - Serves 480p on narrow screens / Save-Data; 720p (VP9 webm → H.264 mp4) elsewhere.
 * - Reduced motion → static poster, no video (per handoff).
 * - Muted + playsInline so iOS/Android autoplay isn't blocked.
 * Overlay content is passed as children; a bottom scrim keeps text legible.
 */
export function HeroWalkthrough({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  /**
   * The still frame is shown first and the clip is fetched after it.
   *
   * Both were being pulled at once, so on a phone the picture a visitor is waiting for was queued
   * behind a megabyte of video. Holding the clip back until the first screen has been drawn puts
   * that picture up in about a second, and the clip then replaces it without anybody waiting.
   */
  const [wantsVideo, setWantsVideo] = useState(false);

  const lightweight = useMemo(() => {
    if (typeof window === "undefined") return false;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    let saveData = false;
    if ("connection" in navigator) {
      const conn = navigator.connection; // unknown after `in` narrowing
      if (conn && typeof conn === "object" && "saveData" in conn) {
        saveData = conn.saveData === true;
      }
    }
    return narrow || saveData;
  }, []);

  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setWantsVideo(true);
    };
    // After the browser has finished the work a visitor is actually waiting on.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 2500 })
      : window.setTimeout(start, 600);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && window.requestIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [reduce]);

  useEffect(() => {
    if (!wantsVideo) return;
    const video = videoRef.current;
    if (!video) return;
    video.load();
    video.play().catch(() => {
      /* autoplay blocked, the still frame stays up */
    });
  }, [wantsVideo]);

  return (
    <section
      className={cn(
        "relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#0c0a09]",
        className
      )}
      aria-label="Hero"
    >
      {reduce ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${POSTER})` }}
          aria-hidden
        />
      ) : (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={POSTER}
          aria-hidden
          tabIndex={-1}
        >
          {/*
            The browser picks, not JavaScript. This page is prerendered, so at build time there is no
            window and the old check always fell through to the 720p file: every phone began
            downloading 3.6 MB before any script could swap it for the 1.3 MB one. A media attribute
            is read straight out of the HTML, so the right file is chosen on the first request.
          */}
          {!wantsVideo ? null : lightweight ? (
            <source src="/media/hero-walkthrough-480p.mp4" type="video/mp4" />
          ) : (
            <>
              <source media="(max-width: 767px)" src="/media/hero-walkthrough-480p.mp4" type="video/mp4" />
              <source media="(min-width: 768px)" src="/media/hero-walkthrough-720p.webm" type="video/webm" />
              <source media="(min-width: 768px)" src="/media/hero-walkthrough-720p.mp4" type="video/mp4" />
            </>
          )}
        </video>
      )}

      {/* Scrim — keeps the headline legible over bright interiors */}
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          background:
            "linear-gradient(to top, rgba(12,10,9,.80) 0%, rgba(12,10,9,.34) 45%, rgba(12,10,9,.30) 100%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
