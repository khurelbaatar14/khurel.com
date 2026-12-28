"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import { kinds, type MediaItem } from "@/lib/media-kinds";

const formatDate = (d: string) => d.replaceAll("-", ".");

/** YouTube items play in a dialog, the rest open their page. */
export default function Feed({ items }: { items: MediaItem[] }) {
  const [playing, setPlaying] = useState<MediaItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (playing) dialog.current?.showModal();
  }, [playing]);

  return (
    <>
      <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.url}>
            <Row item={item} onPlay={() => setPlaying(item)} />
          </li>
        ))}
      </ul>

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

function Row({ item, onPlay }: { item: MediaItem; onPlay: () => void }) {
  const Icon = item.youtubeId ? Play : ArrowUpRight;
  const body = (
    <>
      <span className="relative block aspect-video w-24 shrink-0 overflow-hidden bg-neutral-200">
        {item.image && (
          <Image
            src={item.image}
            alt=""
            fill
            unoptimized={item.image.startsWith("http")}
            sizes="96px"
            className="object-cover object-[50%_25%]"
          />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="label block text-neutral-500">
          {kinds[item.kind]} / {item.source}
          {item.date && <span> / {formatDate(item.date)}</span>}
        </span>
        <span className="mt-1 block text-[15px] font-medium leading-snug underline-offset-4 group-hover:underline">
          {item.title}
        </span>
      </span>
      <Icon className="size-4 shrink-0 text-neutral-500 group-hover:text-black" aria-hidden="true" />
    </>
  );
  const cls = "group flex w-full items-center gap-4 text-left";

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
