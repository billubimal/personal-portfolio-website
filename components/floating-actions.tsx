"use client";

import Link from "next/link";
import { ArrowUp, CalendarCheck } from "lucide-react";
import { useEffect, useState } from "react";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <Link
        href="/contact#consultation-form"
        className="focus-ring inline-flex items-center gap-2 rounded-lg bg-cyan-brand px-4 py-3 text-sm font-semibold text-black shadow-glow transition hover:-translate-y-0.5 hover:bg-white"
      >
        <CalendarCheck className="h-4 w-4" />
        Book Consultation
      </Link>
      {visible ? (
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="focus-ring flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-zinc-950/80 text-white backdrop-blur-xl transition hover:border-cyan-brand/60"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      ) : null}
    </div>
  );
}
