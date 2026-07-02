import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { BlogPost } from "@/types";
import { readingTime } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <Card className={featured ? "grid overflow-hidden lg:grid-cols-[1.1fr_.9fr]" : "h-full overflow-hidden"}>
      <div className={featured ? "relative min-h-80" : "relative h-52"}>
        <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-85" />
      </div>
      <CardContent>
        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-cyan-brand">
          <span>{post.category}</span>
          <span className="flex items-center gap-1 text-zinc-500">
            <CalendarDays className="h-3.5 w-3.5" />
            {new Date(post.date).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}
          </span>
        </div>
        <h3 className={featured ? "font-display text-3xl font-semibold" : "text-xl font-semibold"}>
          <Link href={`/blog/${post.slug}`} className="hover:text-cyan-brand">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-zinc-400">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between text-sm text-zinc-500">
          <span>{readingTime(post.content)}</span>
          <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 font-semibold text-cyan-brand">
            Read More <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
