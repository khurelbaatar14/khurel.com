// Split from media.ts so client components can import it (media.ts reads the file system).

export const kinds = {
  podcast: "Podcast",
  interview: "Interview",
  talk: "Talk",
  news: "News",
  article: "Article",
} as const;

export type Kind = keyof typeof kinds;

export type MediaItem = {
  title: string;
  /** Shown first on phones; the rest open with "Show all". */
  key?: boolean;
  source: string;
  kind: Kind;
  /** YYYY, YYYY-MM or YYYY-MM-DD. Leave out when the date is not known. */
  date?: string;
  url: string;
  /** Plays on the page instead of leaving it. */
  youtubeId?: string;
  image?: string;
};
