import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Facebook, Linkedin, MessageCircle, Twitter } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts } from "@/data/site";
import { readingTime } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image] }
  };
}

export default async function BlogDetailPage({ params }: Params) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <main>
      <section className="section pb-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-brand">{post.category}</p>
          <h1 className="mt-5 font-display text-4xl font-semibold sm:text-6xl">{post.title}</h1>
          <p className="mt-5 text-zinc-400">
            {new Date(post.date).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })} · {post.author} · {readingTime(post.content)}
          </p>
        </div>
        <div className="glass relative mt-10 min-h-[420px] overflow-hidden rounded-lg">
          <Image src={post.image} alt="" fill sizes="100vw" className="object-cover opacity-85" priority />
        </div>
      </section>

      <section className="section grid gap-8 pt-0 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Card>
            <CardContent>
              <h2 className="font-semibold">Table of Contents</h2>
              <div className="mt-4 grid gap-3 text-sm text-zinc-400">
                <a href="#overview" className="hover:text-cyan-brand">Overview</a>
                <a href="#framework" className="hover:text-cyan-brand">Framework</a>
                <a href="#next-steps" className="hover:text-cyan-brand">Next Steps</a>
              </div>
              <div className="mt-6 flex gap-2">
                {[Twitter, Linkedin, Facebook].map((Icon, index) => (
                  <button key={index} className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg bg-white/8" aria-label="Share post">
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>
        <article className="prose prose-invert max-w-none prose-headings:font-display prose-p:text-zinc-300">
          <h2 id="overview">Overview</h2>
          <p>{post.content}</p>
          <h2 id="framework">Framework</h2>
          <p>
            Start by identifying the business bottleneck: low traffic, weak conversion, poor follow-up, unclear positioning,
            or inconsistent content. Then select the smallest AI-enabled workflow that can improve that bottleneck in days,
            not months.
          </p>
          <p>
            The best marketing systems combine useful content, clean data, fast response, and consistent measurement. AI
            works best when it supports a clear strategy rather than replacing one.
          </p>
          <h2 id="next-steps">Next Steps</h2>
          <p>
            Audit your current marketing process, choose one high-value workflow, and document the repeatable steps. Once
            the workflow is clear, automation and AI tools can help your team execute with more speed and consistency.
          </p>
          <div className="not-prose mt-10 rounded-lg border border-white/10 bg-white/7 p-6">
            <h3 className="text-xl font-semibold">Comments</h3>
            <p className="mt-2 text-sm text-zinc-400">Comments section placeholder for future CMS or community integration.</p>
            <MessageCircle className="mt-5 h-6 w-6 text-cyan-brand" />
          </div>
        </article>
      </section>

      <section className="section">
        <h2 className="font-display text-3xl font-semibold">Related Posts</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {related.map((item) => (
            <BlogCard key={item.slug} post={item} />
          ))}
        </div>
        <div className="mt-10">
          <Link href="/blog" className="font-semibold text-cyan-brand">Back to Blog</Link>
        </div>
      </section>
    </main>
  );
}
