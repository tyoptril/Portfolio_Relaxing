import { useCallback, useEffect, useMemo, useState } from "react";
import { categories, projects, type Project } from "../data";
import { cn } from "../utils/cn";
import { useReveal } from "../hooks/useReveal";
import { SectionLabel, Sparkle } from "./Ornaments";

function WorkCard({ p, editorial, onOpen }: { p: Project; editorial: boolean; onOpen: () => void }) {
  return (
    <article className={cn("reveal group flex flex-col", editorial ? p.layout : "")}>
      <button
        onClick={onOpen}
        className="relative flex flex-1 flex-col rounded-[4px] bg-cream p-2.5 text-left shadow-paper transition-all duration-500 hover:-translate-y-1 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel sm:p-3"
        aria-label={`View ${p.title}`}
      >
        <div className={cn("relative w-full overflow-hidden rounded-[2px] bg-linen", editorial ? p.aspect : "aspect-[4/5]", editorial && "md:flex-1")}>
          <img
            src={p.image}
            alt={`${p.title} — ${p.subtitle}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/10" />
          <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-coffee backdrop-blur-sm">
            {p.category}
          </span>
          <span className="absolute bottom-3 right-3 flex translate-y-2 items-center gap-2 rounded-full bg-espresso/85 px-3.5 py-1.5 text-xs text-cream opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View piece
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </div>

        {/* Exhibition placard */}
        <div className="flex items-end justify-between gap-4 px-1.5 pb-1 pt-4">
          <div>
            <p className="font-serif text-xs italic text-caramel">No. {p.no}</p>
            <h3 className="mt-0.5 font-serif text-xl leading-tight text-espresso sm:text-[22px]">{p.title}</h3>
            <p className="mt-1 text-[13px] text-ink/60">{p.subtitle}</p>
          </div>
          <p className="shrink-0 text-right text-[11px] uppercase tracking-[0.18em] text-coffee/60">{p.year}</p>
        </div>
      </button>
    </article>
  );
}

function ProjectModal({ project, onClose, onNav }: { project: Project; onClose: () => void; onNav: (dir: 1 | -1) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  return (
    <div className="anim-fade fixed inset-0 z-[60] flex items-end justify-center bg-espresso/55 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <div
        key={project.id}
        className="anim-rise relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-2xl bg-paper shadow-lift sm:rounded-2xl md:h-[min(640px,88vh)] md:grid-cols-[1.25fr_1fr] md:grid-rows-[minmax(0,1fr)] md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative min-h-0 bg-linen p-3 sm:p-4">
          <img src={project.image} alt={project.title} className="h-[44vh] w-full rounded-lg object-cover md:h-full" />
        </div>
        <div className="flex flex-col p-7 sm:p-9 md:overflow-y-auto">
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.3em] text-coffee/60">
              {project.category} · {project.year}
            </p>
            <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full border border-coffee/20 text-coffee transition-colors hover:bg-cream" aria-label="Close">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>
          <p className="mt-6 font-serif text-sm italic text-caramel">No. {project.no}</p>
          <h3 className="mt-1 font-serif text-3xl font-light leading-tight text-espresso sm:text-4xl">{project.title}</h3>
          <p className="mt-1 font-serif italic text-coffee">{project.subtitle}</p>
          <p className="mt-6 text-[15px] leading-[1.8] text-ink/75">{project.description}</p>

          <div className="mt-7 rounded-lg border border-coffee/15 bg-cream/80 p-5">
            <p className="text-[10px] uppercase tracking-[0.25em] text-coffee/60">Medium</p>
            <p className="mt-1 text-sm text-espresso">{project.medium}</p>
            <ul className="mt-4 space-y-2 border-t border-dashed border-coffee/20 pt-4">
              {project.notes.map((n) => (
                <li key={n} className="flex items-start gap-2.5 text-sm text-ink/70">
                  <Sparkle className="mt-1 h-2.5 w-2.5 shrink-0 text-caramel" />
                  {n}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex items-center justify-between pt-8">
            <button onClick={() => onNav(-1)} className="link-underline text-sm text-coffee">
              ← Previous
            </button>
            <button onClick={() => onNav(1)} className="link-underline text-sm text-coffee">
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Works() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter]);
  useReveal([filter]);

  const openIndex = visible.findIndex((p) => p.id === openId);
  const close = useCallback(() => setOpenId(null), []);
  const nav = useCallback(
    (dir: 1 | -1) => {
      if (openIndex < 0) return;
      const next = (openIndex + dir + visible.length) % visible.length;
      setOpenId(visible[next].id);
    },
    [openIndex, visible]
  );

  const editorial = filter === "All";

  return (
    <section id="work" className="paper-linen relative py-24 sm:py-32">
      {/* top deckle edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-coffee/15" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel no="02" className="reveal">
              Creative works
            </SectionLabel>
            <h2 className="reveal mt-6 text-balance font-serif text-4xl font-light leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
              A small exhibition of <em className="text-coffee">things made</em> with care.
            </h2>
          </div>
          <p className="reveal text-pretty text-[15px] leading-relaxed text-ink/65 md:col-span-5 md:pb-2">
            Six selected projects, from visual identity and interface design to web experiences and 3D environment work. Click any piece to explore its details.
          </p>
        </div>

        {/* Filters */}
        <div className="reveal mt-12 flex flex-wrap gap-2 border-b border-coffee/15 pb-6" role="tablist" aria-label="Filter works">
          {categories.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-[13px] transition-all duration-300",
                  filter === c
                    ? "border-espresso bg-espresso text-cream shadow-paper"
                    : "border-coffee/20 bg-cream/50 text-coffee hover:border-coffee/40 hover:bg-cream"
                )}
              >
                {c}
                <sup className={cn("ml-1 text-[9px]", filter === c ? "text-cream/60" : "text-coffee/50")}>{count}</sup>
              </button>
            );
          })}
        </div>

        {/* Gallery */}
        <div
          key={filter}
          className={cn(
            "mt-10 grid gap-6 sm:gap-7",
            editorial ? "md:grid-cols-12" : "sm:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {visible.map((p) => (
            <WorkCard key={p.id} p={p} editorial={editorial} onOpen={() => setOpenId(p.id)} />
          ))}
        </div>

        <p className="reveal mt-14 text-center font-serif text-sm italic text-coffee/70">
          More work, process photos and case studies available on request — just ask.
        </p>
      </div>

      {openIndex >= 0 && <ProjectModal project={visible[openIndex]} onClose={close} onNav={nav} />}
    </section>
  );
}
