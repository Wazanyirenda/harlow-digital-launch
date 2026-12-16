import Navbar from "@/components/Navbar";

interface SiteHeaderProps {
  /**
   * Let the page's own hero run full-bleed underneath the header, so the nav
   * capsule floats over it. Used on the homepage, where the hero is video.
   */
  overlay?: boolean;
}

/**
 * Fixed site header. The nav is a floating capsule and the only chrome above
 * the content — the old contact strip is gone, since the same details sit in
 * the footer and it broke the run of rounded blocks.
 */
const SiteHeader = ({ overlay = false }: SiteHeaderProps) => (
  <>
    <header className="fixed inset-x-0 top-0 z-[100] flex w-full min-w-0 max-w-full flex-col overflow-x-clip pt-[env(safe-area-inset-top,0px)]">
      <Navbar overlay={overlay} />
    </header>

    {!overlay && (
      <div
        aria-hidden
        className="pointer-events-none shrink-0"
        style={{ height: "calc(5rem + env(safe-area-inset-top, 0px))" }}
      />
    )}
  </>
);

export default SiteHeader;
