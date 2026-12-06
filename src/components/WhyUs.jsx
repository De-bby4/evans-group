
import { useState } from "react";
import Reveal from "./Reveal";

const pillars = [
  {
    number: "01",
    title: "Funding Opportunities",
    description:
      "Explore potential financial backing for promising business ideas.",
  },
  {
    number: "02",
    title: "Shared Vision",
    description:
      "Build partnerships around clear goals and shared ambitions.",
  },
  {
    number: "03",
    title: "Growth Opportunities",
    description:
      "Give promising concepts an opportunity to develop into businesses.",
  },
  {
    number: "04",
    title: "Mutual Partnership",
    description:
      "Establish clear expectations and mutually agreed investment terms.",
  },
];

export default function WhyUs() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section id="why-us" className="bg-[#0F1318] py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20">
        {/* ================= TOP HEADER (UNCHANGED) ================= */}
        <Reveal className="mb-16 text-center lg:mb-24">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#A9C5D0]">
            The Evans Group Difference
          </p>

          <h2 className="font-['Montserrat'] text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
            More Than Funding.
            <span className="mt-2 block italic text-[#A9C5D0]">
              A True Partnership.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#C4C0BA] sm:text-base">
            Meaningful business partnerships require more than financial
            support. They require a shared vision, transparency, commitment and
            clearly defined expectations.
          </p>
        </Reveal>

        {/* ================= 01–04 EDITORIAL NUMERALS ================= */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {pillars.map((item, idx) => {
              const isActive = activeIndex === idx;

              return (
                <div
                  key={item.number}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="group cursor-pointer text-center"
                >
                  {/* Cropped Oversized Numeral */}
                  <div className="relative mx-auto h-[62px] overflow-hidden border-b border-white/15 sm:h-[72px]">
                    <span
                      className={`block select-none font-['Montserrat'] text-[84px] font-extrabold leading-[0.82] tracking-tighter transition-colors duration-300 sm:text-[96px] ${
                        isActive
                          ? "text-[#7796A3]"
                          : "text-white/15 group-hover:text-[#A9C5D0]/70"
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  {/* Title & Copy */}
                  <h3 className="mt-6 font-['Montserrat'] text-lg font-semibold text-white transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-[260px] text-sm leading-6 text-[#C4C0BA]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
