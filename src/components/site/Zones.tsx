import { motion } from "framer-motion";
import { EuropeMap } from "./EuropeMap";

const countries = [
  "France", "Belgique", "Pays-Bas", "Luxembourg", "Allemagne",
  "Nord de l'Italie", "Espagne", "Portugal", "Angleterre", "Autriche", "Europe de l'Est",
];

export function Zones() {
  return (
    <section id="zones" className="relative py-24 lg:py-32 bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Zones desservies</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              Un réseau européen <span className="text-gradient">connecté</span>, en flux continu.
            </h2>
            <p className="mt-5 text-white/70 leading-relaxed max-w-lg">
              Nos partenaires opèrent en flux tendus depuis les principaux hubs européens. Nous orchestrons
              vos expéditions sur tous les corridors stratégiques du continent.
            </p>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {countries.map((c, i) => (
                <motion.div
                  key={c}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm backdrop-blur"
                >
                  <span className="size-1.5 rounded-full bg-primary" /> {c}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <EuropeMap />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
