import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  slug: string;
  description: string;
  image: string;
  benefits: string[];
  tools: string[];
  faqs: { question: string; answer: string }[];
  icon: LucideIcon;
};

export type BlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  author: string;
  tags: string[];
  content: string;
};
