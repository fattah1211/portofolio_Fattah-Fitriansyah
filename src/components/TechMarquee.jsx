import React from "react";
import { techStacks } from "../data/portfolioData";

const TechMarquee = () => {
  const items = [...techStacks, ...techStacks];

  return (
    <section
      aria-label="Teknologi yang digunakan"
      className="relative z-10 w-full py-5 border-y border-white/[0.06] bg-white/[0.015] backdrop-blur-sm overflow-hidden"
    >
      <div className="group marquee-mask w-full overflow-hidden">
        <div className="flex w-max items-center gap-4 animate-marquee group-hover:[animation-play-state:paused]">
          {items.map((item, idx) => (
            <div
              key={`${item.language}-${idx}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.07] text-slate-300/80 hover:text-white hover:border-purple-400/35 hover:bg-white/[0.06] transition-all duration-300 select-none"
            >
              <img
                src={`/${item.icon}`}
                alt={item.language}
                loading="lazy"
                className="w-5 h-5 object-contain opacity-85"
              />
              <span className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap">
                {item.language}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
