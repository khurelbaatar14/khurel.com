// Khurel's own Instagram reels, newest first. Covers are in public/media/reel-<id>.webp.
// To add one: put its cover there and add a row with the id from its link.

export type Reel = { id: string; date: string; title: string };

export const reels: Reel[] = [
  { id: "DhKPznVPfZe", date: "2026-12-20", title: "Why business in Mongolia is hard" },
  { id: "Dg7ugvXvJCI", date: "2026-12-14", title: "If 1 car in 20 carried two people" },
  { id: "Dgq33L6olUs", date: "2026-12-08", title: "How Ulaanbaatar's traffic got here" },
  { id: "Df8h1F0RXS1", date: "2026-11-20", title: "Is social insurance a tax or not?" },
  { id: "DfyoR0thGG1", date: "2026-11-16", title: "AI and politicians' words" },
  { id: "DfpEgJxPo-3", date: "2026-11-12", title: "Give me my shares first" },
  { id: "DfhkiQDBs-w", date: "2026-11-09", title: "Mongolia's high potential" },
  { id: "Dfel9Z7uES3", date: "2026-11-08", title: "Leaving everything to the state" },
  { id: "DfT002Xg6iw", date: "2026-11-04", title: "More money, same goods: inflation" },
  { id: "DfROeEGRHEQ", date: "2026-11-03", title: "Winter air in Ulaanbaatar" },
  { id: "De3MnxUpkM7", date: "2026-10-24", title: "Who declined to open the budget" },
  { id: "DetKTObB-vS", date: "2026-10-20", title: "The 40 km between Mongolia and Kazakhstan" },
  { id: "Den9oOWPH46", date: "2026-10-18", title: "Where the money you pay goes" },
  { id: "Del3825vzeH", date: "2026-10-17", title: "The new Tesla that hops" },
  { id: "Dejl_LJhAgP", date: "2026-10-16", title: "Is my phone listening to me?" },
  { id: "DedM70UBuNo", date: "2026-10-14", title: "How to beat cheaters" },
  { id: "DeaqkaitwkU", date: "2026-10-13", title: "How an iPhone counts steps" },
  { id: "DeWRCiwP0Sl", date: "2026-10-11", title: "What brought Rome down" },
  { id: "DeQVYmgjLc5", date: "2026-10-09", title: "How much of my income is tax" },
  { id: "DeM3I-sAo3S", date: "2026-10-08", title: "Breaking the loan cycle" },
  { id: "DV7SDTJj7Z7", date: "2026-03-16", title: "An AI team in 2025 and 2026" },
  { id: "DJUTOMCyQP9", date: "2025-05-06", title: "Meet the AI recruiter" },
];

// The reels shown on the home page, most viewed first (Khurel, 2026-12-30).
// `ig` = Instagram views from insights read 24-27 Nov 2026 (KhurelbbContentAgent/stats/media.json).
// `fb` = the id and the public view count of the same reel on facebook.com/khurelbaatarba, read 30 Dec 2026.
// Leave a number out when there is no real one.
const picks: { id: string; ig?: number; fb?: { id: string; views: number } }[] = [
  { id: "DetKTObB-vS", ig: 30619, fb: { id: "2062190304429893", views: 925000 } },
  { id: "Df8h1F0RXS1", ig: 5003, fb: { id: "1114326831402857", views: 60000 } },
  { id: "DfyoR0thGG1", ig: 7536, fb: { id: "1654939299607281", views: 26000 } },
  { id: "Den9oOWPH46", ig: 8892, fb: { id: "1735645644403045", views: 5600 } },
  { id: "De3MnxUpkM7", ig: 1791, fb: { id: "1015991888200931", views: 11000 } },
  { id: "DeWRCiwP0Sl", ig: 7982 },
  { id: "DfT002Xg6iw", ig: 4868, fb: { id: "2155934678327902", views: 2100 } },
  { id: "Dfel9Z7uES3", ig: 6694 },
  { id: "DfpEgJxPo-3", ig: 3006, fb: { id: "1514501540735961", views: 866 } },
  { id: "DhKPznVPfZe" },
];
export const homeReels = picks.map(({ id, ig, fb }) => ({
  id,
  title: reels.find((r) => r.id === id)!.title,
  // Opens where more people watched it.
  href: fb && fb.views > (ig ?? 0) ? `https://www.facebook.com/reel/${fb.id}` : `https://www.instagram.com/reel/${id}/`,
  views: [fb && `FB ${compact(fb.views)}`, ig && `IG ${compact(ig)}`].filter((v) => typeof v === "string"),
}));
export const fbViews = compact(picks.reduce((sum, r) => sum + (r.fb?.views ?? 0), 0));
export const igViews = compact(picks.reduce((sum, r) => sum + (r.ig ?? 0), 0));

function compact(n: number) {
  return new Intl.NumberFormat("en", { notation: "compact", maximumSignificantDigits: 3, maximumFractionDigits: n < 10000 ? 1 : 0, roundingPriority: "lessPrecision" }).format(n);
}
