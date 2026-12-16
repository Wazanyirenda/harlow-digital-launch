import { useEffect } from "react";

/**
 * Reveals `.reveal` elements as they scroll into view.
 *
 * Two deliberate safeguards, because the previous version could leave whole
 * sections permanently invisible:
 *
 * 1. `threshold: 0` — a section taller than the viewport can never reach a
 *    fractional threshold, so it would never reveal. Any pixel on screen
 *    counts now.
 * 2. A failsafe sweep — if anything is still hidden after a short grace
 *    period (observer never fired, element inside a clipped container,
 *    IntersectionObserver unavailable), it is revealed anyway. Content that
 *    cannot be seen is a far worse failure than an animation that is skipped.
 */
export const useScrollReveal = () => {
  useEffect(() => {
    const revealNow = (el: Element) => el.classList.add("in");

    if (typeof IntersectionObserver === "undefined") {
      document.querySelectorAll(".reveal").forEach(revealNow);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          revealNow(e.target);
          obs.unobserve(e.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    const observeAll = (root: ParentNode = document) => {
      root.querySelectorAll(".reveal:not(.in)").forEach((el) => obs.observe(el));
    };

    observeAll();

    // Catch nodes that mount later, e.g. after a CMS fetch resolves.
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.classList.contains("reveal") && !node.classList.contains("in")) {
            obs.observe(node);
          }
          observeAll(node);
        });
      });
    });

    mo.observe(document.body, { childList: true, subtree: true });

    // Failsafe: nothing stays invisible, whatever the observer did.
    const sweep = window.setInterval(() => {
      const vh = window.innerHeight || 0;
      document.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const onScreen = rect.top < vh && rect.bottom > 0;
        const degenerate = rect.height === 0 && rect.width === 0;
        if (onScreen || degenerate) revealNow(el);
      });
    }, 600);

    const hardStop = window.setTimeout(() => {
      window.clearInterval(sweep);
    }, 20000);

    return () => {
      mo.disconnect();
      obs.disconnect();
      window.clearInterval(sweep);
      window.clearTimeout(hardStop);
    };
  }, []);
};
