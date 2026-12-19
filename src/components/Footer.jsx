import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import logo from "../assets/evanslogo.png";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "How It Works", href: "#process" },
  { name: "Why Us", href: "#why-us" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 -mt-[2px] bg-[#38271F] px-6 py-16 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 border-b border-white/20 pb-12 md:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <a href="#home" className="flex items-center gap-3 font-serif text-3xl font-bold">
              <img
                src={logo}
                alt="Evans Group logo"
                className="h-11 w-auto object-contain"
              />
              <span>
                EVANS <span className="text-[#A9C5D0]">GROUP.</span>
              </span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/75">
              Exploring promising ideas, investment opportunities and
              meaningful business partnerships.
            </p>

            <p className="mt-6 text-xs font-semibold tracking-widest text-[#A9C5D0]">
              INVEST. PARTNER. GROW.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="mb-6 font-semibold">Quick Links</h3>

            <div className="grid grid-cols-2 gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-white/75 transition-colors hover:text-[#A9C5D0]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <h3 className="mb-6 font-semibold">Let's Connect</h3>

            <p className="text-sm leading-7 text-white/75">
              Have an idea worth exploring? Take the first step and
              introduce your business proposal.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A9C5D0] hover:text-white"
            >
              Get in Touch <ArrowUpRight size={17} />
            </a>
          </Reveal>
        </div>

        <Reveal>
          <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/75 sm:flex-row">
            <p>© {new Date().getFullYear()} Evans Group. All Rights Reserved.</p>
            <p className="italic">Turning Ideas Into Impact.</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}