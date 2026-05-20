import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const items = [
  {
    quote: "Une réactivité exceptionnelle sur nos flux Europe. ORGAMEK est devenu un maillon clé de notre supply chain.",
    name: "Camille D.",
    role: "Supply Chain Manager · Industrie",
  },
  {
    quote: "Du devis à la livraison, tout est fluide. La traçabilité temps réel change la donne pour nos clients finaux.",
    name: "Karim B.",
    role: "Directeur Logistique · Retail",
  },
  {
    quote: "Une équipe à l'écoute, des solutions sur-mesure et une vraie expertise multimodale. À recommander.",
    name: "Sophie M.",
    role: "Responsable Achats · BTP",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Témoignages</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Ils nous font confiance.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-3xl border border-border bg-card p-8 hover:shadow-[var(--shadow-elegant)] hover:border-primary/40 transition-all"
            >
              <Quote className="absolute top-6 right-6 size-10 text-primary/15" />
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 text-foreground/85 leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
