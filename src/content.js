/**
 * Change youtube font
 *
 * YouTube loads its "YouTube Marquee" title font from a Google Fonts
 * stylesheet. Every rule that uses it lists Roboto as the fallback, so
 * removing Marquee from that request makes all titles fall back to Roboto.
 * The page's own styles stay untouched.
 */
(() => {
  "use strict";

  const MARQUEE = /^YouTube Marquee\b/i;
  const LINK_SELECTOR = 'link[href*="fonts.googleapis.com"]';

  /** Returns the URL without Marquee families, null to drop it, or undefined if unchanged. */
  function rewrite(href) {
    let url;
    try {
      url = new URL(href, location.href);
    } catch {
      return undefined;
    }
    if (url.hostname !== "fonts.googleapis.com") return undefined;

    const families = url.searchParams.getAll("family");
    // css2 uses one "family" param per font; the legacy css API joins them with "|".
    const split = families.flatMap((f) => f.split("|"));
    if (!split.some((f) => MARQUEE.test(f))) return undefined;

    const kept = split.filter((f) => !MARQUEE.test(f));
    if (kept.length === 0) return null;

    url.searchParams.delete("family");
    if (url.pathname.startsWith("/css2")) {
      kept.forEach((f) => url.searchParams.append("family", f));
    } else {
      url.searchParams.set("family", kept.join("|"));
    }
    return url.toString();
  }

  function fixLink(link) {
    const href = link.getAttribute("href");
    if (!href) return;
    const next = rewrite(href);
    if (next === undefined) return;
    if (next === null) link.remove();
    else link.setAttribute("href", next);
  }

  function scan(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches(LINK_SELECTOR)) fixLink(node);
    node.querySelectorAll(LINK_SELECTOR).forEach(fixLink);
  }

  scan(document.documentElement);

  new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes") {
        if (m.target.matches?.(LINK_SELECTOR)) fixLink(m.target);
      } else {
        m.addedNodes.forEach(scan);
      }
    }
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["href"],
  });
})();
