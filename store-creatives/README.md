# SWEEPR Deepblock — Store & Marketing Creatives Library (v1.4.0)

All 35 high-resolution creatives across the **5 Website-Inspired Creative Directions** are saved in this folder as strict **24-bit RGB PNGs (`colorType=2`, no alpha transparency)** reflecting shipped **`v1.4.0`** (`36,019` static + `100` OTA DNR rules across `5` MV3 rulesets, `160` CMP frameworks + generic matchers, `229` stripped URL tracker parameters, `18` cryptominer domain blocks, `7-day no-card Pro trial`, YouTube Ad Shield, Element Zapper, and Total Tab & RAM Tamer).

## Folder Structure

- **[`active-listing/`](./active-listing/)** *(Currently live on Chrome Web Store & Firefox AMO — Copy of Alternative 4)*
- **[`alternative-1-website-hero-pearl/`](./alternative-1-website-hero-pearl/)** — *Holographic Pearl & Alabaster Editorial (Direct `website/index.html` Hero Match)*
- **[`alternative-2-laptop-3d-box-studio/`](./alternative-2-laptop-3d-box-studio/)** — *MacBook Pro Frame & 3D Software Box Showcase (`website/order.html` Match)*
- **[`alternative-3-swiss-bento-scorecard/`](./alternative-3-swiss-bento-scorecard/)** — *Swiss Bento Architecture & Live Metric Cards (`website/index.html#features` Match)*
- **[`alternative-4-emerald-obsidian-daylight-split/`](./alternative-4-emerald-obsidian-daylight-split/)** — *Emerald Obsidian Left Panel + Daylight Browser Stage (`website/order.html` Modal + Daylight Browser Split)*
- **[`alternative-5-browser-first-loupe-zoom/`](./alternative-5-browser-first-loupe-zoom/)** — *Full-Width Daylight Browser + Floating Glass Magnifier*

## Assets Inside Each Folder (7 Files per Alternative)

| File Name | Dimensions | Format | Primary Channel Use |
| :--- | :--- | :--- | :--- |
| `slide-1-hero-before-after.png` | `1280 × 800` | 24-bit RGB PNG | Store Slide #1 (Hero YouTube 4K Before/After Split & 7-Day Pro Trial), Reddit/X Hero Post |
| `slide-2-video-streaming.png` | `1280 × 800` | 24-bit RGB PNG | Store Slide #2 (Live Extension Popup UI & 36,019 + 100 Rules Stream Shield), Product Hunt Gallery |
| `slide-3-cookie-autoreject.png` | `1280 × 800` | 24-bit RGB PNG | Store Slide #3 (160 CMP Frameworks + Generic Cookie Auto-Rejector across 9 Locales), Blog/Comparison Visuals |
| `slide-4-scam-shop-search.png` | `1280 × 800` | 24-bit RGB PNG | Store Slide #4 (`v1.4.0` MV3 Engine: 229-Param URL Tracker Stripper, 18 Cryptominer Rules & Element Zapper — filename kept for store asset compatibility), Product Feature Cards |
| `slide-5-ram-tamer-privacy.png` | `1280 × 800` | 24-bit RGB PNG | Store Slide #5 (Total Tab & RAM Tamer + Zero Telemetry), Performance Benchmarks |
| `small-promo-440x280.png` | `440 × 280` | 24-bit RGB PNG | Chrome Web Store Small Promo Tile, Display Ad Sidebar Card |
| `marquee-promo-1400x560.png` | `1400 × 560` | 24-bit RGB PNG | Chrome Web Store Marquee Tile, OpenGraph / X Summary Large Image / Blog Banner |

## Regenerating Assets

To edit or re-export all 35 creatives at any time:
1. Edit [`website/store-creatives.html`](../website/store-creatives.html) (or preview at `http://localhost:3000/store-creatives`).
2. Run:
   ```bash
   node scripts/generate-store-assets.mjs
   ```
