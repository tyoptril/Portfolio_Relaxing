import hero from "../assets/hero.jpg";
import { Sparkle, Sprig, Stamp } from "./Ornaments";

const disciplines = ["UI/UX Design", "Visual Design", "3D Modeling", "Animation", "Digital Experiments", "Creative Ideas"];

export default function Hero() {
  return (
    <section id="top" className="paper-warm relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* faint sprig decorations */}
      <Sprig className="pointer-events-none absolute -left-6 top-40 hidden h-40 w-40 -rotate-12 text-caramel/15 lg:block" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-6">
          <div className="anim-rise mb-8 inline-flex items-center gap-3 rounded-full border border-coffee/15 bg-cream/70 py-1.5 pl-1.5 pr-4 text-xs text-coffee shadow-paper">
            <span className="rounded-full bg-espresso px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-cream">Open</span>
            a little space for creative ideas
          </div>

          <h1
            className="anim-rise text-balance font-serif text-[2.75rem] font-light leading-[1.02] tracking-[-0.02em] text-espresso sm:text-6xl lg:text-[4.6rem]"
            style={{ animationDelay: "80ms" }}
          >
            Welcome to my <em className="font-normal text-coffee">little</em> creative corner
            <span className="text-caramel">.</span>
          </h1>

          <p
            className="anim-rise mt-7 max-w-md text-pretty text-lg leading-relaxed text-ink/75"
            style={{ animationDelay: "160ms" }}
          >
            A collection of ideas, experiments, and things I've enjoyed creating.
          </p>

          <p
            className="anim-rise mt-4 max-w-md text-[15px] leading-relaxed text-ink/60"
            style={{ animationDelay: "200ms" }}
          >
            I'm Azka — a designer who enjoys exploring visual ideas, shaping digital experiences, experimenting with 3D, and bringing things to life through animation.
            Pull up a chair and stay a while.
          </p>

          <div className="anim-rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "260ms" }}>
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-espresso py-3.5 pl-6 pr-3 text-sm text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-coffee hover:shadow-lift"
            >
              Explore the portfolio
              <span className="grid h-7 w-7 place-items-center rounded-full bg-cream/15 transition-transform duration-300 group-hover:translate-x-0.5">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </a>
            <a href="#about" className="link-underline pb-0.5 text-sm text-coffee">
              or read a little about me
            </a>
          </div>

          <div className="anim-rise mt-14 flex items-center gap-6 text-xs text-coffee/70" style={{ animationDelay: "320ms" }}>
            <div>
              <p className="font-serif text-2xl text-espresso">Creative</p>
              <p className="mt-0.5 tracking-wide">by curiosity</p>
            </div>
            <span className="h-10 w-px bg-coffee/20" />
            <div>
              <p className="font-serif text-2xl text-espresso">Bekasi</p>
              <p className="mt-0.5 tracking-wide">Indonesia</p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto max-w-[520px] lg:ml-auto lg:mr-0">
            {/* back paper card */}
            <div className="absolute -right-3 top-8 bottom-6 left-10 rotate-3 rounded-[999px_999px_18px_18px] bg-linen shadow-paper" aria-hidden="true" />

            <figure className="anim-fade relative overflow-hidden arch border-[10px] border-cream bg-cream shadow-lift">
              <img
                src={hero}
                alt="A sunlit wooden desk with an open sketchbook of botanical drawings, a cup, dried flowers and paper swatches"
                className="aspect-[4/5] w-full object-cover object-[35%_center] transition-transform duration-[1.6s] hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-amber-100/10" />
            </figure>

            {/* handwritten note */}
            <div className="absolute -left-4 bottom-14 w-48 -rotate-[5deg] rounded-sm bg-cream p-4 shadow-soft sm:-left-12">
              <span className="tape tape-sage -top-3 left-12 rotate-[4deg]" />
              <p className="font-hand text-[22px] leading-tight text-coffee">
                today: exploring ideas & refining details ♡
              </p>
            </div>

            {/* stamp */}
            <Stamp
              text="· IDEAS · DESIGN · EXPERIMENTS · "
              className="absolute -right-2 -top-4 h-28 w-28 rounded-full bg-paper/90 shadow-paper sm:-right-8 sm:h-32 sm:w-32"
            >
              <Sparkle className="h-6 w-6 text-caramel" />
            </Stamp>

            {/* caption */}
            <p className="mt-5 text-right font-serif text-sm italic text-coffee/70">
              fig. 1 — the desk, most mornings
            </p>
          </div>
        </div>
      </div>

      {/* ribbon of disciplines */}
      <div className="border-y border-coffee/15 bg-cream/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-5 text-[13px] text-coffee sm:px-8 md:justify-between">
          {disciplines.map((d, i) => (
            <span key={d} className="flex items-center gap-6">
              <span className="font-serif italic">{d}</span>
              {i < disciplines.length - 1 && <Sparkle className="hidden h-2.5 w-2.5 text-caramel/60 md:inline-block" />}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
