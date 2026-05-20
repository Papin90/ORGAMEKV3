import { motion } from "framer-motion";
import { ClipboardList, Map, PackageCheck, Navigation, Flag } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Analyse du besoin", desc: "Cahier des charges, volumes, délais, contraintes." },
  { icon: Map, title: "Planification logistique", desc: "Sélection du mode, route et transporteur optimisés." },
  { icon: PackageCheck, title: "Chargement", desc: "Briefing chauffeur, contrôle conformité, scellés." },
  { icon: Navigation, title: "Transport & Suivi", desc: "Tracking 24/7, alertes en temps réel." },
  { icon: Flag, title: "Livraison sécurisée", desc: "Confirmation, POD digitale, reporting." },
];

export function Process() {
  return (
    <section className="relative py-24 lg:py-32 bg-surface overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Notre processus</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Cinq étapes. Zéro friction.
          </h2>
        </div>

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-10 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent hidden lg:block" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="relative mx-auto size-20 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] flex items-center justify-center">
                  <s.icon className="size-8 text-primary" />
                  <div className="absolute -top-3 -right-3 size-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-md">
                    {i + 1}
                  </div>
                </div>
                <div className="mt-5 font-semibold text-lg">{s.title}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
