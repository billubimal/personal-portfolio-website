import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  const Icon = service.icon;

  return (
    <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-cyan-brand/40">
      {detailed ? (
        <div className="relative h-48 overflow-hidden">
          <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover opacity-80 transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>
      ) : null}
      <CardContent>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-brand/12 text-cyan-brand">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-semibold text-white">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-zinc-400">{service.description}</p>
        {detailed ? (
          <ul className="mt-5 grid gap-2 text-sm text-zinc-300">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green-brand" />
                {benefit}
              </li>
            ))}
          </ul>
        ) : null}
        <Button asChild variant="secondary" className="mt-6">
          <Link href={`/services/${service.slug}`}>
            Read More
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
