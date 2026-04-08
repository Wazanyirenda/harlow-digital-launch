import { useEffect } from "react";

export const useScrollReveal = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const observeAll = (root: ParentNode = document) => {
      root.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    };

    observeAll();

    // Capture reveal elements that mount later (e.g. after async data fetch)
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;

          if (node.classList.contains("reveal")) {
            obs.observe(node);
          }
          observeAll(node);
        });
      });
    });

    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      obs.disconnect();
    };
  }, []);
};
