import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Same design as Ecosystem. The one-liners are Khurel's own; pictures are the top screen of each live site (2026-12-30).

const companies = [
  // On phones oneplace.hr is a card like the others; from md up it has the large row above them.
  { label: "Company", name: "oneplace.hr", text: "AI that handles frontline hiring.", href: "https://oneplace.hr", image: "/home/hero-oneplace.webp", phoneOnly: true },
  { label: "App", name: "diil.app", text: "Daily jobs, coordinated by AI.", href: "https://diil.app", image: "/home/hero-diil.webp" },
  { label: "Platform", name: "benzin.mn", text: "Mobility superapp with 800K users.", href: "https://benzin.mn", image: "/home/hero-benzin.webp" },
  { label: "Platform", name: "oronsuuts.app", text: "AI that checked every document of new apartment buildings.", href: "https://oronsuuts.app", image: "/home/hero-oronsuuts.webp" },
  { label: "Family", name: "totu.kids", text: "Higgsfield of kids' games, where parents have control over screen time.", href: "https://totu.kids", image: "/home/hero-totu.webp" },
];

const out = { target: "_blank", rel: "noopener noreferrer" };
const rule = "border-[#343434]";
const arrow = "size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export default function Companies() {
  return (
    <section id="work" className="scroll-mt-14 bg-[#151515] text-white">
      <div className={`flex items-center justify-between gap-4 border-b px-5 py-5 md:px-8 ${rule}`}>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] md:text-[2.1rem]">Tech companies</h2>
        <p className="label text-neutral-400">01 / Companies</p>
      </div>

      <a href="https://oneplace.hr" {...out} className={`group hidden border-b md:grid lg:grid-cols-[7fr_5fr] ${rule}`}>
        <span className="flex flex-col px-5 py-8 md:px-8 md:py-10">
          <span className="label text-neutral-400">Company</span>
          <span className="my-8 block text-[2rem] font-semibold leading-[1.06] tracking-[-0.045em] sm:text-[2.6rem] lg:text-[3.1rem]">
            <span className="text-neutral-500">oneplace.hr.</span> AI that handles frontline hiring.
          </span>
          <span className="mt-auto flex items-end justify-between gap-6">
            <span className="leading-relaxed text-neutral-300">Visit oneplace.hr</span>
            <ArrowUpRight className={arrow} aria-hidden="true" />
          </span>
        </span>
        <span className={`relative block aspect-[8/5] overflow-hidden border-t lg:aspect-auto lg:min-h-[341px] lg:border-l lg:border-t-0 ${rule}`}>
          <Image src="/home/hero-oneplace.webp" alt="" fill sizes="(min-width: 1024px) 546px, 100vw" className="eco-photo object-cover" />
        </span>
      </a>

      <ul className="grid gap-px bg-[#343434] md:grid-cols-2 lg:grid-cols-4">
        {companies.map((c) => (
          <li key={c.name} className={`group relative flex gap-4 bg-[#151515] p-5 md:flex-col md:gap-5 lg:p-6 ${c.phoneOnly ? "md:hidden" : ""}`}>
            <span className="relative block aspect-square w-28 shrink-0 overflow-hidden md:aspect-[16/10] md:w-full">
              <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 280px, (min-width: 768px) 370px, 180px" className="eco-photo object-cover object-left-top" />
            </span>
            <span className="flex min-w-0 grow flex-col">
              <span className="label text-neutral-400">{c.label}</span>
              <span className="mt-2 flex items-start justify-between gap-3 text-lg font-semibold leading-tight tracking-[-0.03em] md:text-xl">
                <a href={c.href} {...out} className="after:absolute after:inset-0">
                  {c.name}
                </a>
                <ArrowUpRight className={`mt-0.5 ${arrow}`} aria-hidden="true" />
              </span>
              <span className="mt-1.5 text-[15px] leading-snug text-neutral-400">{c.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
