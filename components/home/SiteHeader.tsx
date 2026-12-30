import Link from "next/link";
import { Menu } from "lucide-react";

const links = [
  { href: "/#work", label: "Companies" },
  { href: "/#ecosystem", label: "Ecosystem" },
  { href: "/#family", label: "Family" },
  { href: "/contact?topic=consulting", label: "Consulting" },
  { href: "/contact?topic=lessons", label: "Lessons" },
  { href: "/#media", label: "Media" },
  { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#dcdcd9] bg-[#f4f4f2]">
      <div className="mx-auto flex h-14 max-w-[1312px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold uppercase tracking-[-0.02em]">
          Khurelbaatar Bat-Orshikh
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-neutral-600 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-black">
              {l.label}
            </Link>
          ))}
        </nav>
        <details className="group relative lg:hidden">
          <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-lg border border-neutral-800 px-3.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
            Menu <Menu className="size-4" aria-hidden="true" />
          </summary>
          <nav className="absolute right-0 top-12 flex w-60 flex-col rounded-lg border border-[#dcdcd9] bg-white p-2 shadow-lg">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="rounded-md px-3 py-3 text-[15px] hover:bg-neutral-100">
                {l.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
