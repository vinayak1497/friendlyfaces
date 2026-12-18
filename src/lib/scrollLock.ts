import { getLenis } from "@/lib/lenis";

/**
 * Reference-counted body scroll lock.
 *
 * Several overlays can need the page frozen at the same time (logo intro, page
 * curtain, mobile menu, evidence viewer, event lightbox). A single shared
 * `ff-locked` class made those owners fight each other: whichever closed last
 * could unlock the page, or a lock added outside an effect could be left behind
 * forever. Tracking owners instead keeps `body.ff-locked` and Lenis' stopped
 * state in sync with the set of overlays that are actually open.
 */
const owners = new Set<string>();

function sync() {
  if (typeof document === "undefined") return;
  const locked = owners.size > 0;
  document.body.classList.toggle("ff-locked", locked);
  const lenis = getLenis();
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

/** Freeze page scroll on behalf of `owner`. Repeated calls are no-ops. */
export function lockScroll(owner: string) {
  if (typeof document === "undefined" || owners.has(owner)) return;
  owners.add(owner);
  sync();
}

/** Release `owner`'s lock. Unknown/already-released owners are ignored. */
export function unlockScroll(owner: string) {
  if (typeof document === "undefined" || !owners.delete(owner)) return;
  sync();
}
