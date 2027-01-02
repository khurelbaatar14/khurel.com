import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import Courses from "@/components/Courses";
import Companies from "@/components/home/Companies";
import Ecosystem from "@/components/home/Ecosystem";
import Feed from "@/components/home/Feed";
import Family from "@/components/home/Family";
import SiteHeader from "@/components/home/SiteHeader";
import { getFeed } from "@/lib/media";
import { fbViews, homeReels, igViews } from "@/lib/reels";

const sans = Geist({ subsets: ["latin"] });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-label" });

// Khurel's own photos and wording. Two images make one wider card. Each card lies on top of the one to its left,
// black and white until hovered. "shift" moves a photo left, where Khurel stands on the side the next card covers.
const milestones = [
  { title: "Google for Startups", images: ["google"] },
  { title: "Astana Hub", images: ["astana"], shift: true },
  { title: "Korean-Mongolian Accelerator", images: ["korea"] },
  { title: "Best startup of Mongolia", images: ["award"] },
  { title: "Pitching a tax reform idea to PM Zandanshatar", images: ["pm1", "pm2"] },
  { title: "Investment from MCS Ventures", images: ["mcs"] },
  { title: "Investment from IT Park Ventures, Uzbekistan", images: ["itpark"] },
];

const themes = [
  "Voice and chat agents",
  "Document search",
  "Workflow automation",
  "Data and integration",
  "Security and deployment",
  "Evaluation and cost",
];

const stages = ["Idea", "Prototype", "First sales", "Scale"];

const enquiries = [
  { label: "AI consulting", value: "Send a message", href: "/contact?topic=consulting" },
  { label: "Startup lessons", value: "Sign up", href: "/contact?topic=lessons" },
  { label: "Email", value: "khurel@oneplace.hr", href: "mailto:khurel@oneplace.hr" },
  { label: "Newsletter", value: "HR and AI", href: "https://oneplace-newsletter.beehiiv.com/" },
];

const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/khurelbaatarba/" },
  { label: "Facebook", href: "https://www.facebook.com/khurelbaatarba/" },
  { label: "Instagram", href: "https://www.instagram.com/khurelbb" },
];

