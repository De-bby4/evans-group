import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

// ================= DESKTOP SEGMENTS =================
const DESKTOP_SEGMENTS = [
  {
    id: "d-seg-1",
    d: "M 1308 0 C 1340 120, 1335 265, 1266 368",
    endDot: { cx: 1266, cy: 368 },
    delay: 0,
    duration: 500,
  },
  {
    id: "d-seg-2",
    d: "M 1162 485 C 1112 555, 1052 610, 982 622",
    startDot: { cx: 1162, cy: 485 },
    endDot: { cx: 982, cy: 622 },
    delay: 520,
    duration: 500,
  },
  {
    id: "d-seg-3",
    d: "M 858 636 C 772 628, 712 580, 655 510",
    startDot: { cx: 858, cy: 636 },
    endDot: { cx: 655, cy: 510 },
    delay: 1040,
    duration: 500,
  },
  {
    id: "d-seg-4",
    d: "M 485 432 C 380 435, 315 525, 315 655 C 315 745, 475 745, 475 635 C 475 558, 385 520, 310 530",
    startDot: { cx: 485, cy: 432 },
    endDot: { cx: 310, cy: 530 },
    delay: 1560,
    duration: 900,
  },
  {
    id: "d-seg-5",
    d: "M 130 590 C 78 640, 42 715, 18 810",
    startDot: { cx: 130, cy: 590 },
    delay: 2480,
    duration: 420,
  },
];

const DESKTOP_MILESTONES = [
  {
    step: "01",
    label: "Identifying promising business ideas",
    posClass: "left-[84%] top-[48%]",
    maxWidth: "max-w-[190px]",
    showBar: true,
    delay: 420,
  },
  {
    step: "02",
    label: "Reviewing business proposals",
    posClass: "left-[62.5%] top-[74%]",
    maxWidth: "max-w-[180px]",
    showBar: false,
    delay: 940,
  },
  {
    step: "03",
    label: "Exploring funding opportunities",
    posClass: "left-[37%] top-[49.5%]",
    maxWidth: "max-w-[165px]",
    showBar: false,
    delay: 1460,
  },
  {
    step: "04",
    label: "Building meaningful partnerships",
    posClass: "left-[10.8%] top-[64.5%]",
    maxWidth: "max-w-[130px]",
    showBar: false,
    delay: 2360,
  },
];

// ================= MOBILE SEGMENTS (viewBox: 360 x 560) =================
const MOBILE_SEGMENTS = [
  {
    id: "m-seg-1",
    // Bleeds in from the extreme right edge ("wall") and stops cleanly right of 01
    d: "M 460 -16 C 390 0, 300 22, 258 48",
    endDot: { cx: 258, cy: 48 },
    delay: 0,
    duration: 400,
  },
  {
    id: "m-seg-2",
    // Starts cleanly left of 01 and curves gently down-left to top-right of 02
    d: "M 172 92 C 142 96, 118 124, 105 162",
    startDot: { cx: 172, cy: 92 },
    endDot: { cx: 105, cy: 162 },
    delay: 440,
    duration: 460,
  },
  {
    id: "m-seg-3",
    // Starts below 02 and curves gently down-right to left of 03
    d: "M 92 268 C 102 304, 126 328, 158 338",
    startDot: { cx: 92, cy: 268 },
    endDot: { cx: 158, cy: 338 },
    delay: 980,
    duration: 460,
  },
  {
    id: "m-seg-4",
    // Drops from below 03, loops around the bottom-right, crosses over, and finishes right of 04
    d: "M 206 405 C 202 452, 198 522, 224 528 C 266 536, 282 486, 250 462 C 220 442, 178 440, 134 442",
    startDot: { cx: 206, cy: 405 },
    endDot: { cx: 134, cy: 442 },
    delay: 1520,
    duration: 850,
  },
  {
    id: "m-seg-5",
    // Starts well clear of 04's text and curves straight into the bottom edge ("ground")
    d: "M 32 488 C 14 516, 6 558, 2 620",
    startDot: { cx: 32, cy: 488 },
    delay: 2460,
    duration: 360,
  },
];

