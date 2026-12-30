import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";

// Startup ecosystem work, taken from Khurel's public posts. The quote is his own, translated.

const post = (id: string) => `https://www.facebook.com/share/p/${id}/`;

const events = [
  {
    label: "Youth employment",
    date: "19 Nov 2026",
    title: "diil × Timely",
    text: "Two IT companies partner to improve employment for Gen Z: finding a job, getting hired and tracking hours.",
    href: post("14zdEEaf1ea"),
    image: "/media/k-ecotimely.webp",
    position: "object-center",
  },
  {
    label: "Non-profit",
    date: "25 Nov 2026",
    title: "Founders help founders go global",
    text: "Startup Association of Mongolia. I share what worked in raising from international VCs.",
    href: "https://www.facebook.com/share/r/19jy4ksgJ2/",
    video: true,
    image: "/media/eco-vc.webp",
    position: "object-[50%_78%]",
    more: { label: "About the talk", href: post("1QP94RYmBE") },
  },
  {
    label: "JICA project",
    date: "30 Nov 2026",
    title: "Developing Mongolia's ICT industry",
    text: "Targets agreed to 2028: Virtual Zone, tax support, new markets and startup skills. With the ministry, JICA and the National IT Park.",
    href: "https://mddic.gov.mn/mn/%d0%bc%d1%8d%d0%b4%d1%8d%d1%8d%d0%bb%d1%8d%d0%bb-%d1%85%d0%b0%d1%80%d0%b8%d0%bb%d1%86%d0%b0%d0%b0-%d1%85%d0%be%d0%bb%d0%b1%d0%be%d0%be%d0%bd%d1%8b-%d1%82%d0%b5%d1%85%d0%bd%d0%be%d0%bb%d0%be%d0%b3-2/",
    image: "/media/eco-jica.webp",
    position: "object-left",
  },
];

const out = { target: "_blank", rel: "noopener noreferrer" };
const rule = "border-[#343434]";
const arrow = "size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="mt-2 scroll-mt-14 bg-[#151515] text-white">
      <div className={`flex items-center justify-between gap-4 border-b px-5 py-5 md:px-8 ${rule}`}>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] md:text-[2.1rem]">Startup ecosystem</h2>
        <p className="label text-neutral-400">02 / Ecosystem</p>
      </div>

      <div className={`grid border-b lg:grid-cols-[7fr_5fr] ${rule}`}>
        <a href={post("19FjJBoJVD")} {...out} className="group flex flex-col px-5 py-8 md:px-8 md:py-10">
          <span className="label text-neutral-400">Letter to young founders · 9 Sep 2026</span>
          <blockquote className="my-8 text-[2rem] font-semibold leading-[1.06] tracking-[-0.045em] sm:text-[2.6rem] lg:text-[3.1rem]">
            <span className="text-neutral-500">Not mining.</span> A whole generation of founders is what will save Mongolia.
          </blockquote>
          <span className="mt-auto flex items-end justify-between gap-6">
            <span className="max-w-md leading-relaxed text-neutral-300">
              Written after meeting two 10th graders in Darkhan who had already built a product with real users.
            </span>
            <ArrowUpRight className={arrow} aria-hidden="true" />
          </span>
        </a>
        <a
          href={post("1KGdcyPK8r")}
          {...out}
          className={`group relative block min-h-72 overflow-hidden border-t lg:border-l lg:border-t-0 ${rule}`}
        >
          <Image
            src="/media/k-ecoamcham.webp"
            alt="Panel discussion on stage at American Technology Week"
            fill
            sizes="(min-width: 1024px) 546px, 100vw"
            className="eco-photo object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-8">
            <span>
              <span className="label text-neutral-300">Panel · 8 Sep 2026</span>
              <span className="mt-1.5 block text-xl font-semibold tracking-[-0.03em]">American Technology Week, AmCham Mongolia</span>
            </span>
            <ArrowUpRight className={arrow} aria-hidden="true" />
          </span>
        </a>
      </div>

      <ul className="grid gap-px bg-[#343434] md:grid-cols-3">
        {events.map((e) => (
          <li key={e.title} className="group relative flex gap-4 bg-[#151515] p-5 md:flex-col md:gap-5 md:p-8">
            <span className="relative block aspect-square w-28 shrink-0 overflow-hidden md:aspect-[16/10] md:w-full">
              <Image src={e.image} alt="" fill sizes="(min-width: 768px) 373px, 112px" className={`eco-photo object-cover ${e.position}`} />
              {e.video && (
                <span className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-white text-black md:right-3 md:top-3">
                  <Play className="size-3 fill-current" aria-hidden="true" />
                  <span className="sr-only">Video</span>
                </span>
              )}
            </span>
            <span className="flex min-w-0 grow flex-col">
              <span className="label flex flex-wrap justify-between gap-x-3 text-neutral-400">
                <span>{e.label}</span>
                <span>{e.date}</span>
              </span>
              <span className="mt-2 flex items-start justify-between gap-3 text-lg font-semibold leading-tight tracking-[-0.03em] md:text-xl">
                {/* The title link covers the whole card. */}
                <a href={e.href} {...out} className="after:absolute after:inset-0">
                  {e.title}
                </a>
                <ArrowUpRight className={`mt-0.5 ${arrow}`} aria-hidden="true" />
              </span>
              <span className="mt-1.5 text-[15px] leading-snug text-neutral-400">{e.text}</span>
              {e.more && (
                <a
                  href={e.more.href}
                  {...out}
                  className="relative z-10 mt-3 self-start text-[15px] text-neutral-300 underline decoration-neutral-600 underline-offset-4 hover:decoration-white"
                >
                  {e.more.label}
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>

      <div className={`border-t px-5 py-5 md:px-8 ${rule}`}>
        <Link href="/articles" className="group inline-flex items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline">
          Articles on startup policy <ArrowUpRight className={arrow} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
