# Change youtube font

[![Latest release](https://img.shields.io/github/v/release/rajitha302/change-youtube-font)](https://github.com/rajitha302/change-youtube-font/releases/latest)
[![GitHub stars](https://img.shields.io/github/stars/rajitha302/change-youtube-font?style=flat)](https://github.com/rajitha302/change-youtube-font/stargazers)
[![License](https://img.shields.io/github/license/rajitha302/change-youtube-font)](LICENSE)

A Chrome extension that brings back the original Roboto font for YouTube titles.

In late 2026 YouTube switched video titles, channel names and headings to a
condensed font called **YouTube Marquee**. This extension removes it, so
everything falls back to Roboto, the font YouTube used before.

![Before and after: the same YouTube titles in the condensed YouTube Marquee font on the left and in Roboto on the right](store/screenshot-1280x800.png)

## The popup

Click the toolbar icon to switch it on or off. Open YouTube tabs update
instantly, and the icon shows an **OFF** badge while it's off.

<img src="docs/popup.png" alt="Extension popup with the &quot;Use the Original Font&quot; switch turned on and a five-star rating row" width="280">

## How it works

YouTube loads Marquee from a single Google Fonts stylesheet, and every style
rule that uses it lists Roboto as the fallback. The content script
([`src/content.js`](src/content.js)) removes Marquee from that stylesheet
request as the page loads, so the browser never downloads it and uses Roboto
instead. [`src/content.css`](src/content.css) is a backup that forces Roboto on
the main title elements.

- Only permission is `storage`, to remember the on/off setting
- No data collected (see [PRIVACY.md](PRIVACY.md))
- Runs only on `youtube.com` and `youtube-nocookie.com`

## Install (developer mode)

1. Download the latest zip from [Releases](https://github.com/rajitha302/change-youtube-font/releases/latest)
   and unzip it, or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the unzipped folder, or the `src` folder
   if you cloned the repository (not the repository root).
4. Refresh any open YouTube tabs.

## Development

Requires Node.js 18+ (for tests) and Google Chrome on macOS (for icons).

```bash
npm test          # run the unit tests
npm run icons     # regenerate icons and promo tile from scripts/icon.html (needs Chrome)
npm run screenshot # regenerate docs/popup.png from src/popup.html (needs Chrome)
npm run package   # test, then build dist/change-youtube-font-<version>.zip
```

The zip from `npm run package` is ready to upload to the Chrome Web Store.
Bump `version` in `src/manifest.json` (and `package.json`) before each release.

## License

[MIT](LICENSE)
