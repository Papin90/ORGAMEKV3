import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, PlayCircle, ShieldCheck, Truck, Globe2 } from "lucide-react";
import hero from "@/assets/hero.jpg";
import truck1 from "@/assets/truck-1.jpg";
import truck2 from "@/assets/truck-2.jpg";
import truck3 from "@/assets/truck-3.jpg";
import truckTautliner from "@/assets/truck-tautliner.jpg";
import { EuropeMap } from "./EuropeMap";

const SLIDES = [
  { src: hero, alt: "Flotte de camions sur autoroute européenne" },
  { src: truck1, alt: "Camion semi-remorque au coucher du soleil" },
  { src: truck2, alt: "Convoi de camions de transport de marchandises" },
  { src: truck3, alt: "Camion de fret traversant les Alpes de nuit" },
  { src: truckTautliner, alt: "Camion tautliner de transport routier" },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="accueil" className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={index}
            src={SLIDES[index].src}
            alt={SLIDES[index].alt}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.55, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 6, ease: "linear" } }}
            className="absolute inset-0 h-full w-full object-cover"
            width={1920}
            height={1080}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />

        {/* Slider indicators */}
        <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Aller à l'image ${i + 1}`}
              className={`h-1 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-4 bg-white/30 hover:bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      <div className="relative container mx-auto px-6 pt-20 pb-32 lg:pt-28 lg:pb-40">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur"
            >
              <span className="size-1.5 rounded-full bg-primary animate-pulse-glow" />
              Commissionnaire de transport · Europe
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight"
            >
              Votre partenaire <br />
              <span className="text-gradient">logistique</span> en Europe.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-white/70 leading-relaxed"
            >
              ORGAMEK SAS maîtrise toute la chaîne logistique grâce à un réseau
              de transporteurs et contractants présents dans toute l'Europe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-primary-glow transition-all"
              >
                Obtenir un devis
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-all"
              >
                <PlayCircle className="size-4" />
                Nos services
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-14 grid grid-cols-3 gap-6 max-w-xl"
            >
              {[
                { icon: ShieldCheck, label: "ISO 9001", sub: "Conformité" },
                { icon: Truck, label: "+500", sub: "Transporteurs" },
                { icon: Globe2, label: "+15 pays", sub: "Couverture" },
              ].map((b) => (
                <div key={b.label} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <b.icon className="size-5 text-primary" />
                  <div className="mt-3 text-2xl font-bold">{b.label}</div>
                  <div className="text-xs text-white/60">{b.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">Réseau actif</div>
                  <div className="text-lg font-semibold">Europe — temps réel</div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-primary">
                  <span className="size-2 rounded-full bg-primary animate-pulse-glow" /> Live
                </div>
              </div>
              <EuropeMap />
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-white/5 py-2">
                  <div className="text-lg font-bold">128</div>
                  <div className="text-[10px] text-white/50 uppercase">En route</div>
                </div>
                <div className="rounded-lg bg-white/5 py-2">
                  <div className="text-lg font-bold">42</div>
                  <div className="text-[10px] text-white/50 uppercase">Au port</div>
                </div>
                <div className="rounded-lg bg-white/5 py-2">
                  <div className="text-lg font-bold">99.4%</div>
                  <div className="text-[10px] text-white/50 uppercase">À temps</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative border-y border-white/10 bg-black/40 py-5 overflow-hidden">
        <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap gap-12 text-white/40 text-sm uppercase tracking-[0.25em]">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12 shrink-0">
              {["France", "Belgique", "Pays-Bas", "Allemagne", "Italie", "Espagne", "Portugal", "Angleterre", "Autriche", "Luxembourg", "Europe de l'Est"].map((c) => (
                <span key={c} className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-primary" /> {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
