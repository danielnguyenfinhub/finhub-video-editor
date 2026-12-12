// FinHub brand tokens for real videos, set by the owner (2026-09-24): the logo
// blue (#0064A9, sampled from finhub-logo.png) with the web brand's navy and an
// amber accent, and Be Vietnam Pro, which has every Vietnamese diacritic (load
// it before a frame renders: useTyDoFont() in font.ts, or MortgageReel's). The
// logo's "NETWORKS" wordmark is black, so the logo always sits on a white card;
// four of the five badges need a light background too (see "Badges and logos"
// in AGENTS.md). Values are literal so the brand kit doesn't depend on any one
// video's code.
// 2026-12-12 (Daniel): aligned to the FinHub design system - background and
// card text #0B1F3D -> #003A63 (brand deep blue), blue #0064A8 -> #0064A9,
// accent #F5A524 -> #D97706 (brand amber). Highlight #FFB938 stays: the
// design system has no match, and brand amber is too faint for small caption
// text on deep blue (3.7:1).
export const brand = {
  background: "#003A63",
  panel: "rgba(0, 58, 99, 0.9)",
  card: "#ffffff",
  text: "#ffffff",
  textDim: "#c9d3e6",
  textOnCard: "#003A63",
  accent: "#D97706",
  primary: "#0064A9",
  blue: "#0064A9",
  highlight: "#FFB938",
  good: "#3DDC97",
  bad: "#FF5A5F",
  // Added 2026-09-26 (Daniel): the two off-theme colours the designs already
  // repeat most (the promotion gate's sweep): a deep navy for shadows and
  // backdrops, and a slate grey for secondary text.
  navy: "#06132A",
  slate: "#5B6B80",
  // Added 2026-12-12 (Daniel): gold from the FinHub design system. Accent on
  // navy only (rings, borders, icons, badges): 5.3:1 on background, 2.2:1 on
  // white, so never text on a white card, and never beside the amber accent.
  gold: "#D4A847",
  font: '"Be Vietnam Pro", "Segoe UI", sans-serif',
} as const;
