import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";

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

  const [slotClip, setSlotClip] = useState<[number, number | null]>([0, null]);
  const [visible, setVisible] = useState<0 | 1>(0);
  const [playHiddenToken, setPlayHiddenToken] = useState(0);

  const r0 = useRef<HTMLVideoElement>(null);
  const r1 = useRef<HTMLVideoElement>(null);
  const visibleRef = useRef<0 | 1>(0);
  const slotClipRef = useRef<[number, number | null]>(slotClip);
  slotClipRef.current = slotClip;

  useEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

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
  const v1src = videoSrc || slotClip[1] === null ? undefined : HERO_VIDEO_SOURCES[slotClip[1]];

  return (
    <section
      className="on-ink block relative isolate bg-ink"
      style={{ height: "min(92svh, 860px)", minHeight: "600px" }}
    >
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
              style={{ ...transitionStyle, opacity: visible === 0 ? 1 : 0, zIndex: visible === 0 ? 2 : 1 }}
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
              style={{ ...transitionStyle, opacity: visible === 1 ? 1 : 0, zIndex: visible === 1 ? 2 : 1 }}
              aria-hidden="true"
            />
          </>
        )}
      </div>

      {/* A single soft scrim, weighted to the bottom-left where the copy sits */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(to top, hsl(0 0% 3% / 0.94) 0%, hsl(0 0% 3% / 0.78) 30%, hsl(0 0% 3% / 0.5) 55%, hsl(0 0% 3% / 0.3) 78%, hsl(0 0% 3% / 0.45) 100%)",
        }}
      />

      {/* Headline sits at the foot of the frame */}
      <div className="absolute inset-x-0 bottom-0 z-[5] p-7 pb-28 md:p-12 md:pb-36 lg:p-16 lg:pb-40">
        <div className="max-w-[52rem]">
          <h1 className="text-display text-white">
            Technology that builds,{" "}
            <br className="hidden sm:block" />
            secures, and scales.
          </h1>

          <p className="mt-6 max-w-[36rem] text-lead text-white/95">
            Harlow Digital helps businesses and institutions modernize their
            digital operations across Zambia, Sub-Saharan Africa, and the UAE.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn btn-sage">
              Book a free consultation
              <ArrowUpRight size={15} weight="bold" />
            </Link>
            <Link
              to="/services"
              className="btn border-white/70 text-white transition-colors hover:bg-white hover:text-ink"
            >
              Explore our services
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
