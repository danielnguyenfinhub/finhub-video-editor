// FinHub brand tokens for real videos, set by the owner (2026-09-24): the logo
// blue (#0064A8, sampled from finhub-logo.png) with the web brand's navy and an
// amber accent, and Be Vietnam Pro, which has every Vietnamese diacritic (load
// it before a frame renders: useTyDoFont() in font.ts, or MortgageReel's). The
// logo's "NETWORKS" wordmark is black, so the logo always sits on a white card;
// four of the five badges need a light background too (see "Badges and logos"
// in AGENTS.md). Values are literal so the brand kit doesn't depend on any one
// video's code.
export const brand = {
  background: "#0B1F3D",
  panel: "rgba(11, 31, 61, 0.9)",
  card: "#ffffff",
  text: "#ffffff",
  textDim: "#c9d3e6",
  textOnCard: "#0B1F3D",
  accent: "#F5A524",
  primary: "#0064A8",
  blue: "#0064A8",
  highlight: "#FFB938",
  good: "#3DDC97",
  bad: "#FF5A5F",
  // Added 2026-09-26 (Daniel): the two off-theme colours the designs already
  // repeat most (the promotion gate's sweep): a deep navy for shadows and
  // backdrops, and a slate grey for secondary text.
  navy: "#06132A",
  slate: "#5B6B80",
  // Added 2026-12-12 (Daniel): gold from the FinHub design system. Accent on
  // navy only (rings, borders, icons, badges): 7.4:1 on background, 2.2:1 on
  // white, so never text on a white card, and never beside the amber accent.
  gold: "#D4A847",
  font: '"Be Vietnam Pro", "Segoe UI", sans-serif',
} as const;
