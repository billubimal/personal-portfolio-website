import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book an AI marketing consultation with Bimal Pokhrel."
};

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
    { icon: MapPin, label: "Location", value: siteConfig.location },
    { icon: Clock, label: "Business Hours", value: "Sunday to Friday, 9:00 AM - 6:00 PM" }
  ];

  return (
    <main>
      <section className="section">
        <SectionHeading
          eyebrow="Contact"
          title="Book an AI marketing consultation"
          description="Share your goals and current marketing challenges. Bimal will help identify where AI can create the fastest business impact."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div className="grid gap-4">
            {details.map((item) => (
              <Card key={item.label}>
                <CardContent className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan-brand/12 text-cyan-brand">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="mt-1 block text-sm text-zinc-400 hover:text-cyan-brand">
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-zinc-400">{item.value}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            <Card>
              <CardContent>
                <h2 className="font-semibold">Google Map</h2>
                <div className="mt-4 flex h-56 items-center justify-center rounded-lg border border-white/10 bg-white/7 text-sm text-zinc-500">
                  Map placeholder: Simalchaur, Pokhara, Nepal
                </div>
              </CardContent>
            </Card>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
