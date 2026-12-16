// Runs src/content.js against a minimal fake DOM. Usage: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../src/content.js", import.meta.url), "utf8");

function fakeLink(href) {
  const attrs = { href };
  return {
    nodeType: 1,
    removed: false,
    getAttribute: (k) => attrs[k] ?? null,
    setAttribute: (k, v) => (attrs[k] = v),
    remove() { this.removed = true; },
    matches: (sel) => sel.includes("fonts.googleapis.com") && String(attrs.href).includes("fonts.googleapis.com"),
    querySelectorAll: () => [],
    get href() { return attrs.href; },
  };
}

function run(links) {
  const root = {
    nodeType: 1,
    matches: () => false,
    querySelectorAll: () => links.filter((l) => l.matches("fonts.googleapis.com")),
  };
  const context = {
    URL,
    Node: { ELEMENT_NODE: 1 },
    location: { href: "https://www.youtube.com/" },
    document: { documentElement: root },
    MutationObserver: class { observe() {} },
  };
  vm.runInNewContext(source, context);
  return links;
}

test("removes Marquee from a css2 request and keeps Roboto", () => {
  const [l] = run([fakeLink("https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=YouTube+Marquee:opsz,wdth,wght@9..72,25..125,300..800&display=swap")]);
  const url = new URL(l.href);
  assert.deepEqual(url.searchParams.getAll("family"), ["Roboto:wght@300;400;500;700"]);
  assert.equal(url.searchParams.get("display"), "swap");
  assert.equal(l.removed, false);
});

test("removes a link that only loads Marquee", () => {
  const [l] = run([fakeLink("https://fonts.googleapis.com/css2?family=YouTube+Marquee:wght@600")]);
  assert.equal(l.removed, true);
});

test("handles the legacy pipe-separated css API", () => {
  const [l] = run([fakeLink("https://fonts.googleapis.com/css?family=Roboto:400|YouTube+Marquee:600")]);
  assert.equal(new URL(l.href).searchParams.get("family"), "Roboto:400");
});

test("leaves unrelated font links alone", () => {
  const href = "https://fonts.googleapis.com/css?family=Roboto+Mono:400";
  const [l] = run([fakeLink(href)]);
  assert.equal(l.href, href);
  assert.equal(l.removed, false);
});
