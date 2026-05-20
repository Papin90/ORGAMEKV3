import { motion } from "framer-motion";
import { Truck, Ship, Plane, BarChart3, ArrowUpRight, Check } from "lucide-react";
import truck from "@/assets/truck-tautliner.jpg";
import maritime from "@/assets/maritime.jpg";
import containers from "@/assets/containers.jpg";
import aerien from "@/assets/aerien.jpg";

const services = [
  {
    id: "routier",
    eyebrow: "Service 01",
    icon: Truck,
    title: "Transport Routier",
    img: truck,
    desc: "Organisation de transport routier de marchandises en lots complets et partiels à travers toute l'Europe.",
    features: ["Tautliner", "Plateau", "Camion remorque", "Fourgon", "Transport express", "Lots partiels / complets"],
  },
  {
    id: "maritime",
    eyebrow: "Service 02",
    icon: Ship,
    title: "Transport Maritime",
    img: maritime,
    desc: "Organisation complète du transport maritime de marchandises pour entreprises et particuliers.",
    features: ["Livraison conteneurs", "Pré-acheminement", "Stockage", "Douane export", "Suivi conteneurs", "Import / Export"],
  },
  {
    id: "aerien",
    eyebrow: "Service 03",
    icon: Plane,
    title: "Transport Aérien",
    img: aerien,
    desc: "Solutions de fret aérien rapides et sécurisées pour vos expéditions urgentes et à forte valeur.",
    features: ["Fret express", "Charter", "Consolidé", "Door-to-door", "Marchandises sensibles", "Suivi temps réel"],
  },
  {
    id: "conseil",
    eyebrow: "Service 04",
    icon: BarChart3,
    title: "Conseil en Logistique",
    img: containers,
    desc: "Optimisation de votre chaîne logistique grâce à une expertise stratégique et opérationnelle.",
    features: ["Audit logistique", "Optimisation supply chain", "Gestion transport", "Accompagnement personnalisé"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 bg-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Nos services</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Des solutions logistiques <span className="text-gradient">intégrées</span> de bout en bout.
          </h2>
          <p className="mt-4 text-foreground/60">
            Trois pôles d'expertise. Une même exigence : transformer la complexité en performance opérationnelle.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative rounded-3xl bg-card overflow-hidden border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  width={800}
                  height={600}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs text-white/90">
                  <s.icon className="size-3.5" /> {s.eyebrow}
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <h3 className="text-2xl font-bold text-white">{s.title}</h3>
                  <div className="size-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center group-hover:rotate-45 transition-transform">
                    <ArrowUpRight className="size-5" />
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-foreground/70 leading-relaxed">{s.desc}</p>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 flex-1">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                      <Check className="size-4 text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
