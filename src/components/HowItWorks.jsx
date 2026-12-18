
import { useEffect, useRef, useState } from "react";
import {
  Lightbulb,
  FileSearch,
  Handshake,
  ChartNoAxesCombined,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Submit Your Idea",
    description: "Share your business idea, vision and goals.",
    detail:
      "Tell us what you are building, who it serves and where you want to take it.",
    image:
      "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?q=85&w=800&auto=format&fit=crop",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Idea Assessment",
    description: "Your proposal is reviewed for potential and feasibility.",
    detail: "We look at the market, the model and the team behind the idea.",
    image:
      "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?q=85&w=800&auto=format&fit=crop",
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Funding Discussion",
    description: "Explore possible investment opportunities together.",
    detail: "We align on structure, expectations and what support looks like.",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=85&w=800&auto=format&fit=crop",
    icon: Handshake,
  },
  {
    number: "04",
    title: "Partnership Agreement",
    description: "Agree on the terms and structure of the partnership.",
    detail:
      "Terms are documented clearly so both sides move forward with confidence.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=85&w=800&auto=format&fit=crop",
    icon: ChartNoAxesCombined,
  },
];

const DESKTOP_ARC_CLASSES = [
  "lg:translate-y-9 lg:-rotate-[7deg]",
  "lg:translate-y-1.5 lg:-rotate-[2.2deg]",
  "lg:translate-y-1.5 lg:rotate-[2.2deg]",
  "lg:translate-y-9 lg:rotate-[7deg]",
];

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const resumeTimerRef = useRef(null);

  const scrollToCard = (index) => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;

    activeIndexRef.current = index;
    setActiveIndex(index);

    const targetLeft =
      card.offsetLeft - (track.offsetWidth - card.offsetWidth) / 2;

    track.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track || track.scrollWidth <= track.clientWidth) return;

      const nextIndex = (activeIndexRef.current + 1) % steps.length;
      scrollToCard(nextIndex);
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseAutoScroll = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
  };

  const resumeAutoScroll = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsPaused(false), 3500);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.offsetWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(trackCenter - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    activeIndexRef.current = closestIndex;
    setActiveIndex(closestIndex);
  };

  return (
    <section
      id="process"
      className="bg-[#38271F] px-6 py-16 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="text-center">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-[#A9C5D0]">
            THE PROCESS
          </p>

          <h2 className="font-['Montserrat'] text-[clamp(1.3rem,6.4vw,2.25rem)] font-semibold leading-[1.15] text-white lg:text-5xl lg:leading-[1]">
            From Big Ideas to
            <span className="mt-1 block italic text-[#A9C5D0] lg:mt-2">
              Bigger Possibilities.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/80">
            Every meaningful partnership begins with a simple process.
            Here's how an idea can move towards an investment opportunity.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            onTouchStart={pauseAutoScroll}
            onTouchEnd={resumeAutoScroll}
            onMouseEnter={pauseAutoScroll}
            onMouseLeave={resumeAutoScroll}
            style={{ scrollbarWidth: "none" }}
            className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-4 pb-8 pt-4 lg:items-start lg:justify-center lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-16 lg:pt-8 [&::-webkit-scrollbar]:hidden"
          >
            {steps.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`group relative flex w-[80vw] max-w-[310px] shrink-0 snap-center flex-col justify-between rounded-3xl border border-[#D9D1C5] bg-white p-4 shadow-md transition-colors duration-300 hover:border-[#7796A3] hover:shadow-lg sm:w-[290px] lg:w-[295px] xl:w-[315px] ${DESKTOP_ARC_CLASSES[index]}`}
              >
                <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#DCE8EC]">
                  {step.image ? (
                    <img
                      src={step.image}
                      alt={step.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#38271F]">
                        <step.icon size={26} strokeWidth={1.6} />
                      </span>
                      <span className="text-xs font-medium tracking-wide text-[#74685F]">
                        Image {step.number}
                      </span>
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[#7796A3]">
                    STEP {step.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-5">
                  <div>
                    <h3 className="font-['Montserrat'] text-xl font-semibold text-[#38271F]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#74685F]">
                      {step.description}
                    </p>

                    <p className="mt-2 text-xs leading-5 text-[#74685F]/80">
                      {step.detail}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7796A3] transition-colors group-hover:text-[#38271F]">
                    Learn More
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between px-2 lg:hidden">
            <div className="flex items-center gap-2">
              {steps.map((step, index) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => {
                    pauseAutoScroll();
                    scrollToCard(index);
                    resumeAutoScroll();
                  }}
                  aria-label={`View step ${step.number}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-7 bg-[#A9C5D0]"
                      : "w-1.5 bg-white/30"
                  }`}
                />
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70">
              Swipe
              <ArrowRight size={13} className="text-[#A9C5D0]" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
