import Link from "next/link";
import { Facebook, Linkedin, Mail, MapPin, Phone, Sparkles, Twitter } from "lucide-react";
import { navLinks, services } from "@/data/site";
import { siteConfig } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-zinc-950/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-brand text-black">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold">{siteConfig.name}</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-zinc-400">
            AI marketing consulting for smarter automation, stronger demand, and sustainable business growth.
          </p>
          <div className="mt-5 flex gap-3">
            {[Linkedin, Twitter, Facebook].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/7 text-zinc-300 hover:text-cyan-brand"
                aria-label="Social media"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <div className="mt-4 grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-zinc-400 hover:text-cyan-brand">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Services</h3>
          <div className="mt-4 grid gap-3">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="text-sm text-zinc-400 hover:text-cyan-brand"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Contact</h3>
          <div className="mt-4 grid gap-4 text-sm text-zinc-400">
            <a href={`mailto:${siteConfig.email}`} className="flex gap-3 hover:text-cyan-brand">
              <Mail className="h-4 w-4 shrink-0" /> {siteConfig.email}
            </a>
            <a href={`tel:${siteConfig.phone}`} className="flex gap-3 hover:text-cyan-brand">
              <Phone className="h-4 w-4 shrink-0" /> {siteConfig.phone}
            </a>
            <p className="flex gap-3">
              <MapPin className="h-4 w-4 shrink-0" /> {siteConfig.location}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-zinc-500">
        Copyright {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
