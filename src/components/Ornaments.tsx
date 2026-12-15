import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("inline-block", className)} aria-hidden="true" fill="currentColor">
      <path d="M12 1.5c.5 4.6 2.3 7.9 6.2 9.4l3.3 1.1-3.3 1.1c-3.9 1.5-5.7 4.8-6.2 9.4-.5-4.6-2.3-7.9-6.2-9.4L2.5 12l3.3-1.1C9.7 9.4 11.5 6.1 12 1.5z" />
    </svg>
  );
}

export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M32 60C32 40 33 24 40 6" />
      <path d="M33 46c-6-1-11-5-13-11 6 0 11 4 13 11z" />
      <path d="M33.5 36c6-1 10-5 12-11-6 1-10 4-12 11z" />
      <path d="M35 26c-5-1-9-5-10-10 5 1 9 4 10 10z" />
      <path d="M37.5 16c4-1 7-4 8-8-4 1-7 4-8 8z" />
    </svg>
  );
}

/** A small ornamental divider, like those on old menus and title pages. */
export function Flourish({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 text-caramel/70", className)} aria-hidden="true">
      <span className="h-px w-12 bg-current" />
      <Sparkle className="h-3 w-3" />
      <span className="h-px w-12 bg-current" />
    </div>
  );
}

export function SectionLabel({ no, children, className }: { no: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-coffee/70", className)}>
      <span className="font-serif text-sm normal-case italic tracking-normal text-caramel">No. {no}</span>
      <span className="h-px w-8 bg-coffee/30" />
      <span>{children}</span>
    </div>
  );
}

/** Circular stamp with text on a path. */
export function Stamp({ text, className, children }: { text: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("relative grid place-items-center", className)}>
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="stamp-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-coffee" style={{ fontSize: 10.5, letterSpacing: 3.2, fontFamily: "DM Sans", fontWeight: 500 }}>
          <textPath href="#stamp-circle">{text}</textPath>
        </text>
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}
