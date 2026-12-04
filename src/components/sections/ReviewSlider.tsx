"use client";

import { Children, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Reviews as a swipeable slider on phones (saves vertical space) and a grid from md up.
 * Native scroll-snap does the sliding; JS only adds the dots and a gentle auto-advance
 * that stops as soon as the visitor touches the slider.
 */
export default function ReviewSlider({ children, columns = 3 }: { children: React.ReactNode; columns?: 2 | 3 }) {
  const items = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const onScroll = () => {
      const slides = Array.from(el.children) as HTMLElement[];
      const centre = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - centre);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const stop = () => (touched.current = true);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", stop, { passive: true });
    el.addEventListener("touchstart", stop, { passive: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setInterval(() => {
      if (touched.current || reduce || !mobile.matches || document.hidden) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const slides = el.children;
      const next = (Math.round(el.scrollLeft / Math.max(1, (slides[0] as HTMLElement)?.offsetWidth || 1)) + 1) % slides.length;
      (slides[next] as HTMLElement)?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }, 5500);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("touchstart", stop);
      window.clearInterval(timer);
    };
  }, []);

  const go = (i: number) => {
    touched.current = true;
    (track.current?.children[i] as HTMLElement | undefined)?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div>
      <div
        ref={track}
        role="list"
        className={cn(
          "-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "md:mx-0 md:grid md:gap-4 md:overflow-visible md:px-0 md:pb-0",
          columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {items.map((child, i) => (
          <div key={i} role="listitem" className="w-[86%] shrink-0 snap-center md:w-auto">
            {child}
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex justify-center gap-2 md:hidden" role="tablist" aria-label="Choose review">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Review ${i + 1} of ${items.length}`}
              onClick={() => go(i)}
              className={cn("h-2 rounded-full transition-all duration-300", i === active ? "w-6 bg-accent" : "w-2 bg-ink/20")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