const MOBILE_MILESTONES = [
  {
    step: "01",
    label: "Identifying promising business ideas",
    posClass: "left-[55%] top-[6%]",
    maxWidth: "max-w-[152px]",
    delay: 280,
  },
  {
    step: "02",
    label: "Reviewing business proposals",
    posClass: "left-[4%] top-[30%]",
    maxWidth: "max-w-[160px]",
    delay: 860,
  },
  {
    step: "03",
    label: "Exploring funding opportunities",
    posClass: "left-[52%] top-[54%]",
    maxWidth: "max-w-[160px]",
    delay: 1400,
  },
  {
    step: "04",
    label: "Building meaningful partnerships",
    posClass: "left-[17%] top-[74%]",
    maxWidth: "max-w-[130px]",
    delay: 2280,
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0F1318]"
    >
      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="relative mx-auto hidden aspect-[16/9] max-h-[760px] w-full max-w-[1360px] lg:block">
        {/* Centered Editorial Copy */}
        <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col items-center px-6 pt-14 text-center xl:pt-16">
          <Reveal className="mb-4 flex items-center justify-center gap-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9C5D0]/80">
              About Evans Group
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-center font-['Montserrat'] text-4xl font-semibold text-white md:text-5xl">
              <span className="block whitespace-nowrap">
                Backing Bold Ideas.
              </span>
              <span className="mt-2 block whitespace-nowrap italic text-[#8CA6B3]">
                Building Bigger Futures.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/65">
              A great idea deserves the opportunity to grow. Evans Group
              connects innovative thinkers with financial investment and
              strategic partnerships.
            </p>
          </Reveal>
        </div>

        {/* Edge-to-Edge Self-Drawing SVG Path */}
        <svg
          viewBox="0 0 1440 810"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <filter
              id="about-dot-glow"
              x="-200%"
              y="-200%"
              width="500%"
              height="500%"
            >
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {DESKTOP_SEGMENTS.map((seg) => (
            <g key={seg.id}>
              <path
                d={seg.d}
                pathLength={1}
                stroke="#9DB8C4"
                strokeOpacity={inView ? 0.85 : 0}
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: inView ? 0 : 1,
                  transition: `stroke-dashoffset ${seg.duration}ms cubic-bezier(0.25, 0.9, 0.35, 1) ${seg.delay}ms, stroke-opacity 150ms ease-out ${seg.delay}ms`,
                }}
              />

              {seg.startDot && (
                <g
                  style={{
                    opacity: inView ? 1 : 0,
                    transition: `opacity 350ms ease-out ${seg.delay}ms`,
                  }}
                >
                  <circle
                    cx={seg.startDot.cx}
                    cy={seg.startDot.cy}
                    r="11"
                    fill="#A9C5D0"
                    fillOpacity="0.22"
                  />
                  <circle
                    cx={seg.startDot.cx}
                    cy={seg.startDot.cy}
                    r="4.5"
                    fill="#DCEBF0"
                    filter="url(#about-dot-glow)"
                  />
                </g>
              )}

              {seg.endDot && (
                <g
                  style={{
                    opacity: inView ? 1 : 0,
                    transition: `opacity 350ms ease-out ${seg.delay + seg.duration - 80}ms`,
                  }}
                >
                  <circle
                    cx={seg.endDot.cx}
                    cy={seg.endDot.cy}
                    r="11"
                    fill="#A9C5D0"
                    fillOpacity="0.22"
                  />
                  <circle
                    cx={seg.endDot.cx}
                    cy={seg.endDot.cy}
                    r="4.5"
                    fill="#DCEBF0"
                    filter="url(#about-dot-glow)"
                  />
                </g>
              )}
            </g>
          ))}
        </svg>

        {/* 01 – 04 Milestone Labels */}
        {DESKTOP_MILESTONES.map((item) => (
          <div
            key={item.step}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(10px)",
              transition: `opacity 450ms ease-out ${item.delay}ms, transform 450ms ease-out ${item.delay}ms`,
            }}
            className={`absolute z-10 ${item.posClass} ${item.maxWidth}`}
          >
            <span className="block font-['Montserrat'] text-[34px] font-light leading-none tracking-tight text-white xl:text-[42px]">
              {item.step}
            </span>

            {item.showBar && (
              <span className="mt-2.5 block h-[2px] w-10 bg-gradient-to-r from-[#A9C5D0] to-white/20" />
            )}

            <p className="mt-2.5 text-[13px] font-normal leading-5 text-white/85 xl:text-sm">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* ================= MOBILE & TABLET ================= */}
      <div className="flex min-h-[100svh] flex-col justify-between px-6 pb-0 pt-16 md:px-12 lg:hidden">
        <div>
          <Reveal className="mb-4 flex items-center justify-center gap-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9C5D0]/80">
              About Evans Group
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-center font-['Montserrat'] text-[clamp(1.3rem,6.4vw,2.25rem)] font-semibold leading-[1.15] text-white">
              <span className="block whitespace-nowrap">
                Backing Bold Ideas.
              </span>
              <span className="mt-1 block whitespace-nowrap italic text-[#8CA6B3]">
                Building Bigger Futures.
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl leading-7 text-white/65">
              A great idea deserves the opportunity to grow. Evans Group
              connects innovative thinkers with financial investment and
              strategic partnerships.
            </p>
          </Reveal>
        </div>

        {/* Locked 360x560 Aspect Ratio Canvas so SVG & Text Stay 1:1 Aligned */}
        <div className="relative mx-auto mt-8 aspect-[360/560] w-full max-w-[360px]">
          <svg
            viewBox="0 0 360 560"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <filter
                id="mobile-dot-glow"
                x="-200%"
                y="-200%"
                width="500%"
                height="500%"
              >
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {MOBILE_SEGMENTS.map((seg) => (
              <g key={seg.id}>
                <path
                  d={seg.d}
                  pathLength={1}
                  stroke="#9DB8C4"
                  strokeOpacity={inView ? 0.85 : 0}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 1,
                    strokeDashoffset: inView ? 0 : 1,
                    transition: `stroke-dashoffset ${seg.duration}ms cubic-bezier(0.25, 0.9, 0.35, 1) ${seg.delay}ms, stroke-opacity 150ms ease-out ${seg.delay}ms`,
                  }}
                />

                {seg.startDot && (
                  <g
                    style={{
                      opacity: inView ? 1 : 0,
                      transition: `opacity 350ms ease-out ${seg.delay}ms`,
                    }}
                  >
                    <circle
                      cx={seg.startDot.cx}
                      cy={seg.startDot.cy}
                      r="9"
                      fill="#A9C5D0"
                      fillOpacity="0.22"
                    />
                    <circle
                      cx={seg.startDot.cx}
                      cy={seg.startDot.cy}
                      r="3.8"
                      fill="#DCEBF0"
                      filter="url(#mobile-dot-glow)"
                    />
                  </g>
                )}

                {seg.endDot && (
                  <g
                    style={{
                      opacity: inView ? 1 : 0,
                      transition: `opacity 350ms ease-out ${seg.delay + seg.duration - 80}ms`,
                    }}
                  >
                    <circle
                      cx={seg.endDot.cx}
                      cy={seg.endDot.cy}
                      r="9"
                      fill="#A9C5D0"
                      fillOpacity="0.22"
                    />
                    <circle
                      cx={seg.endDot.cx}
                      cy={seg.endDot.cy}
                      r="3.8"
                      fill="#DCEBF0"
                      filter="url(#mobile-dot-glow)"
                    />
                  </g>
                )}
              </g>
            ))}
          </svg>

          {/* Staggered Alternating Milestone Labels */}
          {MOBILE_MILESTONES.map((item) => (
            <div
              key={item.step}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(10px)",
                transition: `opacity 450ms ease-out ${item.delay}ms, transform 450ms ease-out ${item.delay}ms`,
              }}
              className={`absolute z-10 flex flex-col ${item.posClass} ${item.maxWidth}`}
            >
              <span className="font-['Montserrat'] text-[28px] font-light leading-none text-white sm:text-3xl">
                {item.step}
              </span>
              <span className="mt-1.5 block h-[1.5px] w-8 bg-gradient-to-r from-[#A9C5D0] to-white/10" />
              <p className="mt-2 text-[13px] font-normal leading-[1.45] text-white/85 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}