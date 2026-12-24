import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { commercialContent } from "@/lib/commercial-content";

export const metadata: Metadata = {
  title: `${commercialContent.name} · Soluciones digitales`,
  description: commercialContent.shortBio,
  openGraph: {
    title: `${commercialContent.name} · Soluciones digitales`,
    description: commercialContent.aiSubtitle,
    locale: "es_CL",
    type: "website",
    url: "https://portafolio-puce-six-63.vercel.app/comercial",
    images: [
      {
        url: "https://portafolio-puce-six-63.vercel.app/images/cotidie-shot-1.png",
        width: 720,
        height: 1612,
        alt: "Cotidie — pantalla de inicio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${commercialContent.name} · Soluciones digitales`,
    description: commercialContent.aiSubtitle,
    images: ["https://portafolio-puce-six-63.vercel.app/images/cotidie-shot-1.png"],
  },
};

export default function CommercialPage() {
  return (
    <>
      <Header />
      <main>
        <Hero content={commercialContent} />
        <About content={commercialContent} />
        <Projects />
      </main>
      <Contact content={commercialContent} />
    </>
  );
}
