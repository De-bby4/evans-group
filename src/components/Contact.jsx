import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  industry: "",
  stage: "",
  supportType: "",
  funding: "",
  deckLink: "",
  message: "",
};

const fieldStyle =
  "w-full border-b border-[#38271F]/20 bg-transparent py-3 text-sm text-[#38271F] placeholder:text-[#8A7C71] outline-none transition-colors duration-200 focus:border-[#38271F]";

const labelStyle =
  "block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7796A3]";

const contactItems = [
  {
    index: "01",
    label: "Direct Email",
    value: "Evansoscar100@gmail.com",
    href: "mailto:Evansoscar100@gmail.com",
  },
  {
    index: "02",
    label: "Telephone",
    value: "+234 901 492 3301",
    href: "tel:+2349014923301",
  },
  {
    index: "03",
    label: "WhatsApp",
    value: "+234 901 492 3301",
    href: "https://wa.me/2349014923301",
  },
];

function generateRefNumber() {
  const year = new Date().getFullYear();
  const code = Math.floor(1000 + Math.random() * 9000);
  return `EG-${year}-${code}`;
}

function ReceivedSeal() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mb-6 h-32 w-32 -rotate-12 select-none"
      style={{
        animation: "egStampIn 420ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
      }}
    >
      <svg viewBox="0 0 140 140" className="h-full w-full text-[#38271F]">
        <defs>
          <path
            id="eg-seal-ring"
            d="M 70,70 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
          />
        </defs>

        <circle
          cx="70"
          cy="70"
          r="64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />
        <circle
          cx="70"
          cy="70"
          r="59"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.35"
        />
        <circle
          cx="70"
          cy="70"
          r="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.35"
        />

        <text
          fill="currentColor"
          fillOpacity="0.85"
          fontSize="7.6"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-['Montserrat'] uppercase"
        >
          <textPath href="#eg-seal-ring" startOffset="0%">
            EVANS GROUP • INVEST • PARTNER • GROW •
          </textPath>
        </text>

        <line
          x1="44"
          y1="59"
          x2="96"
          y2="59"
          stroke="#7796A3"
          strokeWidth="0.9"
        />
        <text
          x="70"
          y="73"
          textAnchor="middle"
          fill="currentColor"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2"
          className="font-['Montserrat'] uppercase"
        >
          RECEIVED
        </text>
        <line
          x1="44"
          y1="80"
          x2="96"
          y2="80"
          stroke="#7796A3"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "funding") {
      // Keep digits only, then add thousands separators as the user types.
      const digitsOnly = value.replace(/\D/g, "");
      const formattedAmount = digitsOnly
        ? new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(
            Number(digitsOnly)
          )
        : "";

      setForm((prev) => ({ ...prev, funding: formattedAmount }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    const newRef = generateRefNumber();

    const emailPayload = {
      ...form,
      referenceNumber: newRef,
      _subject: `New Proposal [${newRef}] — ${form.businessName}`,
      _replyto: form.email,
    };

    try {
      const response = await fetch("https://formspree.io/f/xeaklrdj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(emailPayload),
      });

      let result = {};
      try {
        result = await response.json();
      } catch {
        // Keep the generic error message if the response isn't JSON.
      }

      if (!response.ok) {
        const message = result.errors
          ?.map((error) => error.message)
          .filter(Boolean)
          .join(", ");

        throw new Error(
          message || "Your proposal could not be submitted. Please try again."
        );
      }

      setRefNumber(newRef);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setRefNumber("");
    setSubmitted(false);
    setSubmitError("");
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0F1318]">
      <style>{`
        @keyframes egStampIn {
          0% {
            opacity: 0;
            transform: scale(1.45) rotate(-18deg);
          }
          70% {
            opacity: 1;
            transform: scale(0.96) rotate(-11deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(-12deg);
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1400px] px-6 pb-20 pt-16 md:px-12 lg:px-20 lg:pb-28">
        {/* Section Heading */}
        <Reveal className="mb-16 text-center lg:mb-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#A9C5D0]">
            Proposal Form
          </p>

          <h2 className="font-['Montserrat'] text-[clamp(1.3rem,6.4vw,2.25rem)] font-semibold leading-[1.15] text-white lg:text-5xl lg:leading-[1]">
            Submit Your Idea
            <span className="mt-1 block italic text-[#A9C5D0] lg:mt-2">
              Let's Build Something Great.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#C4C0BA] sm:text-base">
            Have a promising business idea? Share your proposal with Evans Group
            and explore opportunities for funding and strategic partnerships.
          </p>
        </Reveal>

        <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-20">
          {/* ================= LEFT: EDITORIAL DIRECTORY ================= */}
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A9C5D0]">
              Direct Enquiries
            </p>
            <h3 className="mt-3 font-['Montserrat'] text-2xl font-semibold leading-snug text-white">
              Prefer to speak with us directly?
            </h3>
            <p className="mt-3 max-w-md text-sm leading-7 text-[#C4C0BA]">
              For questions about our review process, investment criteria, or
              strategic partnerships, reach our team below.
            </p>

            {/* Hairline-Separated Contact Rows */}
            <div className="mt-10 border-t border-white/15">
              {contactItems.map((item) => {
                const Wrapper = item.href ? "a" : "div";
                return (
                  <Wrapper
                    key={item.label}
                    {...(item.href ? { href: item.href } : {})}
                    {...(item.href && item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-baseline justify-between gap-4 border-b border-white/15 py-5 transition-colors"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-['Montserrat'] text-xs font-medium text-[#A9C5D0]">
                        {item.index}
                      </span>
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
                          {item.label}
                        </span>
                        <span className="mt-1 block font-['Montserrat'] text-[15px] font-medium text-white transition-colors group-hover:text-[#A9C5D0]">
                          {item.value}
                        </span>
                      </div>
                    </div>

                    {item.href && (
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-white/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A9C5D0]"
                      />
                    )}
                  </Wrapper>
                );
              })}
            </div>

            <p className="mt-8 text-xs italic leading-6 text-white/50">
              All submitted proposals are treated as strictly confidential. Our
              team typically responds within 5–7 business days.
            </p>
          </Reveal>

          {/* ================= RIGHT: DOSSIER PROPOSAL PANEL ================= */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-[#38271F]/20 border-t-[3px] border-t-[#38271F] bg-[#F6F3ED]">
              {/* Document Header Strip */}
              <div className="flex items-center justify-between border-b border-[#38271F]/15 px-6 py-3.5 sm:px-10">
                <span className="font-['Montserrat'] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#38271F]/80">
                  Proposal Submission
                </span>
                <span className="font-['Montserrat'] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7796A3]">
                  Confidential
                </span>
              </div>

              <div className="p-6 sm:p-10 lg:p-11">
                {submitted ? (
                  <div className="flex flex-col items-center py-10 text-center">
                    <ReceivedSeal />

                    <span className="mb-3 font-['Montserrat'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7796A3]">
                      Ref: {refNumber}
                    </span>

                    <h3 className="font-['Montserrat'] text-2xl font-semibold text-[#38271F]">
                      Proposal Logged
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-7 text-[#74685F]">
                      Thank you, {form.name || "founder"}. Your proposal for{" "}
                      <span className="font-medium text-[#38271F]">
                        {form.businessName || "your venture"}
                      </span>{" "}
                      has been received. Our team will review it and follow up
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-8 inline-flex items-center gap-2 border-b border-[#38271F] pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#38271F] transition-colors hover:border-[#7796A3] hover:text-[#7796A3]"
                    >
                      Submit Another Proposal
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-7">
                    {/* Full Name and Email */}
                    <div className="grid gap-7 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelStyle}>
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          placeholder="Jane Doe"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className={fieldStyle}
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className={labelStyle}>
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          placeholder="jane@company.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                          className={fieldStyle}
                        />
                      </div>
                    </div>

                    {/* Phone and Business Name */}
                    <div className="grid gap-7 sm:grid-cols-2">
                      <div>
                        <label htmlFor="phone" className={labelStyle}>
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          placeholder="+234 800 000 0000"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          className={fieldStyle}
                        />
                      </div>

                      <div>
                        <label htmlFor="businessName" className={labelStyle}>
                          Business or Idea Name *
                        </label>
                        <input
                          id="businessName"
                          type="text"
                          name="businessName"
                          placeholder="Venture name"
                          value={form.businessName}
                          onChange={handleChange}
                          required
                          className={fieldStyle}
                        />
                      </div>
                    </div>

                    {/* Industry and Stage */}
                    <div className="grid gap-7 sm:grid-cols-2">
                      <div>
                        <label htmlFor="industry" className={labelStyle}>
                          Industry *
                        </label>
                        <div className="relative">
                          <select
                            id="industry"
                            name="industry"
                            value={form.industry}
                            onChange={handleChange}
                            required
                            className={`${fieldStyle} cursor-pointer appearance-none pr-8 ${
                              !form.industry ? "text-[#8A7C71]" : ""
                            }`}
                          >
                            <option value="" disabled className="bg-[#F6F3ED]">
                              Select industry
                            </option>
                            <option
                              value="Agriculture"
                              className="bg-[#F6F3ED]"
                            >
                              Agriculture
                            </option>
                            <option value="Technology" className="bg-[#F6F3ED]">
                              Technology
                            </option>
                            <option
                              value="Manufacturing"
                              className="bg-[#F6F3ED]"
                            >
                              Manufacturing
                            </option>
                            <option value="Health" className="bg-[#F6F3ED]">
                              Health
                            </option>
                            <option value="Education" className="bg-[#F6F3ED]">
                              Education
                            </option>
                            <option
                              value="Retail and Consumer"
                              className="bg-[#F6F3ED]"
                            >
                              Retail and Consumer
                            </option>
                            <option value="Other" className="bg-[#F6F3ED]">
                              Other
                            </option>
                          </select>
                          <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#8A7C71]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="stage" className={labelStyle}>
                          Current Stage *
                        </label>
                        <div className="relative">
                          <select
                            id="stage"
                            name="stage"
                            value={form.stage}
                            onChange={handleChange}
                            required
                            className={`${fieldStyle} cursor-pointer appearance-none pr-8 ${
                              !form.stage ? "text-[#8A7C71]" : ""
                            }`}
                          >
                            <option value="" disabled className="bg-[#F6F3ED]">
                              Select stage
                            </option>
                            <option value="Concept" className="bg-[#F6F3ED]">
                              Concept
                            </option>
                            <option value="Prototype" className="bg-[#F6F3ED]">
                              Prototype
                            </option>
                            <option
                              value="Early customers"
                              className="bg-[#F6F3ED]"
                            >
                              Early Customers
                            </option>
                            <option
                              value="Operating business"
                              className="bg-[#F6F3ED]"
                            >
                              Operating Business
                            </option>
                          </select>
                          <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#8A7C71]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Support Needed and Estimated Funding */}
                    <div className="grid gap-7 sm:grid-cols-2">
                      <div>
                        <label htmlFor="supportType" className={labelStyle}>
                          Support Needed *
                        </label>
                        <div className="relative">
                          <select
                            id="supportType"
                            name="supportType"
                            value={form.supportType}
                            onChange={handleChange}
                            required
                            className={`${fieldStyle} cursor-pointer appearance-none pr-8 ${
                              !form.supportType ? "text-[#8A7C71]" : ""
                            }`}
                          >
                            <option value="" disabled className="bg-[#F6F3ED]">
                              Select support type
                            </option>
                            <option
                              value="Financial Investment"
                              className="bg-[#F6F3ED]"
                            >
                              Financial Investment
                            </option>
                            <option
                              value="Strategic Partnership"
                              className="bg-[#F6F3ED]"
                            >
                              Strategic Partnership
                            </option>
                            <option value="Both" className="bg-[#F6F3ED]">
                              Investment & Partnership
                            </option>
                          </select>
                          <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#8A7C71]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="funding" className={labelStyle}>
                          Estimated Funding *
                        </label>
                        <div className="relative">
                          <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-sm text-[#8A7C71]">
                            ₦
                          </span>
                          <input
                            id="funding"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9,]*"
                            name="funding"
                            placeholder="Enter amount"
                            value={form.funding}
                            onChange={handleChange}
                            required
                            className={`${fieldStyle} pl-6`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Pitch Deck / Website Link */}
                    <div>
                      <label htmlFor="deckLink" className={labelStyle}>
                        Pitch Deck or Website (Optional)
                      </label>
                      <input
                        id="deckLink"
                        type="url"
                        name="deckLink"
                        placeholder="https://"
                        value={form.deckLink}
                        onChange={handleChange}
                        className={fieldStyle}
                      />
                    </div>

                    {/* Business Description */}
                    <div>
                      <label htmlFor="message" className={labelStyle}>
                        Proposal Summary *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Describe your idea, the problem it solves, and your traction so far..."
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className={`${fieldStyle} resize-none`}
                      />
                    </div>

                    {/* Submission Error */}
                    {submitError && (
                      <p
                        role="alert"
                        className="text-sm leading-6 text-red-700"
                      >
                        {submitError}
                      </p>
                    )}

                    {/* Submit Button */}
                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#38271F] px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#7796A3] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {isSubmitting ? "Submitting..." : "Submit Proposal"}
                        {!isSubmitting && <ArrowUpRight size={17} />}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}