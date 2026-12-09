"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

type Item = {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar?: string;
  link?: string;
};

/** Scroll-snap carousel: swipe on touch, arrow buttons on desktop, native keyboard scrolling. */
export function TestimonialCarousel({ items }: { items: Item[] }) {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <div className="space-y-4">
      <ul
        ref={track}
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto pb-2"
        tabIndex={0}
        aria-label="Testimonials"
      >
        {items.map((x) => (
          <li
            key={x.id}
            className="gradient-border w-[85%] shrink-0 snap-start p-6 sm:w-[60%] lg:w-[40%]"
          >
            <Quote className="text-accent size-6" aria-hidden />
            <blockquote className="text-fg mt-3">“{x.quote}”</blockquote>
            <div className="mt-5 flex items-center gap-3">
              {x.avatar && (
                <Image src={x.avatar} alt="" width={40} height={40} className="rounded-full" />
              )}
              <div>
                <p className="font-medium">
                  {x.link ? (
                    <a href={x.link} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {x.name}
                    </a>
                  ) : (
                    x.name
                  )}
                </p>
                <p className="text-fg-muted text-sm">{x.role}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="icon" aria-label="Previous" onClick={() => scroll(-1)}>
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next" onClick={() => scroll(1)}>
            <ChevronRight />
          </Button>
        </div>
      )}
    </div>
  );
}
