"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { services } from "@/data/site";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [success, setSuccess] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: "" }
  });

  async function onSubmit(values: ContactInput) {
    setSuccess(false);
    const response = await fetch("https://formsubmit.co/ajax/gowithbimal@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        _subject: "New consultation request from AI Marketor Bimal website",
        _template: "table",
        name: values.fullName,
        email: values.email,
        phone: values.phone,
        company: values.company || "Not provided",
        service: values.service,
        message: values.message
      })
    });
    if (response.ok) {
      setSuccess(true);
      reset();
    }
  }

  return (
    <form id="consultation-form" onSubmit={handleSubmit(onSubmit)} className="glass scroll-mt-28 rounded-lg p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" error={errors.fullName?.message}>
          <Input placeholder="Bimal Pokhrel" {...register("fullName")} />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <Input type="email" placeholder="you@company.com" {...register("email")} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <Input placeholder="9806660656" {...register("phone")} />
        </Field>
        <Field label="Company" error={errors.company?.message}>
          <Input placeholder="Company name" {...register("company")} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Service" error={errors.service?.message}>
            <Controller
              control={control}
              name="service"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  placeholder="Choose a service"
                  options={services.map((service) => service.title)}
                />
              )}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Message" error={errors.message?.message}>
            <Textarea placeholder="Tell me about your goals, current marketing, and where AI could help." {...register("message")} />
          </Field>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {success ? (
          <p className="flex items-center gap-2 text-sm text-green-brand">
            <CheckCircle2 className="h-4 w-4" />
            Message received. Bimal will reply soon.
          </p>
        ) : (
          <p className="text-sm text-zinc-500">Response time: usually within one business day.</p>
        )}
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Send Message
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-zinc-200">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-red-300">{error}</span> : null}
    </label>
  );
}
