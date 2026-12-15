import { Sparkle } from "./Ornaments";

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream/70">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-3xl font-light text-cream sm:text-4xl">
              Thanks for <em>stopping by</em>.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/55">
              This little corner is always open. Come back whenever you need a quiet moment and something nice to look at.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            <a href="#about" className="link-underline w-fit hover:text-cream">About</a>
            <a href="#work" className="link-underline w-fit hover:text-cream">Works</a>
            <a href="#contact" className="link-underline w-fit hover:text-cream">Contact</a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Sparkle className="h-2.5 w-2.5 text-mustard/70" />
            © {new Date().getFullYear()} Azka Azizan — made with curiosity, in Bekasi.
          </p>
          <a href="#top" className="group flex items-center gap-2 hover:text-cream">
            Back to the top
            <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
