import { ArrowUpRight } from "lucide-react";
import Clip from "@/components/home/Clip";

// Raising my child: a short clip of Khurel and his child playing Totu, and his Totu reel, in the same design as Companies and
// Ecosystem. The story is from his own Totu reel.

const rule = "border-[#343434]";

export default function Family() {
  return (
    <section id="family" className="mt-2 scroll-mt-14 bg-[#151515] text-white">
      <div className={`flex items-center justify-between gap-4 border-b px-5 py-5 md:px-8 ${rule}`}>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] md:text-[2.1rem]">Raising my child</h2>
        <p className="label text-neutral-400">03 / Family</p>
      </div>
      {/* Text, videos, button: in this order on phones; from md up the videos sit to the right of the other two. */}
      <div className="grid md:grid-cols-2 md:grid-rows-[1fr_auto]">
        <div className="flex flex-col items-start px-5 py-8 md:px-8 md:pb-0 md:pt-10">
          <span className="label text-neutral-400">Why I started Totu</span>
          <p className="my-8 text-[2rem] font-semibold leading-[1.06] tracking-[-0.045em] sm:text-[2.6rem] lg:text-[3.1rem]">
            <span className="text-neutral-500">A cartoon scared my child</span> so I decided to take full control over screen time.
          </p>
          <p className="max-w-md leading-relaxed text-neutral-300">
            Calm stories first, then games. That became Totu.
          </p>
        </div>
        <div className={`grid grid-cols-2 content-center gap-3 border-t p-5 md:col-start-2 md:row-span-2 md:row-start-1 md:border-l md:border-t-0 md:gap-4 md:p-8 ${rule}`}>
          <Clip name="play-together" label="Khurelbaatar and his child playing a Totu running game on the TV" />
          <video
            controls
            playsInline
            preload="none"
            poster="/video/totu-reel.webp"
            aria-label="The cartoon that scared my child: Khurelbaatar on why he started Totu"
            className="aspect-[9/16] w-full rounded-2xl bg-black object-cover"
          >
            <source src="/video/totu-reel.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="px-5 pb-8 pt-2 md:px-8 md:pt-8">
          <a
            href="https://totu.kids"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white px-5 text-[15px] font-medium tracking-[-0.01em] text-neutral-900 hover:bg-neutral-200"
          >
            Try totu.kids <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
