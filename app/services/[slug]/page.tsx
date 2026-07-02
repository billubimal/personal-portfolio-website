import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { processSteps, services } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    openGraph: { title: service.title, description: service.description, images: [service.image] }
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <main>
      <section className="section grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-brand">Service</p>
          <h1 className="font-display text-5xl font-semibold">{service.title}</h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">{service.description}</p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contact#consultation-form">Book Consultation</Link>
          </Button>
        </div>
        <div className="glass relative min-h-[380px] overflow-hidden rounded-lg">
          <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-85" />
        </div>
      </section>

      <section className="section grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent>
            <h2 className="text-2xl font-semibold">Overview</h2>
            <p className="mt-4 leading-7 text-zinc-400">
              This service is designed to turn disconnected marketing activity into a focused system. Bimal combines AI
              tools, marketing fundamentals, and implementation support so your business can move faster with more clarity.
            </p>
            <h3 className="mt-8 text-xl font-semibold">Benefits</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex gap-2 text-sm text-zinc-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-brand" />
                  {benefit}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <h2 className="text-2xl font-semibold">Tools Used</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <span key={tool} className="rounded-lg bg-white/8 px-3 py-2 text-sm text-zinc-300">
                  {tool}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Detailed Process" title="A clear path from idea to execution" />
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {processSteps.map((step, index) => (
            <Card key={step.title}>
              <CardContent>
                <span className="text-sm font-semibold text-cyan-brand">Step {index + 1}</span>
                <h3 className="mt-3 font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mx-auto mt-10 grid max-w-4xl gap-4">
          {service.faqs.map((faq) => (
            <Card key={faq.question}>
              <CardContent>
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="glass rounded-lg p-8 text-center">
          <h2 className="font-display text-3xl font-semibold">Ready to start with {service.title}?</h2>
          <Button asChild size="lg" className="mt-6">
            <Link href="/contact#consultation-form">Book Consultation</Link>
          </Button>
        </div>
      </section>

      <section className="section pt-0">
        <SectionHeading title="Related Services" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <ServiceCard key={item.slug} service={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
