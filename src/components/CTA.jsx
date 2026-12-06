
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="bg-[#0F1318] px-6 py-20 md:px-12 lg:px-20">
      <Reveal className="mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#18232B] px-6 py-16 text-center sm:px-12 md:py-20">

          {/* Decorative accents */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#7796A3]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#7796A3]/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">

            <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-[#A9C5D0]">
              <span className="h-[2px] w-8 bg-[#7796A3]" />
              YOUR NEXT CHAPTER STARTS HERE
              <span className="h-[2px] w-8 bg-[#7796A3]" />
            </span>

            <h2 className="font-['Montserrat'] text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              Great Things Begin
              <span className="mt-2 block italic text-[#A9C5D0]">
                With an Idea.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              Have a promising business idea? Evans Group welcomes innovative
              thinkers to explore opportunities for funding, growth and
              meaningful partnerships.
            </p>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#7796A3] px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#A9C5D0] hover:text-[#0F1318]"
            >
              Submit Your Idea
              <ArrowUpRight size={18} />
            </a>

          </div>
        </div>
      </Reveal>
    </section>
  );
}
