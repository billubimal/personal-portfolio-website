import type { Metadata } from "next";
import { Search } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { SectionHeading } from "@/components/section-heading";
import { Input } from "@/components/ui/input";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "AI marketing, SEO, automation, content strategy, and growth insights from Bimal Pokhrel."
};

export default function BlogPage() {
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  return (
    <main className="section">
      <SectionHeading
        eyebrow="Blog"
        title="AI marketing insights for smarter growth"
        description="Practical articles on automation, SEO, content strategy, lead generation, and AI workflows."
      />
      <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input className="pl-9" placeholder="Search articles" aria-label="Search articles" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <span key={category} className="rounded-lg border border-white/10 bg-white/7 px-3 py-2 text-sm text-zinc-300">
              {category}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-12">
        <BlogCard post={blogPosts[0]} featured />
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {blogPosts.slice(1).map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
      <div className="mt-12 flex justify-center gap-2">
        {[1, 2, 3].map((page) => (
          <button
            key={page}
            className="focus-ring h-10 w-10 rounded-lg border border-white/10 bg-white/7 text-sm text-zinc-300"
          >
            {page}
          </button>
        ))}
      </div>
      <div className="glass mt-16 rounded-lg p-8 text-center">
        <h2 className="font-display text-3xl font-semibold">Get the AI marketing newsletter</h2>
        <p className="mt-3 text-zinc-400">Monthly strategies, prompts, and automation ideas for business growth.</p>
        <NewsletterForm />
      </div>
    </main>
  );
}
