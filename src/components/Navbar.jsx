
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../assets/evanslogo.png";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "How It Works", href: "#process" },
  { name: "Why Us", href: "#why-us" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-[#191614]/85 shadow-lg backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 md:px-12 lg:px-20">

        <a
          href="#home"
          className="flex items-center gap-2.5 font-sans text-2xl font-extrabold tracking-tight text-white"
        >
          <img
            src={logo}
            alt="Evans Group logo"
            className="h-10 w-auto object-contain"
          />
          <span>
            EVANS <span className="text-[#A9C5D0]">GROUP.</span>
          </span>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-[#A9C5D0]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#38271F] lg:flex"
        >
          Submit Your Idea <ArrowUpRight size={17} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[rgba(255,255,255,0.12)] text-white backdrop-blur-[8px] transition-colors hover:bg-[rgba(255,255,255,0.2)] lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#211B18]/95 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-white/90 transition-colors hover:text-[#A9C5D0]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#7796A3] px-6 py-3 text-center text-sm font-semibold text-white"
            >
              Submit Your Idea
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
