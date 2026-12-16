/**
 * Change youtube font
 *
 * YouTube loads its "YouTube Marquee" title font from a Google Fonts
 * stylesheet. Every rule that uses it lists Roboto as the fallback, so
 * removing Marquee from that request makes all titles fall back to Roboto.
 * Switching the extension off puts the original request back.
 */
(() => {
  "use strict";

  const MARQUEE = /^YouTube Marquee\b/i;
  const LINK_SELECTOR = 'link[href*="fonts.googleapis.com"]';
  const ORIGINAL = "data-change-youtube-font-original";
  const ROOT_FLAG = "data-change-youtube-font";

  // On by default so the font is removed before the setting has loaded.
  let enabled = true;

  /** Returns the URL without Marquee families, null if nothing is left, or undefined if unchanged. */
  function rewrite(href) {
    let url;
    try {
      url = new URL(href, location.href);
    } catch {
      return undefined;
    }
    if (url.hostname !== "fonts.googleapis.com") return undefined;

    // css2 uses one "family" param per font; the legacy css API joins them with "|".
    const families = url.searchParams.getAll("family").flatMap((f) => f.split("|"));
    if (!families.some((f) => MARQUEE.test(f))) return undefined;

    const kept = families.filter((f) => !MARQUEE.test(f));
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
    if (!enabled || link.hasAttribute(ORIGINAL)) return;
    const href = link.getAttribute("href");
    if (!href) return;
    const next = rewrite(href);
    if (next === undefined) return;

    link.setAttribute(ORIGINAL, href);
    if (next === null) link.disabled = true;
    else link.setAttribute("href", next);
  }

  function restoreLink(link) {
    const original = link.getAttribute(ORIGINAL);
    if (original === null) return;
    link.removeAttribute(ORIGINAL);
    link.disabled = false;
    if (link.getAttribute("href") !== original) link.setAttribute("href", original);
  }

  function scan(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches(LINK_SELECTOR)) fixLink(node);
    node.querySelectorAll(LINK_SELECTOR).forEach(fixLink);
  }

  function apply(next) {
    enabled = next;
    const root = document.documentElement;
    if (enabled) {
      root.setAttribute(ROOT_FLAG, "on");
      scan(root);
    } else {
      root.removeAttribute(ROOT_FLAG);
      root.querySelectorAll(`[${ORIGINAL}]`).forEach(restoreLink);
    }
  }

  new MutationObserver((mutations) => {
    if (!enabled) return;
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

  apply(true);

  chrome.storage.sync.get({ enabled: true }).then(({ enabled: saved }) => {
    if (saved !== enabled) apply(saved);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && "enabled" in changes) apply(changes.enabled.newValue !== false);
  });
})();
