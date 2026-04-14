import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Play, Pause } from "@phosphor-icons/react";

interface HeroProps {
  /** Drop your own video in /public and pass "/your-video.mp4" to override the stock playlist */
  videoSrc?: string;
}

/**
 * Pexels stock footage (HD). Page URLs for attribution:
 * - EqualStock IN — factory: https://www.pexels.com/video/female-factory-worker-at-her-desk-in-textile-mill-31369727/
 * - Kampus — discussion: https://www.pexels.com/video/colleagues-having-discussion-8632191/
 * - Kampus — office: https://www.pexels.com/video/people-working-in-a-office-8631878/
 * - Jakub Zerdzicki — coding desk: https://www.pexels.com/video/modern-desktop-coding-setup-with-neon-glow-34279721/
 */
const HERO_VIDEO_SOURCES = [
  "https://videos.pexels.com/video-files/31369727/31369727-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/8632191/8632191-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/8631878/8631878-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/34279721/34279721-hd_1920_1080_25fps.mp4",
] as const;

const CROSSFADE_MS = 900;

const Hero = ({ videoSrc }: HeroProps) => {
  const isPlaylist = !videoSrc;

  /** Clip index loaded in each layer; null = slot unused until first transition */
  const [slotClip, setSlotClip] = useState<[number, number | null]>([0, null]);
  /** Which layer is on top (opacity 1) and should receive controls */
  const [visible, setVisible] = useState<0 | 1>(0);
  const [isPaused, setIsPaused] = useState(true);

  /** Bumps after assigning the next clip to the hidden layer so we can play() after commit */
  const [playHiddenToken, setPlayHiddenToken] = useState(0);

  const r0 = useRef<HTMLVideoElement>(null);
  const r1 = useRef<HTMLVideoElement>(null);
  const visibleRef = useRef<0 | 1>(0);
  /** Keeps latest slotClip for useLayoutEffect (runs before useEffect sync) */
  const slotClipRef = useRef<[number, number | null]>(slotClip);
  slotClipRef.current = slotClip;

  useEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

  const getActiveVideo = useCallback(() => {
    if (videoSrc) return r0.current;
    return visible === 0 ? r0.current : r1.current;
  }, [videoSrc, visible]);

  useEffect(() => {
    const el = getActiveVideo();
    if (!el) return;

    const syncPaused = () => setIsPaused(el.paused);

    el.addEventListener("play", syncPaused);
    el.addEventListener("pause", syncPaused);
    syncPaused();

    return () => {
      el.removeEventListener("play", syncPaused);
      el.removeEventListener("pause", syncPaused);
    };
  }, [getActiveVideo, videoSrc, visible, slotClip]);

  const togglePlay = useCallback(async () => {
    const el = getActiveVideo();
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
      } catch {
        /* autoplay policy or missing source */
      }
    } else {
      el.pause();
      if (isPlaylist) {
        r0.current?.pause();
        r1.current?.pause();
      }
    }
  }, [getActiveVideo, isPlaylist]);

  const advanceOnError = useCallback(() => {
    if (!isPlaylist) return;
    setSlotClip(([a, b]) => {
      const v = visibleRef.current;
      const cur = v === 0 ? a : b!;
      const next = (cur + 1) % HERO_VIDEO_SOURCES.length;
      if (v === 0) return [next, b] as [number, number | null];
      return [a, next] as [number, number | null];
    });
  }, [isPlaylist]);

  const onActiveEnded = useCallback(() => {
    if (!isPlaylist) return;

    setSlotClip((prev) => {
      const v = visibleRef.current;
      const cur = v === 0 ? prev[0] : prev[1]!;
      const nextIdx = (cur + 1) % HERO_VIDEO_SOURCES.length;
      const hidden = (1 - v) as 0 | 1;
      const next: [number, number | null] = [...prev];
      next[hidden] = nextIdx;
      return next;
    });
    setPlayHiddenToken((t) => t + 1);
  }, [isPlaylist]);

  useLayoutEffect(() => {
    if (!isPlaylist || playHiddenToken === 0) return;

    const hidden = (1 - visibleRef.current) as 0 | 1;
    const clipIdx = slotClipRef.current[hidden];
    if (clipIdx === null) return;

    const el = hidden === 0 ? r0.current : r1.current;
    if (!el) return;

    const onPlaying = () => {
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("error", onErr);
      setVisible(hidden);
      const out = hidden === 0 ? r1.current : r0.current;
      window.setTimeout(() => out?.pause(), CROSSFADE_MS + 80);
    };

    const onErr = () => {
      el.removeEventListener("playing", onPlaying);
      el.removeEventListener("error", onErr);
      advanceOnError();
    };

    el.addEventListener("playing", onPlaying, { once: true });
    el.addEventListener("error", onErr, { once: true });

    el.play().catch(() => {
      el.removeEventListener("playing", onPlaying);
      advanceOnError();
    });
  }, [playHiddenToken, isPlaylist, advanceOnError]);

  const baseVideoClass =
    "absolute inset-0 h-full w-full object-cover object-center transition-opacity ease-in-out";
  const transitionStyle = { transitionDuration: `${CROSSFADE_MS}ms` };

  const v0src = videoSrc ?? (slotClip[0] !== null ? HERO_VIDEO_SOURCES[slotClip[0]] : undefined);
  const v1src =
    videoSrc || slotClip[1] === null ? undefined : HERO_VIDEO_SOURCES[slotClip[1]];

  return (
    <section
      className="relative bg-[#040a16]"
      style={{ height: "min(100svh, 920px)", minHeight: "540px" }}
    >
      {/* overflow-hidden confined to the video layer only — never clips the hero card */}
      <div className="absolute inset-0 overflow-hidden">
        {videoSrc ? (
          <video
            ref={r0}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className={baseVideoClass}
            style={{ ...transitionStyle, opacity: 1, zIndex: 2 }}
            aria-hidden="true"
          />
        ) : (
          <>
            <video
              ref={r0}
              src={v0src}
              autoPlay
              muted
              playsInline
              loop={false}
              onEnded={visible === 0 ? onActiveEnded : undefined}
              onError={visible === 0 ? advanceOnError : undefined}
              className={baseVideoClass}
              style={{
                ...transitionStyle,
                opacity: visible === 0 ? 1 : 0,
                zIndex: visible === 0 ? 2 : 1,
              }}
              aria-hidden="true"
            />
            <video
              ref={r1}
              src={v1src}
              muted
              playsInline
              loop={false}
              onEnded={visible === 1 ? onActiveEnded : undefined}
              onError={visible === 1 ? advanceOnError : undefined}
              className={baseVideoClass}
              style={{
                ...transitionStyle,
                opacity: visible === 1 ? 1 : 0,
                zIndex: visible === 1 ? 2 : 1,
              }}
              aria-hidden="true"
            />
          </>
        )}
      </div>

      {/* ── Overlays ── */}
      <div className="absolute inset-0 z-[3]" style={{ background: "rgba(2,7,16,0.45)" }} />
      <div
        className="absolute inset-0 pointer-events-none z-[4]"
        style={{
          background:
            "linear-gradient(180deg, transparent 40%, rgba(4,10,22,0.55) 75%, rgba(4,10,22,0.82) 100%)",
        }}
      />

      {/* ── Hero card — bottom-left, solid blue ── */}
      <div className="absolute left-4 right-4 max-sm:bottom-[calc(12rem+env(safe-area-inset-bottom,0px))] sm:left-6 sm:right-auto sm:bottom-8 md:left-[60px] md:bottom-[9%] max-w-[560px] z-[5] animate-slide-up">
        <div
          style={{
            background: "hsl(var(--blue))",
            padding: "clamp(20px, 3.2vw, 52px) clamp(18px, 3vw, 52px)",
          }}
          className="shadow-[0_20px_48px_rgba(0,0,0,0.28)]"
        >
          <h1
            className="font-head font-extrabold leading-[1.06] tracking-tight text-white mb-4"
            style={{ fontSize: "clamp(24px, 5vw, 44px)" }}
          >
            Technology that helps organizations build, secure, and scale.
          </h1>
          <p
            className="font-light leading-relaxed text-white/80"
            style={{ fontSize: "clamp(13px, 2.3vw, 16px)" }}
          >
            Harlow Digital helps businesses and institutions build, secure, and modernize their digital operations across Zambia, Sub-Saharan Africa, and the UAE.
          </p>
        </div>
      </div>

      {/* ── Pause / Play button — large circle, right side ── */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPaused ? "Play background video" : "Pause background video"}
        className="absolute right-4 top-4 sm:right-6 sm:top-6 md:top-auto md:bottom-[10%] md:right-[60px] rounded-full flex items-center justify-center cursor-pointer transition-all z-[6]"
        style={{
          width: "clamp(48px, 6vw, 64px)",
          height: "clamp(48px, 6vw, 64px)",
          background: "rgba(255,255,255,0.95)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.25)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.background = "#ffffff";
          (e.currentTarget as HTMLElement).style.transform = "scale(1.06)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.95)";
          (e.currentTarget as HTMLElement).style.transform = "scale(1)";
        }}
      >
        {isPaused ? (
          <Play size={20} weight="fill" className="text-[#060d1a] ml-0.5" />
        ) : (
          <Pause size={20} weight="fill" className="text-[#060d1a]" />
        )}
      </button>
    </section>
  );
};

export default Hero;
