import { motion } from "framer-motion";
import { ShieldCheck, Zap, Lock, GitBranch, Award } from "lucide-react";
import about from "@/assets/about.jpg";

const values = [
  { icon: ShieldCheck, title: "Fiabilité", desc: "Engagements tenus, à chaque expédition." },
  { icon: Zap, title: "Rapidité", desc: "Délais maîtrisés, transit optimisé." },
  { icon: Lock, title: "Sécurité", desc: "Marchandises protégées, traçabilité totale." },
  { icon: GitBranch, title: "Flexibilité", desc: "Solutions sur-mesure pour chaque flux." },
  { icon: Award, title: "Expertise", desc: "Équipe spécialisée multi-modale." },
];

export function About() {
  return (
    <section id="apropos" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-card)]">
              <img src={about} alt="Centre de contrôle logistique ORGAMEK" className="w-full h-auto" loading="lazy" width={1280} height={960} />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:flex flex-col items-center justify-center rounded-2xl bg-primary text-primary-foreground p-6 shadow-[var(--shadow-elegant)] w-44">
              <div className="text-4xl font-bold">99.4%</div>
              <div className="text-xs uppercase tracking-wider mt-1 text-center opacity-90">Livraisons à temps</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">À propos</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              Une expertise transport & supply chain au service de votre croissance.
            </h2>
            <div className="mt-6 space-y-4 text-foreground/70 leading-relaxed">
              <p>
                <strong className="text-foreground">ORGAMEK SAS</strong> est un commissionnaire de transport
                spécialisé dans l'organisation de solutions logistiques performantes à travers toute l'Europe.
              </p>
              <p>
                Grâce à notre réseau de transporteurs et tractionnaires expérimentés, nous garantissons un
                acheminement fiable, rapide et sécurisé de vos marchandises.
              </p>
              <p>
                Notre équipe jeune, dynamique et professionnelle transforme vos besoins en solutions
                logistiques efficaces.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="group rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-[var(--shadow-card)] transition-all"
                >
                  <v.icon className="size-5 text-primary group-hover:scale-110 transition-transform" />
                  <div className="mt-3 font-semibold">{v.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{v.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
