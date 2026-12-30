import { getArticles } from "@/lib/articles";
import type { MediaItem } from "@/lib/media-kinds";

// Podcasts, interviews, talks and press about Khurel and his products.
// Images are the covers used by the source itself (Khurel, 2026-12-30: "use the media's own thumbnails").

const yt = (id: string) => ({
  youtubeId: id,
  url: `https://www.youtube.com/watch?v=${id}`,
  image: `/media/yt-${id}.webp`,
});

const media: MediaItem[] = [
  // benzin.mn coverage
  {
    title: "Fuel station cameras to be connected to benzin.mn",
    key: true,
    source: "ikon.mn",
    kind: "news",
    date: "2026-10-21",
    url: "https://ikon.mn/n/3r6b",
    image: "/media/benzin-ikon.webp",
  },
  {
    title: "Fuel crisis: Mongolia opens its data on stocks and sales",
    source: "Babr24",
    kind: "news",
    date: "2026-10-20",
    url: "https://babr24.com/mong/?IDE=298511",
    image: "/media/benzin-babr.webp",
  },
  {
    title: "benzin.mn goes into use to show fuel station information openly",
    source: "LiveTV.mn",
    kind: "news",
    date: "2026-10-19",
    url: "https://www.livetv.mn/p/320073/",
    image: "/media/benzin-livetv.webp",
  },
  {
    title: "Stations selling fuel, and their queues, to be shown in real time",
    source: "ikon.mn",
    kind: "news",
    date: "2026-10-12",
    url: "https://ikon.mn/n/3qyk",
    image: "/media/benzin-ikon2.webp",
  },
  {
    title: "An app will show the fuel left at 264 stations",
    source: "LiveTV.mn",
    kind: "news",
    date: "2026-10-12",
    url: "https://www.livetv.mn/p/319919/",
    image: "/media/benzin-livetv2.webp",
  },
  {
    title: "Fuel station information now available on the benzin.mn app",
    source: "GoGo.mn",
    kind: "news",
    date: "2026-08-28",
    url: "https://gogo.mn/r/6879d0",
    image: "/media/benzin-gogo.webp",
  },
  {
    title: "First version of benzin.mn reaches the App Store",
    source: "UBN",
    kind: "news",
    date: "2026-08-28",
    url: "https://ubn.mn/p/100372",
    image: "/media/benzin-ubn.webp",
  },
  {
    title: "“I hope benzin.mn won't be needed”",
    key: true,
    source: "Zuv.mn",
    kind: "interview",
    date: "2026-08-07",
    url: "https://zuv.mn/news/62391",
    image: "/media/benzin-zuv.webp",
  },
  {
    title: "See which stations have fuel, and the queues, on benzin.mn",
    source: "Ulsturch",
    kind: "interview",
    date: "2026-08-07",
    url: "http://www.ulsturch.mn/a/78615",
    image: "/media/benzin-ulsturch.webp",
  },
  {
    title: "Do your job instead of developing an app, Minister Damdinnyam",
    source: "Unuudur",
    kind: "news",
    date: "2026-08-07",
    url: "https://www.unuudur.mn/a/283218",
    image: "/media/benzin-unuudur.webp",
  },
  {
    title: "Serious fuel shortage in Mongolia",
    source: "Robert Ritz",
    kind: "news",
    date: "2026-08-06",
    url: "https://robertritz.com/2026/08/06/serious-fuel-shortage-in-mongolia.html",
    image: "/media/benzin-ritz.webp",
  },
  {
    title: "American Technology Week 2026: Mongolia's AI opportunities and challenges",
    key: true,
    source: "Mongolian Mining Journal",
    kind: "news",
    date: "2026-09-08",
    url: "http://www.mongolianminingjournal.com/a/75321",
    image: "/media/amcham.webp",
  },
  {
    title: "How I work",
    key: true,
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
    key: true,
    source: "Parliament of Mongolia",
    kind: "talk",
    date: "2026-04-17",
    ...yt("BcPkXLYu_e0"),
  },
  {
    title: "How AI and gamification are changing hiring and onboarding",
    key: true,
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
    key: true,
    source: "TenGer TV · TenGer Panel",
    kind: "interview",
    date: "2025-05-14",
    ...yt("dAdPAdebW2o"),
  },
  {
    title: "NU Tech Podcast #3: Khurelbaatar",
    key: true,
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
