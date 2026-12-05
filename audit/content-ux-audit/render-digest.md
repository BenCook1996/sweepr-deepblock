# Site-wide render digest (137 pages x 3 viewports, local server, 2026-12-04)

Ignore 429 /api/analytics/event (crawler rate-limited). Fonts from Google were blocked in the sandbox.

## desktop
- Horizontal overflow: []
- Tap targets <24px: 326 across 117 pages; 24-44px: 305
- Text <12px: 433 elements; contrast fails: 13 on ['order', 'ios-app', 'solutions__1337x-torrent-indexer-block-video-ads', 'welcome']
- Pages with paragraph lines >90ch: 123; max 184ch
- h1 clipped: ['order']

## tablet
- Horizontal overflow: ['solutions__investing-tradingview-charts-filter-ai-slop-and-scams']
- Tap targets <24px: 321 across 115 pages; 24-44px: 176
- Text <12px: 429 elements; contrast fails: 10 on ['order', 'ios-app', 'solutions__1337x-torrent-indexer-block-video-ads', 'welcome']
- Pages with paragraph lines >90ch: 1; max 120ch
- h1 clipped: ['order']

## mobile
- Horizontal overflow: ['welcome', 'benchmarks']
- Tap targets <24px: 301 across 112 pages; 24-44px: 308
- Text <12px: 431 elements; contrast fails: 10 on ['order', 'ios-app', 'solutions__1337x-torrent-indexer-block-video-ads', 'welcome']
- Pages with paragraph lines >90ch: 0; max 57ch
- h1 clipped: ['order']

## Desktop-only facts
- Pages with h1 count != 1: [('ios-app', 0)]
- Third-party hosts: {'www.googletagmanager.com': 1} (googletagmanager on ios-app)
- Image formats loaded: {'png': 185, 'webp': 21, 'svg': 4}; oversized (>2.5x natural vs shown): 17
- CLS > 0.1: none. Max JS 8458 B, max CSS 10448 B per page (encoded).
- Mean gradient elements/page 3.2, blur/backdrop-filter elements/page 3.8
- Mobile overflow details: welcome ['DIV.flex.flex-wrap', 'A.btn.min-h-[48px]']; benchmarks ['TABLE.w-full.text-left', 'THEAD', 'TR.border-b.border-gray-200', 'TH.py-3.px-4', 'TBODY.divide-y.divide-gray-200', 'TR']
- /order h1 'Complete Your Sweepr DeepBlock Order' clipped at all widths; /order has 0 nav links (checkout chrome stripped).
