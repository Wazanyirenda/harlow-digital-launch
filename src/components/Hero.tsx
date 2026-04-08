import { useState, useRef } from "react";
import { Play, Pause } from "@phosphor-icons/react";

interface HeroProps {
  /** Drop your own video in /public and pass "/your-video.mp4" */
  videoSrc?: string;
}

const STOCK_VIDEO =
  "https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_25fps.mp4";

const Hero = ({ videoSrc = STOCK_VIDEO }: HeroProps) => {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
    setPaused((p) => !p);
  };

  return (
    <section
      className="relative overflow-hidden"
      style={{ height: "min(100dvh, 920px)", minHeight: "540px" }}
    >
      {/* ── Video background ── */}
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover object-center"
        aria-hidden="true"
      />

      {/* ── Overlays ── */}
      <div className="absolute inset-0" style={{ background: "rgba(2,7,16,0.45)" }} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent 40%, rgba(4,10,22,0.55) 75%, rgba(4,10,22,0.82) 100%)",
        }}
      />

      {/* ── Hero card — bottom-left, solid blue ── */}
      <div className="absolute left-4 right-4 bottom-6 sm:left-6 sm:right-auto sm:bottom-8 md:left-[60px] md:bottom-[9%] max-w-[560px] animate-slide-up">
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
            The digital partner every African business deserves.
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
        onClick={togglePlay}
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="absolute right-4 top-4 sm:right-6 sm:top-6 md:top-auto md:bottom-[10%] md:right-[60px] rounded-full flex items-center justify-center cursor-pointer transition-all z-10"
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
        {paused
          ? <Play size={20} weight="fill" className="text-[#060d1a] ml-0.5" />
          : <Pause size={20} weight="fill" className="text-[#060d1a]" />
        }
      </button>
    </section>
  );
};

export default Hero;
