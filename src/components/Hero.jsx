import { useState, useEffect } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";

const phrases = [
  "IDEAS BECOME REALITY.",
  "DREAMS BECOME BUSINESSES.",
  "BUILDING BETTER FUTURES.",
  "POTENTIAL INTO PROGRESS.",
  "INVESTING IN GREAT IDEAS.",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < currentPhrase.length) {
          setText(currentPhrase.slice(0, text.length + 1));
        } else {
          setDeleting(true);
        }
      } else {
        if (text.length > 0) {
          setText(currentPhrase.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, deleting ? 35 : text === currentPhrase ? 1800 : 75);

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#38271F] md:min-h-[640px] md:h-[min(100svh,840px)] md:flex-row md:items-center md:justify-start"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1800&auto=format&fit=crop')",
        }}
      />

      <div
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(25,22,20,0.90) 0%, rgba(25,22,20,0.78) 45%, rgba(25,22,20,0.30) 100%)",
        }}
      />

      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage:
            "linear-gradient(to top, rgba(10,14,18,0.92) 0%, rgba(10,14,18,0.25) 100%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1500px] flex-col justify-end px-5 pb-12 pt-28 sm:px-6 sm:pb-16 md:justify-center md:px-12 md:pb-12 md:pt-24 lg:px-20">
        <div className="w-full">
          <h1 className="font-['Montserrat'] text-[clamp(1.95rem,8.5vw,2.55rem)] font-extrabold leading-[1.06] tracking-tight text-white md:text-5xl lg:text-[69px]">
            <span className="block whitespace-nowrap">BIG IDEAS.</span>
            <span className="block whitespace-nowrap">BIG POSSIBILITIES.</span>
            <span className="block text-[#A9C5D0]">
              {text}
              <span className="ml-1 inline-block h-[0.85em] w-[2px] translate-y-1 animate-pulse bg-[#A9C5D0]" />
            </span>
          </h1>

          <p className="mt-4 w-full text-[15px] leading-[1.6] text-white/85 sm:mt-5 sm:text-base md:max-w-3xl md:text-lg md:leading-8">
            Every great business starts with an idea. Evans Group helps
            promising entrepreneurs explore opportunities for strategic
            funding and meaningful business partnerships.
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 md:mt-7 md:w-auto md:flex-row md:flex-wrap md:gap-4">
            <a
              href="#contact"
              className="inline-flex h-[50px] w-full items-center justify-center gap-3 rounded-full bg-[#7796A3] px-7 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#38271F] md:h-auto md:w-auto md:py-4"
            >
              Submit Your Idea <ArrowRight size={18} />
            </a>

            <a
              href="#about"
              className="inline-flex h-[50px] w-full items-center justify-center gap-3 rounded-full border border-white/35 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#38271F] max-md:bg-[rgba(20,24,28,0.55)] max-md:backdrop-blur-md md:h-auto md:w-auto md:py-4"
            >
              Discover More <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}