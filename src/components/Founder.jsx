import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";
import founderImg from "../assets/founder.jpeg";

export default function Founder() {
  return (
    <section
      id="founder"
      className="bg-[#EEEAE2] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <Reveal>
          <div className="mb-14 text-center">
            <p className="mb-4 text-xs font-bold tracking-[0.3em] text-[#7796A3]">
              THE PERSON BEHIND THE VISION
            </p>

            <h2 className="font-['Montserrat'] text-[clamp(1.3rem,6.4vw,2.25rem)] font-semibold leading-[1.15] text-[#38271F] lg:text-5xl lg:leading-[1]">
              ABOUT THE <span className="text-[#7796A3]">FOUNDER</span>
            </h2>
          </div>
        </Reveal>

        {/* Main Content Grid */}
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,68ch)_420px] lg:justify-center lg:gap-16">
          {/* Left Column: Founder Biography */}
          <Reveal>
            <div className="max-w-[68ch]">
              <div className="space-y-5 text-sm leading-8 text-[#74685F] md:text-base">
                <p>
                  Evans Oscar, born on November 28, is a young Nigerian
                  entrepreneur with a genuine passion for business, innovation,
                  and creating opportunities for others. His interest in
                  business goes beyond making profits; he is driven by the
                  desire to build something meaningful, identify opportunities,
                  and contribute to the growth of other ambitious individuals.
                </p>

                {/* <p>
                  As someone who developed a strong interest in entrepreneurship
                  from a young age, Evans believes that some of the greatest
                  business opportunities begin with simple but powerful ideas.
                  However, he also recognizes that many talented young people
                  have creative business ideas and the determination to succeed
                  but lack the financial resources to turn those ideas into
                  reality.
                </p> */}

                <p>
                  Recognizing that many talented young people have creative
                  ideas but lack the capital to bring them to life, Evans
                  established EVANS GROUPS — a platform created to bridge the
                  gap between innovative ideas and financial opportunities by
                  identifying promising entrepreneurs, supporting emerging
                  businesses, and providing strategic investment to build
                  successful brands.
                </p>

                {/* <p>
                  As a young entrepreneur himself, Evans understands the
                  importance of creating opportunities for other young people.
                  He strongly believes that age should never be a limitation to
                  ambition, innovation, or achievement. His vision is to see
                  more young people become business owners, develop their ideas,
                  build sustainable enterprises, and achieve financial
                  independence.
                </p> */}

                {/* <p>
                  Beyond entrepreneurship, Evans Oscar is a Christian
                  and a member of the Redeemed Christian Church of God
                  (RCCG), with faith serving as an important part of
                  his personal values and approach to life.
                </p> */}

                <p>
                  Through EVANS GROUPS, Evans is committed to building a culture
                  of opportunity, partnership, innovation, and strategic
                  investment — empowering people, developing businesses, and
                  shaping a generation of forward-thinking entrepreneurs.
                </p>
              </div>

              {/* Founder Quote */}
              <div className="mt-10 rounded-r-xl border-l-2 border-[#7796A3] bg-white/50 py-5 pl-6 pr-5">
                <p className="font-['Montserrat'] text-base font-semibold italic leading-relaxed text-[#38271F] md:text-lg">
                  "A great idea should not remain a dream simply because its
                  creator lacks the resources to make it happen."
                </p>
                <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-[#7796A3]">
                  EVANS OSCAR — FOUNDER, EVANS GROUPS
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Founder Picture Holder */}
          <Reveal delay={0.15}>
            <div className="lg:sticky lg:top-28">
              <div className="mx-auto w-full max-w-[420px] lg:ml-auto lg:mr-0">
                {/* Offset decorative border kept flush with top edge */}
                <div className="relative pb-3 pr-3">
                  <div className="pointer-events-none absolute bottom-0 left-3 right-0 top-3 rounded-2xl border border-[#7796A3]/40" />

                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#38271F]/10 bg-[#263D49] shadow-2xl">
                    <img
                      src={founderImg}
                      alt="Evans Oscar, Founder of Evans Groups"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Caption Footer */}
                <div className="mt-5 flex items-center justify-between border-b border-[#38271F]/15 pb-4">
                  <div>
                    <p className="font-['Montserrat'] text-lg font-bold text-[#38271F]">
                      Evans Oscar
                    </p>
                    <p className="mt-1 text-xs tracking-[0.18em] text-[#7796A3]">
                      FOUNDER, EVANS GROUPS
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#38271F]/15 bg-white text-[#7796A3]">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}