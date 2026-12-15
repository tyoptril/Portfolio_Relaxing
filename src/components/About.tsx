import portrait from "../assets/portrait.jpg";
import { Flourish, SectionLabel, Sparkle } from "./Ornaments";

const interests = [
  { name: "UI/UX and interface design", note: "digital" },
  { name: "Visual design & layouts", note: "always" },
  { name: "3D modeling", note: "exploring" },
  { name: "Animation", note: "in motion" },
  { name: "Creative experiments", note: "ongoing" },
  { name: "Building visual stories", note: "one idea at a time" },
];

const notes = [
  {
    title: "Things I enjoy creating",
    items: ["thoughtful interface layouts", "visual identities & compositions", "3D forms and scenes", "small creative experiments"],
    rotate: "-rotate-[1.5deg]",
    tape: "tape",
  },
  {
    title: "A good creative session",
    items: ["a clear starting idea", "room to experiment", "details worth refining", "something new to learn"],
    rotate: "rotate-[1deg]",
    tape: "tape tape-rose",
  },
  {
    title: "Currently exploring",
    items: ["UI/UX design", "animation workflows", "3D modeling", "new visual directions"],
    rotate: "-rotate-[0.5deg]",
    tape: "tape tape-sage",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <div className="reveal lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:sticky lg:top-28">
              <figure className="relative rotate-[-2deg] bg-cream p-3 pb-14 shadow-lift transition-transform duration-700 hover:rotate-0">
                <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
                <div className="overflow-hidden">
                  <img
                    src={portrait}
                    alt="Azka Azizan"
                    className="aspect-[4/5] w-full object-cover object-[45%_center]"
                    loading="lazy"
                  />
                </div>
                <figcaption className="absolute bottom-3 left-0 right-0 text-center font-hand text-2xl text-coffee">
                  Azka Azizan
                </figcaption>
              </figure>

              <div className="absolute -bottom-8 -right-2 rotate-[4deg] rounded-sm border border-coffee/15 bg-paper px-4 py-3 shadow-paper sm:-right-8">
                <p className="text-[10px] uppercase tracking-[0.25em] text-coffee/60">Based in</p>
                <p className="font-serif text-lg italic text-espresso">Bekasi, Indonesia</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7 lg:pt-4">
            <SectionLabel no="01" className="reveal">
              About me
            </SectionLabel>

            <h2 className="reveal mt-6 text-balance font-serif text-4xl font-light leading-[1.1] tracking-tight text-espresso sm:text-5xl">
              Hello, I'm Azka. I enjoy turning ideas into <em className="text-coffee">thoughtful visual experiences</em>.
            </h2>

            <div className="reveal mt-8 grid gap-6 text-[16px] leading-[1.8] text-ink/75 sm:grid-cols-2">
              <p>
                <span className="float-left mr-2 mt-1 font-serif text-6xl leading-[0.8] text-caramel">I</span>
                am a designer interested in how ideas take shape through visuals and digital experiences. I enjoy
                exploring different creative fields, from interface design and visual layouts to 3D modeling and animation.
              </p>
              <p>
                I like a calm, thoughtful approach to design, with room to experiment and refine the little details.
                For me, every project is an opportunity to learn something new and make an idea feel clear and engaging.
              </p>
            </div>

            {/* Menu of interests */}
            <div className="reveal mt-14 rounded-2xl border border-coffee/15 bg-cream/70 p-7 shadow-paper sm:p-9">
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.35em] text-coffee/60">The usual</p>
                <h3 className="mt-1 font-serif text-2xl italic text-espresso">Creative interests</h3>
                <Flourish className="mt-3" />
              </div>
              <ul className="mt-7 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
                {interests.map((it) => (
                  <li key={it.name} className="flex items-baseline text-[15px]">
                    <span className="text-espresso">{it.name}</span>
                    <span className="leader" />
                    <span className="font-serif text-sm italic text-caramel">{it.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Journal notes */}
        <div className="mt-24 sm:mt-28">
          <div className="reveal mb-10 flex items-center gap-3">
            <Sparkle className="h-3.5 w-3.5 text-caramel" />
            <p className="font-serif text-xl italic text-coffee">A few pages from my notebook</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {notes.map((n, i) => (
              <article
                key={n.title}
                className={`reveal lined relative rounded-sm px-7 pb-8 pt-9 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:rotate-0 hover:shadow-lift ${n.rotate}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className={`${n.tape} -top-3 left-8 rotate-[-4deg]`} />
                {/* margin line */}
                <span className="absolute bottom-0 left-5 top-0 w-px bg-terracotta/25" aria-hidden="true" />
                <h4 className="pl-3 font-serif text-lg text-espresso">{n.title}</h4>
                <ul className="mt-3 pl-3 font-hand text-[23px] leading-[32px] text-coffee">
                  {n.items.map((it) => (
                    <li key={it}>— {it}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
