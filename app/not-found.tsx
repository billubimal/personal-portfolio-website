import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="section flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-brand">404</p>
      <h1 className="mt-4 font-display text-5xl font-semibold">Page not found</h1>
      <p className="mt-4 max-w-xl text-zinc-400">
        This page is not available, but the growth system is still online.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back Home</Link>
      </Button>
    </main>
  );
}
