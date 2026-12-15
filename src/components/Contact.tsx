import { useState, type FormEvent } from "react";
import { Flourish, SectionLabel, Sparkle } from "./Ornaments";

const EMAIL = "azizanazka2020@gmail.com";

const socials = [
  { label: "GitHub", handle: "github.com/tyoptril", href: "https://github.com/tyoptril" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from your corner")}&body=${body}`;
    setSent(true);
  };

  const field =
    "w-full border-0 border-b border-coffee/25 bg-transparent px-0 py-2.5 text-[15px] text-espresso placeholder:text-coffee/40 focus:border-caramel focus:outline-none focus:ring-0 transition-colors";

  return (
    <section id="contact" className="paper-linen relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-coffee/15" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <SectionLabel no="03" className="reveal justify-center">
            Contact
          </SectionLabel>
          <h2 className="reveal mt-6 font-serif text-5xl font-light tracking-tight text-espresso sm:text-6xl lg:text-7xl">
            Have something <em className="text-coffee">in mind?</em>
          </h2>
          <p className="reveal mx-auto mt-6 max-w-md text-pretty text-[16px] leading-relaxed text-ink/65">
            A project, a collaboration, a question, or just a hello — my inbox is a friendly place. I usually reply
            within a couple of days.
          </p>
          <Flourish className="reveal mt-8" />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Letter */}
          <div className="reveal lg:col-span-7">
            <div className="relative rounded-md bg-cream p-7 shadow-lift sm:p-10">
              {/* postage stamp */}
              <div className="absolute right-6 top-6 hidden rotate-[4deg] sm:block" aria-hidden="true">
                <div className="grid h-20 w-16 place-items-center border-[3px] border-dotted border-coffee/30 bg-paper p-1">
                  <div className="grid h-full w-full place-items-center bg-terracotta/85 text-cream">
                    <Sparkle className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {sent ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <Sparkle className="h-6 w-6 text-caramel" />
                  <p className="mt-5 font-serif text-3xl font-light text-espresso">Thank you, {form.name.split(" ")[0] || "friend"}.</p>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
                    Your mail app should have opened with your note. I'll put the kettle on and write back soon.
                  </p>
                  <button onClick={() => setSent(false)} className="link-underline mt-6 text-sm text-coffee">
                    write another note
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-7">
                  <p className="font-hand text-3xl text-coffee">Dear Azka,</p>
                  <div className="grid gap-7 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-coffee/60">Your name</span>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={field}
                        placeholder="Jane Appleseed"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-coffee/60">Your email</span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={field}
                        placeholder="jane@email.com"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-coffee/60">Your note</span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="lined mt-1 w-full resize-none border-0 bg-transparent px-0 pt-1 font-hand text-[23px] leading-[32px] text-espresso placeholder:text-coffee/35 focus:outline-none"
                      style={{ backgroundColor: "transparent", backgroundPosition: "0 31px" }}
                      placeholder="I have a little idea I'd love to talk about…"
                    />
                  </label>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="font-serif text-sm italic text-coffee/60">Warmly, {form.name || "—"}</p>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-3 rounded-full bg-espresso py-3 pl-6 pr-3 text-sm text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-coffee hover:shadow-lift"
                    >
                      Send the note
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-cream/15 transition-transform group-hover:translate-x-0.5">
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M2 8l11-5-4 11-2-4.5L2 8z" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="reveal flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-md border border-coffee/15 bg-paper/70 p-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-coffee/60">Write directly</p>
              <a href={`mailto:${EMAIL}`} className="link-underline mt-2 inline-block break-all font-serif text-2xl text-espresso sm:text-[28px]">
                {EMAIL}
              </a>
              <button
                onClick={copy}
                className="mt-4 flex items-center gap-2 rounded-full border border-coffee/20 px-3.5 py-1.5 text-xs text-coffee transition-colors hover:bg-cream"
              >
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.3">
                  {copied ? <path d="M3 8.5l3 3 7-7" /> : <path d="M5 5V3h8v8h-2M3 5h8v8H3z" />}
                </svg>
                {copied ? "Copied — thank you!" : "Copy address"}
              </button>
            </div>

            <div className="rounded-md border border-coffee/15 bg-paper/70 p-7">
              <p className="text-[10px] uppercase tracking-[0.25em] text-coffee/60">Elsewhere</p>
              <ul className="mt-4 space-y-3.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="group flex items-baseline text-[15px]">
                      <span className="text-espresso transition-colors group-hover:text-caramel">{s.label}</span>
                      <span className="leader" />
                      <span className="font-serif text-sm italic text-coffee/70">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 rounded-md bg-espresso p-6 text-cream">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#a6ad86]" />
              </span>
              <p className="text-sm leading-relaxed text-cream/80">
                Based in <span className="font-serif italic text-cream">Bekasi, Indonesia</span>. Always learning and exploring new ideas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
