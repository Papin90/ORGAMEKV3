import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Quels types de marchandises transportez-vous ?",
    a: "Nous prenons en charge la majorité des marchandises industrielles et commerciales : palettes, lots partiels et complets, marchandises générales, équipements et conteneurs. Pour les marchandises spécifiques (ADR, frigorifique, hors gabarit), contactez-nous pour étudier la solution adaptée.",
  },
  {
    q: "Faites-vous du transport international ?",
    a: "Oui. Notre réseau couvre la France, le Benelux, l'Allemagne, l'Italie du Nord, l'Espagne, le Portugal, l'Angleterre, l'Autriche et l'Europe de l'Est, en routier comme en maritime.",
  },
  {
    q: "Proposez-vous le suivi des expéditions ?",
    a: "Chaque expédition bénéficie d'un suivi temps réel et d'un point de contact dédié. Vous recevez les confirmations clés et la POD digitale à la livraison.",
  },
  {
    q: "Gérez-vous les formalités douanières ?",
    a: "Oui. Nous prenons en charge les déclarations export/import, les documents de transit, et l'ensemble des formalités administratives liées à vos expéditions internationales.",
  },
  {
    q: "Quels types de conteneurs proposez-vous ?",
    a: "Nous opérons sur tous les conteneurs maritimes standards : 20', 40', 40' High Cube, Reefer, ainsi que des solutions LCL pour les volumes inférieurs.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-24 lg:py-32 bg-surface">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-14">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">FAQ</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">Questions fréquentes</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-muted/40 transition-colors"
                >
                  <span className="font-semibold text-base md:text-lg">{f.q}</span>
                  <span className={`size-9 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform ${isOpen ? "rotate-45" : ""}`}>
                    <Plus className="size-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-foreground/70 leading-relaxed">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
