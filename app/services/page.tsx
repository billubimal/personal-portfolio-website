import type { Metadata } from "next";
import { PageTransition } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "AI marketing strategy, SEO, content, automation, lead generation, funnels, and consulting services."
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <section className="section">
        <SectionHeading
          eyebrow="Services"
          title="Premium AI marketing services"
          description="Choose the system your business needs now, then scale into a complete AI-powered growth engine."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} detailed />
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
