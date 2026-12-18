import Reveal from "./Reveal";
import { Target, Eye, Gem } from "lucide-react";

const items = [
  {
    title: "MISSION",
    icon: Target,
    color: "#527F94",
    marbleAccent: "#89B4C7",
    description:
      "To identify promising businesses and innovative ideas with growth potential, provide the financial investment, promotion, and strategic support they need, and establish valuable partnerships that create sustainable growth and profitability.",
  },
  {
    title: "VISION",
    icon: Eye,
    color: "#617D89",
    marbleAccent: "#9BB5C0",
    description:
      "To become a leading investment and business development group that identifies potential, empowers innovative minds, and transforms promising ideas into successful and sustainable brands. We envision a future where great business ideas are given the opportunity and support they need to thrive.",
  },
  {
    title: "VALUES",
    icon: Gem,
    color: "#718D98",
    marbleAccent: "#ADC4CD",
    description:
      "Innovation, Partnership, Growth, Integrity, and Influence. Evans Group values creativity, trust, shared interests, accountability, and strategic connections that help businesses achieve lasting success.",
  },
];

function RoundedHexagon({ fill, icon: Icon }) {
  return (
    <div className="relative flex h-[96px] w-[104px] items-center justify-center transition-transform duration-300 group-hover:-translate-y-2">
      <svg
        viewBox="0 0 100 110"
        className="absolute inset-0 h-full w-full drop-shadow-md"
      >
        {/* Outer White Border Hexagon */}
        <polygon
          points="50,4 94,29 94,81 50,106 6,81 6,29"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Inner Colored Hexagon */}
        <polygon
          points="50,11 87,32.5 87,77.5 50,99 13,77.5 13,32.5"
          fill={fill}
          stroke={fill}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>

      <Icon size={34} strokeWidth={1.6} className="relative z-10 text-white" />
    </div>
  );
}

export default function VisionMission() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-[#EEEAE2]"
    >

      {/* Hidden SVG filter for organic liquid-marble texture */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="marble-texture" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.025"
              numOctaves="4"
              seed="8"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="65"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-16 md:px-12 lg:px-20">
        <Reveal>
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-[#7796A3]">
              WHAT DRIVES EVANS GROUP
            </p>

            <h2 className="font-['Montserrat'] text-3xl font-bold text-[#38271F] md:text-5xl">
              Purpose, Vision & Values.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.12}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
                {/* Coloured Marbled + Grain Header */}
                <div
                  className="relative flex h-[215px] items-center justify-center overflow-hidden pb-6"
                  style={{ backgroundColor: item.color }}
                >
                  {/* Liquid Marble Swirl Layer */}
                  <div
                    className="pointer-events-none absolute -inset-12 opacity-45 mix-blend-soft-light"
                    style={{
                      filter: "url(#marble-texture)",
                      background: `
                        radial-gradient(circle at 25% 30%, ${item.marbleAccent} 0%, transparent 55%),
                        radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 45%),
                        radial-gradient(circle at 65% 80%, #1d2d35 0%, transparent 60%),
                        radial-gradient(circle at 15% 85%, ${item.marbleAccent} 0%, transparent 50%)
                      `,
                    }}
                  />

                  {/* Dotted Grain Layer */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage: `
                        radial-gradient(circle at 20% 25%, rgba(255,255,255,0.16) 0 2px, transparent 3px),
                        radial-gradient(circle at 75% 60%, rgba(255,255,255,0.12) 0 3px, transparent 4px),
                        radial-gradient(circle at 45% 80%, rgba(255,255,255,0.10) 0 2px, transparent 4px),
                        linear-gradient(135deg, rgba(255,255,255,0.12), transparent 65%)
                      `,
                      backgroundSize: "35px 35px, 45px 45px, 30px 30px, cover",
                    }}
                  />

                  <h3 className="relative z-10 font-['Montserrat'] text-2xl font-bold tracking-wider text-white drop-shadow-sm">
                    {item.title}
                  </h3>
                </div>

                {/* Overlapping Rounded White-Bordered Hexagon */}
                <div className="relative z-10 -mt-[48px] flex justify-center">
                  <RoundedHexagon fill={item.color} icon={item.icon} />
                </div>

                {/* Clean White Description Panel */}
                <div className="flex flex-1 flex-col items-center bg-gradient-to-b from-white to-[#F3F6F8] px-8 pb-9 pt-5 text-center">
                  <p className="text-sm leading-7 text-[#74685F]">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <span
                      className="block h-[2px] w-12 transition-all duration-300 group-hover:w-20"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Bottom Wave Divider — blends into the dark footer */}
      <svg
        data-wave-divider
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[70px] w-full sm:h-[90px] lg:h-[110px]"
      >
        <path
          d="M0,120 L0,48 C180,96 420,104 720,64 C1020,24 1260,40 1440,72 L1440,120 Z"
          fill="#38271F"
        />
      </svg>
    </section>
  );
}