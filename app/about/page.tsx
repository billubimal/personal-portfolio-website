import type { Metadata } from "next";
import Image from "next/image";
import { Award, Eye, Flag, ShieldCheck } from "lucide-react";
import { FadeIn, PageTransition } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { skills, tools } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Bimal Pokhrel, AI Marketing Master & Consultant based in Pokhara, Nepal."
};

const timeline = [
  "Built AI-assisted marketing systems for growing local and online businesses.",
  "Designed automation workflows for lead capture, nurturing, and campaign execution.",
  "Advised founders and consultants on content strategy, SEO, and personal branding.",
  "Developed repeatable AI workflows for research, content, email, and sales funnels."
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="section grid gap-12 lg:grid-cols-[.95fr_1.05fr]">
        <FadeIn>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-brand">About Bimal</p>
          <h1 className="font-display text-5xl font-semibold">AI marketing with strategy, systems, and human judgment.</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">
            Bimal Pokhrel helps businesses use artificial intelligence to automate marketing, create sharper content,
            generate qualified leads, and build sustainable revenue systems.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="glass relative min-h-[440px] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
              alt="Professional consultant portrait placeholder"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </FadeIn>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Experience" title="A practical track record in modern marketing" />
        <div className="mt-12 grid gap-5">
          {timeline.map((item, index) => (
            <Card key={item}>
              <CardContent className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-brand text-black font-semibold">
                  {index + 1}
                </span>
                <p className="text-zinc-300">{item}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section grid gap-6 md:grid-cols-3">
        {[
          { title: "Mission", icon: Flag, text: "Make AI marketing practical, profitable, and accessible for ambitious businesses." },
          { title: "Vision", icon: Eye, text: "Help companies build smarter growth systems without losing their authentic voice." },
          { title: "Values", icon: ShieldCheck, text: "Clarity, trust, speed, experimentation, and measurable business impact." }
        ].map((item) => (
          <Card key={item.title}>
            <CardContent>
              <item.icon className="h-8 w-8 text-green-brand" />
              <h2 className="mt-5 text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="section">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardContent>
              <h2 className="text-2xl font-semibold">Skills</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-lg border border-white/10 bg-white/7 px-3 py-2 text-sm text-zinc-200">
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <h2 className="text-2xl font-semibold">AI & Marketing Stack</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span key={tool} className="rounded-lg border border-cyan-brand/20 bg-cyan-brand/10 px-3 py-2 text-sm text-cyan-brand">
                    {tool}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Achievements" title="Certificates and credibility signals" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {["AI Workflow Design", "SEO Strategy", "Marketing Automation", "Content Systems"].map((item) => (
            <Card key={item}>
              <CardContent>
                <Award className="h-8 w-8 text-cyan-brand" />
                <h3 className="mt-5 font-semibold">{item}</h3>
                <p className="mt-2 text-sm text-zinc-500">Certificate placeholder</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
