"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Play, X } from "lucide-react";
import { kinds, type Kind, type MediaItem } from "@/lib/media-kinds";

const formatDate = (d: string) => d.replaceAll("-", ".");

/** Filterable cards. YouTube items play in a dialog, the rest open their page. */
export default function Feed({ items }: { items: MediaItem[] }) {
  const [kind, setKind] = useState<Kind | "all">("all");
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState<MediaItem | null>(null);
  const filterRow = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (playing) dialog.current?.showModal();
  }, [playing]);

  const shown = items.filter((i) => kind === "all" || i.kind === kind);
  // Phones start with the key items; a filter or the button shows the rest. Larger screens always show everything.
  const short = kind === "all" && !open;
  const toggle = () => {
    setOpen(!open);
    if (open) filterRow.current?.scrollIntoView();
  };
  const filters: [Kind | "all", string][] = [
    ["all", "All"],
    ...(Object.entries(kinds) as [Kind, string][]).filter(([k]) => items.some((i) => i.kind === k)),
  ];

  return (
    <>
      <div ref={filterRow} className="flex scroll-mt-14 flex-wrap gap-2 border-b border-[#dcdcd9] px-5 py-3.5 md:px-8">
        {filters.map(([k, label]) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={`h-9 cursor-pointer rounded-full border px-4 text-sm ${
              kind === k ? "border-neutral-900 bg-neutral-900 text-white" : "border-[#dcdcd9] bg-white hover:border-neutral-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Each card draws its right and bottom rule; the overhang is clipped so none doubles the frame. */}
      <div className="overflow-hidden">
        <ul className="-mb-px -mr-px grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          {shown.map((item) => (
            <li key={item.url} className={`border-b border-r border-[#dcdcd9] ${short && !item.key ? "hidden md:block" : ""}`}>
              <Card item={item} onPlay={() => setPlaying(item)} />
            </li>
          ))}
        </ul>
      </div>
      {kind === "all" && (
        <div className="border-t border-[#dcdcd9] p-5 md:hidden">
          <button
            type="button"
            aria-expanded={open}
            onClick={toggle}
            className="flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#dcdcd9] bg-white text-[15px] font-medium"
          >
            {open ? "Show less" : `Show all ${items.length}`}
            <ChevronDown className={`size-4 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label={playing?.title}
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(1100px,94vw)] bg-transparent backdrop:bg-black/85"
      >
        {playing && (
          <div className="flex flex-col gap-3 text-white">
            <div className="flex items-start justify-between gap-4">
              <p className="pt-2 text-base font-medium">{playing.title}</p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Close"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/30"
              >
                <X className="size-5" />
              </button>
            </div>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${playing.youtubeId}?autoplay=1&rel=0`}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              className="aspect-video w-full rounded-lg bg-black"
            />
          </div>
        )}
      </dialog>
    </>
  );
}

function Card({ item, onPlay }: { item: MediaItem; onPlay: () => void }) {
  const body = (
    <>
      <span className="relative block aspect-video w-full overflow-hidden bg-neutral-200">
        {item.image && (
          <Image
            src={item.image}
            alt=""
            fill
            unoptimized={item.image.startsWith("http")}
            sizes="(min-width: 1024px) 220px, 45vw"
            className="object-cover object-[50%_25%]"
          />
        )}
        {item.youtubeId && (
          <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-white">
            <Play className="size-3 fill-current" aria-hidden="true" />
          </span>
        )}
      </span>
      <span className="label mt-4 block text-neutral-500">{kinds[item.kind]}</span>
      <span className="mb-4 mt-1.5 block font-semibold leading-[1.25] tracking-[-0.025em] underline-offset-4 group-hover:underline">
        {item.title}
      </span>
      <span className="mt-auto block text-[13px] leading-snug text-neutral-500">
        {item.source}
        {item.date && <span className="block">{formatDate(item.date)}</span>}
      </span>
    </>
  );
  const cls = "group flex h-full w-full flex-col px-5 py-5 text-left lg:px-8 lg:py-6";

  if (item.youtubeId)
    return (
      <button type="button" onClick={onPlay} className={`${cls} cursor-pointer`}>
        {body}
      </button>
    );
  const external = item.url.startsWith("http");
  return (
    <a href={item.url} className={cls} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {body}
    </a>
  );
}