const line = "border-[#dcdcd9]";
const pad = "px-5 md:px-8";
const h2 = "text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] md:text-[2.1rem]";
const pill = "inline-flex h-11 items-center gap-1.5 rounded-full border border-neutral-900 px-5 text-[15px] font-medium tracking-[-0.01em]";
const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** The small registration mark on a corner of the grid. */
function Mark({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute z-10 hidden size-2.5 min-[1340px]:block ${className}`}>
      <span className="absolute left-0 top-1/2 h-px w-full bg-neutral-800" />
      <span className="absolute left-1/2 top-0 h-full w-px bg-neutral-800" />
    </span>
  );
}

function More({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} {...external(href)} className="inline-flex items-center gap-1 text-[15px] font-medium tracking-[-0.01em] underline-offset-4 hover:underline">
      {children} <ArrowUpRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

export default async function Home() {
  const feed = await getFeed();

  return (
    <div className={`${sans.className} ${mono.variable} flex-1 bg-[#f4f4f2] text-[#151515]`}>
      <SiteHeader />
      <main className={`relative mx-auto max-w-[1312px] border-x ${line}`}>
        <section className={`relative grid border-b md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_328px] ${line}`}>
          <Mark className="-left-[5.5px] -top-[5.5px]" />
          <Mark className="-bottom-[5.5px] -right-[5.5px]" />
          <div className={`flex flex-col justify-center py-10 md:py-16 ${pad}`}>
            <p className="label text-neutral-500">Khurelbaatar Bat-Orshikh</p>
            <h1 className="mt-5 max-w-[19em] text-[2rem] font-semibold leading-[1.06] tracking-[-0.045em] sm:text-[2.5rem] lg:text-[3.1rem]">
              Building tech companies. Contributing to create a healthy startup ecosystem in Mongolia. Raising a child while
              learning how to.
            </h1>
            <div className="mt-7 flex gap-2.5">
              <a href="#work" className={`${pill} bg-neutral-900 text-white hover:bg-neutral-700`}>
                Work
              </a>
              <a href="#media" className={`${pill} hover:bg-white`}>
                Media
              </a>
            </div>
          </div>
          <div className={`order-first flex items-center border-b bg-white py-7 md:order-none md:justify-center md:border-b-0 md:border-l md:py-0 ${line} ${pad}`}>
            <Image
              src="/home/portrait-round.webp"
              alt="Khurelbaatar Bat-Orshikh"
              width={760}
              height={760}
              preload
              sizes="(min-width: 768px) 208px, 112px"
              className="size-28 rounded-full object-cover md:size-52"
            />
          </div>
        </section>

        <section className={`border-b bg-white ${line}`}>
          <h2 className={`label border-b py-3.5 text-neutral-500 ${line} ${pad}`}>Milestones</h2>
          <ul className={`flex overflow-x-auto pb-5 pt-6 [scrollbar-width:none] md:overflow-visible ${pad}`}>
            {milestones.map((m) => {
              const wide = m.images.length > 1;
              return (
                <li
                  key={m.title}
                  className={`group relative shrink-0 not-first:-ml-5 md:not-first:-ml-[3.33%] ${wide ? "w-[270px] md:w-[24%]" : "w-[180px] md:w-[16%]"}`}
                >
                  <div className="flex overflow-hidden rounded-2xl bg-white ring-[3px] ring-white">
                    {m.images.map((image, i) => (
                      <div key={image} className={`relative flex-1 ${wide ? "aspect-square" : "aspect-[4/3]"}`}>
                        <div className={`absolute inset-0 ${m.shift ? "md:right-[10%]" : ""}`}>
                          <Image src={`/home/mile-${image}.webp`} alt={i ? "" : m.title} fill sizes="(min-width: 768px) 210px, 180px" className={`eco-photo object-cover ${m.shift ? "object-right" : ""}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 max-w-[11.5em] text-balance pl-1 pr-6 text-[13px] font-medium leading-snug text-neutral-800">{m.title}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <Companies />

        <Ecosystem />

        <Family />

        <section className={`grid gap-px border-b bg-[#dcdcd9] md:grid-cols-2 ${line}`}>
          <article id="consulting" className={`flex scroll-mt-14 flex-col items-start bg-[#f4f4f2] py-8 ${pad}`}>
            <p className="label">04 / Consulting</p>
            <h2 className={`mt-4 ${h2}`}>AI, from the technical side</h2>
            <p className="mt-3 leading-relaxed text-neutral-700">For large companies, drawn from what we run ourselves.</p>
            <ul className="mb-6 mt-4 grid w-full gap-x-8 gap-y-1.5 text-[15px] text-neutral-600 sm:grid-cols-2">
              {themes.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="mt-auto">
              <More href="/contact?topic=consulting">Enquire</More>
            </div>
          </article>
          <article id="lessons" className={`flex scroll-mt-14 flex-col items-start bg-[#f4f4f2] py-8 ${pad}`}>
            <p className="label">05 / Education</p>
            <h2 className={`mt-4 ${h2}`}>Startup lessons</h2>
            <p className="mt-3 leading-relaxed text-neutral-700">
              Online lessons and tasks for young founders. In Mongolian, videos coming.
            </p>
            <ol className="mb-6 mt-4 grid w-full gap-x-8 gap-y-1.5 text-[15px] text-neutral-600 sm:grid-cols-2">
              {stages.map((s, i) => (
                <li key={s}>
                  {i + 1}. {s}
                </li>
              ))}
            </ol>
            <div className="mt-auto">
              <More href="/contact?topic=lessons">Sign up</More>
            </div>
          </article>
        </section>

        <Courses />

        <section id="media" className={`relative scroll-mt-14 border-b ${line}`}>
          <Mark className="-right-[5.5px] -top-[5.5px]" />
          <h2 className={`border-b py-5 ${h2} ${line} ${pad}`}>Featured</h2>
          <Feed items={feed} />
        </section>

        <section id="reels" className={`scroll-mt-14 border-b ${line}`}>
          <div className={`flex items-center justify-between gap-4 border-b py-5 ${line} ${pad}`}>
            <div>
              <h2 className={h2}>Lower taxes. Smaller government. Less interference.</h2>
              <p className="mt-1.5 text-[15px] text-neutral-600">
                A more liberal view of Mongolia, in short videos. {fbViews} views on Facebook, {igViews} on Instagram.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:gap-5">
              <More href="https://www.facebook.com/khurelbaatarba">Facebook</More>
              <More href="https://www.instagram.com/khurelbb">Instagram</More>
            </div>
          </div>
          <ul className={`grid grid-cols-4 gap-3 py-6 sm:grid-cols-5 sm:gap-y-5 lg:grid-cols-10 ${pad}`}>
            {homeReels.map((r) => (
              <li key={r.id}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={r.title}
                  className="group block"
                >
                  <Image src={`/media/reel-${r.id}.webp`} alt="" width={360} height={640} sizes="110px" className="aspect-[9/16] w-full object-cover" />
                  <span className="mt-1.5 hidden text-xs leading-snug text-neutral-600 group-hover:text-black sm:block">{r.title}</span>
                  <span className="mt-1 flex flex-wrap gap-x-2 text-xs font-medium text-neutral-900">
                    {r.views.map((v) => (
                      <span key={v} className="whitespace-nowrap">{v}</span>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="connect" className={`relative scroll-mt-14 border-b ${line}`}>
          <Mark className="-bottom-[5.5px] -left-[5.5px]" />
          <h2 className={`border-b py-5 ${h2} ${line} ${pad}`}>Enquiries</h2>
          <ul className="grid gap-px bg-[#dcdcd9] sm:grid-cols-2 lg:grid-cols-4">
            {enquiries.map((e) => (
              <li key={e.label} className="bg-[#f4f4f2]">
                <Link href={e.href} {...external(e.href)} className={`group block py-5 ${pad}`}>
                  <span className="label block text-neutral-500">{e.label}</span>
                  <span className="mt-1.5 block font-medium tracking-[-0.01em] underline-offset-4 group-hover:underline">{e.value}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <footer className={`flex flex-col gap-6 py-8 text-[15px] text-neutral-600 md:flex-row md:items-end md:justify-between ${pad}`}>
          <p className="text-lg font-medium leading-snug tracking-[-0.025em] text-[#151515]">
            Create like an artist.
            <br />
            Solve like an engineer.
            <br />
            Act like an entrepreneur.
          </p>
          <div className="flex flex-col gap-3 md:items-end">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {social.map((l) => (
                <li key={l.href}>
                  <a href={l.href} {...external(l.href)} className="underline-offset-4 hover:text-black hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="label text-neutral-500">© 2026 Khurelbaatar Bat-Orshikh</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
