"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { newsletterSchema, type NewsletterInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  async function onSubmit(values: NewsletterInput) {
    setSuccess(false);
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });
    if (response.ok) {
      setSuccess(true);
      reset();
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
      <div className="flex-1">
        <Input type="email" placeholder="Email address" {...register("email")} aria-label="Email address" />
        {errors.email ? <p className="mt-2 text-sm text-red-300">{errors.email.message}</p> : null}
        {success ? <p className="mt-2 text-sm text-green-brand">You are subscribed.</p> : null}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        <Send className="h-4 w-4" />
        Subscribe
      </Button>
    </form>
  );
}
