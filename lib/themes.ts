import type { Locale } from "./types";

export type ThemeId = "paper" | "ft" | "sage" | "porcelain" | "slate";

export const DEFAULT_THEME: ThemeId = "paper";
export const THEME_STORAGE_KEY = "research-theme";
export const THEME_AUTO_STORAGE_KEY = "research-theme-auto";
export const TEXT_SIZE_STORAGE_KEY = "research-text-size";
export const MEASURE_STORAGE_KEY = "research-measure";
export const FONT_STYLE_STORAGE_KEY = "research-font-style";

export interface ThemeOption {
  id: ThemeId;
  isDark: boolean;
  name: Record<Locale, string>;
  hint: Record<Locale, string>;
  swatch: {
    bg: string;
    paper: string;
    ink: string;
    accent: string;
    copper: string;
    line: string;
  };
}

export const THEMES: ThemeOption[] = [
  {
    id: "paper",
    isDark: false,
    name: { zh: "宣纸墨绿", en: "Ledger Paper", ja: "和紙・墨緑", ko: "한지 먹녹색" },
    hint: {
      zh: "默认 · 暖米纸底，书卷账本感",
      en: "Default · Warm paper, classic ledger",
      ja: "標準 · 温かみのある紙調の帳簿スタイル",
      ko: "기본 · 따뜻한 종이 질감의 클래식 장부",
    },
    swatch: {
      bg: "#f4f1ea",
      paper: "#fbf9f5",
      ink: "#1c1917",
      accent: "#1e4d3a",
      copper: "#8a4b32",
      line: "#d9d0c2",
    },
  },
  {
    id: "ft",
    isDark: false,
    name: { zh: "FT 鲑鱼纸", en: "FT Salmon", ja: "FT サーモン", ko: "FT 살몬" },
    hint: {
      zh: "金融时报同款 · 柔粉滤蓝光",
      en: "Financial Times tint · Soft glare",
      ja: "フィナンシャル・タイムズ調 · 優しい配色",
      ko: "파이낸셜타임스 톤 · 눈부심 완화",
    },
    swatch: {
      bg: "#fff1e5",
      paper: "#fff9f4",
      ink: "#262a33",
      accent: "#0d7680",
      copper: "#990f3d",
      line: "#e6d2c3",
    },
  },
  {
    id: "sage",
    isDark: false,
    name: { zh: "护眼豆沙绿", en: "Eye-Care Sage", ja: "目に優しいセージ", ko: "눈 보호 세이지" },
    hint: {
      zh: "低饱和灰绿 · 久看报表不累眼",
      en: "Muted green · Low eye fatigue",
      ja: "低彩度グリーン · 長時間閲覧でも疲れにくい",
      ko: "저채도 그린 · 장시간 재무제표 열람에 편안함",
    },
    swatch: {
      bg: "#e5eee6",
      paper: "#f1f6f1",
      ink: "#1b2620",
      accent: "#215a42",
      copper: "#8c5230",
      line: "#cbd9cd",
    },
  },
  {
    id: "porcelain",
    isDark: false,
    name: { zh: "研报纯白", en: "Crisp Report", ja: "クリーンホワイト", ko: "리포트 화이트" },
    hint: {
      zh: "高对比亮白 · 投行 PDF 质感",
      en: "High clarity · Crisp equity report",
      ja: "高コントラスト · 機関レポート調",
      ko: "고대비 화이트 · 증권사 PDF 질감",
    },
    swatch: {
      bg: "#f4f6f8",
      paper: "#ffffff",
      ink: "#111827",
      accent: "#1e40af",
      copper: "#b45309",
      line: "#dce2ea",
    },
  },
  {
    id: "slate",
    isDark: true,
    name: { zh: "深夜墨岩", en: "Night Slate", ja: "ナイトスレート", ko: "나이트 슬레이트" },
    hint: {
      zh: "深岩灰柔光 · 夜间防数字光晕",
      en: "Soft charcoal · Night reading",
      ja: "ダークグレー · 夜間閲覧向け",
      ko: "소프트 차콜 · 야간 독서 최적화",
    },
    swatch: {
      bg: "#16191d",
      paper: "#1f242b",
      ink: "#e4e0d8",
      accent: "#52b788",
      copper: "#e09f6d",
      line: "#343b45",
    },
  },
];

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}
