"use client";

import { useEffect, useRef } from "react";

/** A short silent loop. It plays only while on screen, and shows its still picture when reduced motion is on. */
export default function Clip({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={`/video/${name}.webp`} aria-label={label} className="aspect-[9/16] w-full rounded-2xl bg-black object-cover">
      <source src={`/video/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
