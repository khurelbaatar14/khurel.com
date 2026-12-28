import Image from "next/image";
import Link from "next/link";
import Courses from "@/components/Courses";
import Feed from "@/components/home/Feed";
import SiteHeader from "@/components/home/SiteHeader";
import { getFeed } from "@/lib/media";
import { reels } from "@/lib/reels";

const projects = [
  { name: "oneplace.hr", text: "AI interviews and onboarding", href: "https://oneplace.hr", image: "/home/oneplace-en.webp" },
  { name: "diil", text: "Jobs nearby", href: "https://diil.app", image: "/home/diil-app.webp" },
  { name: "benzin.mn", text: "Live fuel map", href: "https://benzin.mn", image: "/home/benzin-map.webp" },
  { name: "oronsuuts.app", text: "Records on new apartment buildings", href: "https://oronsuuts.app", image: "/home/oronsuuts.webp" },
  { name: "Totu", text: "Family games and bedtime stories", href: "https://totu.kids", image: "/home/totu-en.webp" },
];

const themes = [
  "Voice and chat agents",
  "Document search",
  "Workflow automation",
  "Data and integration",
  "Security and deployment",
  "Evaluation and cost",
];

const links = [
  { label: "Email", href: "mailto:khurel@oneplace.hr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/khurelbaatarba/" },
  { label: "Facebook", href: "https://www.facebook.com/khurelbaatarba/" },
  { label: "Instagram", href: "https://www.instagram.com/khurelbb" },
  { label: "Newsletter", href: "https://oneplace-newsletter.beehiiv.com/" },
];

const section = "grid scroll-mt-14 gap-4 border-t border-[#dcdcd9] py-8 md:grid-cols-[180px_1fr] md:gap-8";
const h2 = "font-semibold tracking-[-0.01em]";
const textLink = "underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-900";
const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default async function Home() {
  const feed = await getFeed();

  return (
    <div className="flex-1 bg-[#f4f4f2] text-neutral-900">
      <SiteHeader />
      <main className="mx-auto max-w-[920px] px-5 md:px-7">
        <section className="flex items-center gap-5 py-10 md:gap-7 md:py-14">
          <Image
            src="/home/portrait-round.webp"
            alt=""
            width={760}
            height={760}
            preload
            sizes="96px"
            className="size-20 shrink-0 rounded-full object-cover md:size-24"
          />
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
              Khurelbaatar <span className="whitespace-nowrap">Bat-Orshikh</span>
            </h1>
            <p className="mt-1.5 leading-relaxed text-neutral-600">
              Building tech companies.
              <br />
              Contributing to create a healthy startup ecosystem in Mongolia.
              <br />
              Raising a child while learning how to.
            </p>
          </div>
        </section>

        <section id="work" className={section}>
          <h2 className={h2}>Work</h2>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.name}>
                <a href={p.href} {...external(p.href)} className="group flex items-center gap-4">
                  <Image src={p.image} alt="" width={800} height={500} sizes="64px" className="aspect-[8/5] w-16 shrink-0 border border-[#dcdcd9] object-cover" />
                  <span className="leading-snug">
                    <span className="font-medium underline-offset-4 group-hover:underline">{p.name}</span>
                    <span className="block text-sm text-neutral-600">{p.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="consulting" className={section}>
          <h2 className={h2}>AI consulting</h2>
          <div>
            <p className="max-w-xl leading-relaxed text-neutral-700">
              Technical advice for large companies, drawn from what we run ourselves.{" "}
              <Link href="/contact?topic=consulting" className={textLink}>
                Get in touch
              </Link>
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-1.5 text-[15px] text-neutral-600 sm:grid-cols-2">
              {themes.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="lessons" className={section}>
          <h2 className={h2}>Startup lessons</h2>
          <p className="max-w-xl leading-relaxed text-neutral-700">
            Online lessons and tasks for young founders, from idea to first sales. In Mongolian, videos coming.{" "}
            <Link href="/contact?topic=lessons" className={textLink}>
              Sign up
            </Link>
          </p>
        </section>

        <Courses />

        <section id="media" className="scroll-mt-14 border-t border-[#dcdcd9] py-8">
          <h2 className={`${h2} mb-5`}>Media</h2>
          <Feed items={feed} />

          <h3 className={`${h2} mb-5 mt-10`}>Reels</h3>
          <ul className="grid grid-cols-4 gap-x-3 gap-y-3 sm:grid-cols-6 sm:gap-y-5 md:grid-cols-8">
            {reels.map((r) => (
              <li key={r.id}>
                <a
                  href={`https://www.instagram.com/reel/${r.id}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={r.title}
                  className="group block"
                >
                  <Image
                    src={`/media/reel-${r.id}.webp`}
                    alt=""
                    width={360}
                    height={640}
                    sizes="110px"
                    className="aspect-[9/16] w-full rounded-md object-cover"
                  />
                  <span className="mt-1.5 hidden text-xs leading-snug text-neutral-600 group-hover:text-black sm:block">{r.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="flex flex-col gap-5 border-t border-[#dcdcd9] py-8 text-[15px] text-neutral-600 md:flex-row md:items-end md:justify-between">
          <p className="italic leading-relaxed">
            Create like an artist.
            <br />
            Solve like an engineer.
            <br />
            Act like an entrepreneur.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} {...external(l.href)} className="underline-offset-4 hover:text-black hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </main>
    </div>
  );
}
