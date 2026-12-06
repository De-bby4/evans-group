
import {
  Wallet,
  Target,
  TrendingUp,
  Handshake,
} from "lucide-react";
import Reveal from "./Reveal";

const benefits = [
  {
    icon: Wallet,
    title: "Funding Opportunities",
    description:
      "Explore potential financial backing for promising business ideas.",
  },
  {
    icon: Target,
    title: "Shared Vision",
    description:
      "Build partnerships around clear goals and shared ambitions.",
  },
  {
    icon: TrendingUp,
    title: "Growth Opportunities",
    description:
      "Give promising concepts an opportunity to develop into businesses.",
  },
  {
    icon: Handshake,
    title: "Mutual Partnership",
    description:
      "Establish clear expectations and mutually agreed investment terms.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-[#F8F6F1] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto max-w-[1400px]">

        <Reveal className="mb-14 text-center">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-[#7796A3]">
            THE EVANS GROUP DIFFERENCE
          </p>

          <h2 className="font-['Montserrat'] text-4xl font-semibold text-[#38271F] md:text-5xl">
            More Than Funding.
            <span className="mt-2 block italic text-[#7796A3]">
              A True Partnership.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#74685F]">
            Meaningful business partnerships require more than financial
            support. They require a shared vision, transparency, commitment
            and clearly defined expectations.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <Reveal
                key={benefit.title}
                delay={index * 0.08}
                className={`rounded-2xl p-8 ${
                  index % 2 === 0
                    ? "bg-[#EEEAE2]"
                    : "bg-[#DCE8EC]"
                }`}
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F8F6F1] text-[#38271F]">
                  <Icon size={27} strokeWidth={1.6} />
                </div>

                <h3 className="mb-4 font-serif text-2xl font-semibold text-[#38271F]">
                  {benefit.title}
                </h3>

                <p className="text-sm leading-7 text-[#74685F]">
                  {benefit.description}
                </p>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
