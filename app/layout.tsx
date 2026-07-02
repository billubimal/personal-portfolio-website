import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { AnimatedBackground } from "@/components/animated-background";
import { FloatingActions } from "@/components/floating-actions";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { siteConfig } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.owner }],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description
  },
  alternates: {
    canonical: siteConfig.url
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    founder: siteConfig.owner,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: siteConfig.location,
    url: siteConfig.url,
    areaServed: "Nepal"
  };

  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${space.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnimatedBackground />
        <div className="noise" />
        <ScrollProgress />
        <Navbar />
        <div className="relative z-10 min-h-screen pt-20">{children}</div>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
