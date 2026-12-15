import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { Sparkle } from "./Ornaments";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Works" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-coffee/10 bg-paper/85 py-3 backdrop-blur-md" : "bg-transparent py-5"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Azka Azizan, home">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-coffee/25 bg-cream font-serif text-[15px] italic text-coffee shadow-paper transition-transform duration-500 group-hover:rotate-[-8deg]">
            aa
          </span>
          <span className="font-serif text-lg tracking-tight text-espresso">
            Azka Azizan
            <span className="ml-2 hidden text-xs italic text-coffee/60 sm:inline">studio & sketchbook</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-underline pb-0.5 text-sm text-ink/80 transition-colors hover:text-espresso">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-coffee/25 bg-cream/70 px-4 py-2 text-sm text-espresso shadow-paper transition-all hover:-translate-y-0.5 hover:border-coffee/40 hover:bg-cream md:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
          Say hello
        </a>

        <button
          className="relative z-50 grid h-10 w-10 place-items-center rounded-full border border-coffee/20 bg-cream/80 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-4">
            <span className={cn("absolute left-0 top-0 h-px w-4 bg-espresso transition-all", open && "top-1.5 rotate-45")} />
            <span className={cn("absolute bottom-0 left-0 h-px w-4 bg-espresso transition-all", open && "bottom-[5px] -rotate-45")} />
          </span>
        </button>
      </nav>
    </header>

      {/* Mobile menu (outside header so backdrop-filter doesn't trap fixed positioning) */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-paper px-8 pt-28 transition-all duration-500 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-coffee/60">Table of contents</p>
        <ul className="space-y-5">
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline font-serif text-3xl text-espresso">
                {l.label}
                <span className="leader" />
                <span className="font-sans text-sm text-coffee/60">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto mb-10 flex items-center gap-2 text-sm text-coffee/70">
          <Sparkle className="h-3 w-3 text-caramel" />
          azizanazka2020@gmail.com
        </div>
      </div>
    </>
  );
}
