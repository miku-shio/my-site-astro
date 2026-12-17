import type { ImageMetadata } from "astro";

export type ArticleCategory = "Engineering" | "Accessibility" | "Personal";

export type Article = {
  title: string;
  /** Publication date (JST), YYYY-MM-DD */
  date: string;
  category: ArticleCategory;
  platform: "Zenn" | "note" | "Company Blog";
  url: string;
  /**
   * Optional thumbnail for this article. When omitted, the shared
   * thumbnail for the article's category is shown.
   */
  image?: ImageMetadata;
};

// Titles and dates checked against each article's public page (2026-12-16).
export const articles: Article[] = [
  {
    title: "vanilla-extract を使ってみて分かったこと",
    date: "2025-12-17",
    category: "Engineering",
    platform: "Zenn",
    url: "https://zenn.dev/mikushio/articles/573ab6893bd27b",
  },
  {
    title: "AstroとTailwind CSSを使ってDeveloper Siteをリデザインした話",
    date: "2024-08-07",
    category: "Engineering",
    platform: "Company Blog",
    url: "https://nulab.com/ja/blog/nulab/redesign-developer-site-using-astro/",
  },
  {
    title: "アクセシビリティカンファレンス福岡 2025に現地参加しました",
    date: "2025-12-13",
    category: "Accessibility",
    platform: "note",
    url: "https://note.com/mikushio/n/necdf747aabde",
  },
  {
    title: "ヌーラボ アクセシビリティレポート #6",
    date: "2025-04-30",
    category: "Accessibility",
    platform: "Company Blog",
    url: "https://nulab.com/ja/blog/nulab/a11y-report-06/",
  },
  {
    title: "ヌーラボ アクセシビリティレポート #1",
    date: "2024-01-25",
    category: "Accessibility",
    platform: "Company Blog",
    url: "https://nulab.com/ja/blog/nulab/a11y-report-01/",
  },
  {
    title: "英語を話すようになって見えた世界と自分",
    date: "2025-08-27",
    category: "Personal",
    platform: "note",
    url: "https://note.com/mikushio/n/ncce74b628715",
  },
  {
    title: "私がSmall Talkを続けている理由 〜雑談を通して気づく自分自身〜",
    date: "2024-07-24",
    category: "Personal",
    platform: "Company Blog",
    url: "https://nulab.com/ja/blog/nulab/reason-to-continue-small-talk/",
  },
];

/** All articles, newest first. */
export const sortedArticles = (): Article[] =>
  [...articles].sort((a, b) => b.date.localeCompare(a.date));
