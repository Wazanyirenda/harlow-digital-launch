import { useEffect, useState } from "react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import { cn } from "@/lib/utils";

/** Pixels from top — TopBar only shows when scroll is at or above the fold */
const TOP_THRESHOLD = 8;

const NAV_H = "5rem";
const TOPBAR_H = "2.5rem";

/**
 * Fixed site header: main nav stays pinned; TopBar collapses after scrolling down
 * and only shows again at the very top. Spacer tracks header height.
 */
const SiteHeader = () => {
  const [topBarVisible, setTopBarVisible] = useState(true);

  useEffect(() => {
    const sync = () => {
      const y = Math.max(0, window.scrollY);
      setTopBarVisible(y <= TOP_THRESHOLD);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  useEffect(() => {
    queueMicrotask(() => window.dispatchEvent(new Event("resize")));
  }, [topBarVisible]);

  const spacerHeight = topBarVisible
    ? `calc(${TOPBAR_H} + ${NAV_H} + env(safe-area-inset-top, 0px))`
    : `calc(${NAV_H} + env(safe-area-inset-top, 0px))`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] flex w-full max-w-full min-w-0 flex-col overflow-x-clip pt-[env(safe-area-inset-top,0px)]">
        <div
          className={cn(
            "grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out",
            topBarVisible ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <TopBar />
          </div>
        </div>
        <Navbar />
      </header>
      <div
        aria-hidden
        className="pointer-events-none shrink-0 transition-[height] duration-300 ease-out"
        style={{ height: spacerHeight }}
      />
    </>
  );
};

export default SiteHeader;
