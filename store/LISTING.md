# Chrome Web Store listing

Copy these into the Developer Dashboard.

## Store listing

**Name** (from manifest): Change youtube font

**Summary** (from manifest description, max 132 chars):
Brings back Roboto for YouTube titles by removing the new condensed "YouTube Marquee" font.

**Category:** Accessibility (alternative: Fun / Tools)

**Language:** English

**Description:**

YouTube recently switched video titles, channel names and headings to a condensed font called "YouTube Marquee". Many people find it squashed and harder to read.

Change youtube font brings back Roboto, the font YouTube used before.

How it works
• YouTube loads the new font from a single stylesheet, and every style that uses it already lists Roboto as the fallback.
• This extension removes the new font from that request as the page loads, so YouTube shows Roboto instead.
• Nothing else on the page changes.

Turn it off any time from the toolbar icon. The page switches back instantly, no reload needed.

Privacy
• Only permission is storage, to remember the on/off setting
• No data collected, stored or sent
• Runs only on youtube.com and youtube-nocookie.com

Open source: https://github.com/rajitha302/change-youtube-font

**Graphic assets**
- Store icon: src/icons/icon-128.png
- Screenshot (1280x800): store/screenshot-1280x800.png
- Small promo tile (440x280): store/promo-440x280.png

## Privacy practices tab

**Single purpose:**
Changes the font of titles on YouTube back to Roboto by removing YouTube's "YouTube Marquee" web font from the page's font request.

**Permission justification:**
- storage: remembers whether the user switched the extension on or off in its popup. Nothing else is stored.
- Host access (youtube.com, youtube-nocookie.com): the content script runs only on these pages, which is required to change the font on them.

**Remote code:** No, I am not using remote code.

**Data usage:** Collects none of the listed data types. Tick all three certifications.

**Privacy policy URL:**
https://github.com/rajitha302/change-youtube-font/blob/main/PRIVACY.md

## Distribution

**Visibility:** Public
**Regions:** All regions
**Pricing:** Free
