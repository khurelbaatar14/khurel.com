import { getArticles } from "@/lib/articles";
import type { MediaItem } from "@/lib/media-kinds";

// Podcasts, interviews, talks and press about Khurel.
// Images are the covers used by the source itself. To add one, append to `media`: newest-first sorting is automatic.

const yt = (id: string) => ({
  youtubeId: id,
  url: `https://www.youtube.com/watch?v=${id}`,
  image: `/media/yt-${id}.webp`,
});

const media: MediaItem[] = [
  {
    title: "American Technology Week 2026: Mongolia's AI opportunities and challenges",
    source: "Mongolian Mining Journal",
    kind: "news",
    date: "2026-09-08",
    url: "http://www.mongolianminingjournal.com/a/75321",
    image: "/media/amcham.webp",
  },
  {
    title: "How I work",
    source: "Unread Today",
    kind: "interview",
    date: "2026-04-27",
    url: "https://unread.today/c/hiw-khurelbaatarbat",
    image: "/media/howiwork.webp",
  },
  {
    title: "Pecha Kucha: how OnePlaceHR started",
    source: "National University of Mongolia",
    kind: "talk",
    date: "2026-04-21",
    ...yt("f5riF9FavnI"),
  },
  {
    title: "Speech at a meeting with Members of Parliament",
    source: "Parliament of Mongolia",
    kind: "talk",
    date: "2026-04-17",
    ...yt("BcPkXLYu_e0"),
  },
  {
    title: "How AI and gamification are changing hiring and onboarding",
    source: "IT Park Uzbekistan",
    kind: "interview",
    date: "2026-01-16",
    ...yt("Vwe-E48X_IQ"),
  },
  {
    title: "Mongolia 2025: mapping the business landscape",
    source: "Inside Mongolia",
    kind: "news",
    date: "2025-12-30",
    url: "https://insidemongolia.mn/post/JEMy3fF5M6w",
    image: "/media/inside.webp",
  },
  {
    title: "How an HRTech startup from Mongolia reduces employee turnover through gamification",
    source: "The Tech",
    kind: "news",
    date: "2025-12-16",
    url: "https://the-tech.kz/kak-hrtech-startap-iz-mongolii-sokrashhaet-tekuchest-kadrov-na-70-s-pomoshhyu-gejmifikaczii/",
    image: "/media/thetech.webp",
  },
  {
    title: "Will you lose your job to AI?",
    source: "TenGer TV · TenGer Panel",
    kind: "interview",
    date: "2025-05-14",
    ...yt("dAdPAdebW2o"),
  },
  {
    title: "NU Tech Podcast #3: Khurelbaatar",
    source: "unnu tech",
    kind: "podcast",
    date: "2024-04-02",
    ...yt("gF_mtyOC__Y"),
  },
  {
    title: "Morning Vibe: a conversation with the founder of Metacog Metrics",
    source: "Morning Vibe",
    kind: "interview",
    date: "2024-01-08",
    ...yt("sTJh5gklWbI"),
  },
  {
    title: "The Mongolian startups selected for Google for Startups",
    source: "Unread Today",
    kind: "news",
    date: "2023-08-10",
    url: "https://unread.today/c/insight-metacog-metaforce-carepay-silkway",
    image: "/media/silkway.webp",
  },
  {
    title: "Metacog pitch: Demo Day 2023",
    source: "MStars Hub",
    kind: "talk",
    date: "2023-03-28",
    ...yt("lcrfo8j5ZrU"),
  },
  {
    title: "Hiring through games: a new trend",
    source: "Unread Today · Techworm",
    kind: "news",
    date: "2023-03-07",
    url: "https://unread.today/c/techworm-game-based-assessments",
    image: "/media/techworm.webp",
  },
  {
    title: "Interview on TenGer TV",
    source: "TenGer TV",
    kind: "interview",
    url: "https://www.facebook.com/reel/28431001789848237",
    image: "/media/tenger.webp",
  },
  {
    title: "The Ministry of Digital Development introduces oneplace.hr",
    source: "National Information Technology Park",
    kind: "news",
    url: "https://www.facebook.com/watch/?v=1030499651868975",
    image: "/media/ministry.webp",
  },
];

// This article is the write-up of the Pecha Kucha talk listed above.
const SAME_AS_TALK = "how-oneplacehr-started";

/** Media plus his own articles, newest first; undated items last. */
export async function getFeed(): Promise<MediaItem[]> {
  const articles = await getArticles();
  return [
    ...media,
    ...articles
      .filter((a) => a.slug !== SAME_AS_TALK)
      .map(
        (a): MediaItem => ({
          title: a.title,
          source: a.category,
          kind: "article",
          date: a.date,
          url: `/articles/${a.slug}`,
          image: a.cover,
        }),
      ),
  ].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}
