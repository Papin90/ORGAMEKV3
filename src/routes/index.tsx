import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Zones } from "@/components/site/Zones";
import { Fleet } from "@/components/site/Fleet";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORGAMEK SAS — Commissionnaire de transport · Logistique Europe" },
      {
        name: "description",
        content:
          "ORGAMEK SAS organise vos transports routiers et maritimes à travers toute l'Europe. Réseau de transporteurs, suivi 24/7, conseil supply chain.",
      },
      { property: "og:title", content: "ORGAMEK SAS — Logistique & transport en Europe" },
      { property: "og:description", content: "Commissionnaire de transport. Solutions routières, maritimes et conseil supply chain en Europe." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Zones />
      <Fleet />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
