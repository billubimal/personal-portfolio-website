export const siteConfig = {
  name: "AI Marketor Bimal",
  owner: "Bimal Pokhrel",
  title: "AI Marketor Bimal | AI Marketing Master & Consultant",
  description:
    "Premium AI marketing consulting for automation, lead generation, SEO, content strategy, and revenue growth.",
  url: "https://aimarketorbimal.com",
  email: "gowithbimal@gmail.com",
  phone: "9806660656",
  location: "Simalchaur, Pokhara, Nepal",
  socials: {
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
    facebook: "https://www.facebook.com/"
  }
};

export function absoluteUrl(path = "") {
  return `${siteConfig.url}${path}`;
}
