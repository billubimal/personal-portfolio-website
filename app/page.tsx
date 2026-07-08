import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BlogCard } from "@/components/blog-card";
import { HeroVisual } from "@/components/hero-visual";
import { FadeIn, PageTransition } from "@/components/motion";
import { NewsletterForm } from "@/components/newsletter-form";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts, processSteps, services, stats, testimonials, whyChoose } from "@/data/site";

export default function HomePage() {
  return (
    <PageTransition>
      <section className="section grid min-h-[calc(100vh-5rem)] items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <FadeIn>
          <p className="mb-5 inline-flex rounded-lg border border-cyan-brand/20 bg-cyan-brand/10 px-3 py-1 text-sm font-medium text-cyan-brand">
            AI Marketing Master & Consultant
          </p>
          <h1 className="font-display text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
            Grow Your Business 10X with <span className="text-gradient">AI Marketor BIMAL</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            Helping businesses automate marketing, generate leads, and increase revenue using Artificial Intelligence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact#consultation-form">Book Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/services">
                View Services <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </FadeIn>
        <HeroVisual />
      </section>

      <section className="section pt-0">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="text-center">
                <div className="font-display text-4xl font-semibold text-white">
                  {stat.value}
                  {stat.suffix}
                </div>
                <p className="mt-2 text-sm text-zinc-400">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Services"
          title="AI-powered marketing systems for modern growth"
          description="Strategy, automation, content, SEO, and lead generation built into one practical growth engine."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.04}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <FadeIn>
            <SectionHeading
              className="mx-0 text-left"
              eyebrow="Why Choose Me"
              title="A consultant who connects AI capability with business outcomes"
              description="The work is built around clarity, implementation, and measurable improvements rather than vague AI hype."
            />
          </FadeIn>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyChoose.map((item) => (
              <Card key={item.title}>
                <CardContent className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-brand/12 text-green-brand">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold text-white">{item.title}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Process" title="From discovery to measurable growth" />
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {processSteps.map((step, index) => (
            <Card key={step.title} className="relative">
              <CardContent>
                <span className="text-sm font-semibold text-cyan-brand">Step {index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Testimonials" title="Trusted by growing businesses" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <CardContent>
                <p className="text-sm leading-7 text-zinc-300">&ldquo;{testimonial.review}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-brand to-violet-brand" />
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-zinc-500">{testimonial.business}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Latest Blogs" title="Practical AI marketing insights" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="glass rounded-lg px-6 py-14 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-green-brand" />
          <h2 className="mt-5 font-display text-3xl font-semibold">Ready to grow your business?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Get a focused consultation on where AI can improve your marketing, sales, and content systems first.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/contact#consultation-form">Book a Consultation</Link>
            </Button>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </PageTransition>
  );
}
