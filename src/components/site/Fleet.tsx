import { motion } from "framer-motion";
import truck from "@/assets/truck-tautliner.jpg";
import containers from "@/assets/containers.jpg";
import maritime from "@/assets/maritime.jpg";

const fleet = [
  { title: "Tautliner", desc: "Bâché latéral, polyvalent.", img: truck, tag: "Routier" },
  { title: "Plateau", desc: "Charges hors gabarit.", img: truck, tag: "Routier" },
  { title: "Fourgon", desc: "Marchandises sensibles.", img: truck, tag: "Routier" },
  { title: "Camion remorque", desc: "Volumes complets.", img: truck, tag: "Routier" },
  { title: "Containers maritimes", desc: "20', 40', HC, Reefer.", img: containers, tag: "Maritime" },
  { title: "Lignes maritimes", desc: "Toutes destinations.", img: maritime, tag: "Maritime" },
];

export function Fleet() {
  return (
    <section id="flotte" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Flotte & équipements</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              La bonne unité, pour chaque flux.
            </h2>
          </div>
          <p className="max-w-md text-foreground/60">
            Notre réseau mobilise tous types d'équipements pour répondre précisément à la nature et au volume
            de vos marchandises.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {fleet.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-[var(--shadow-card)] transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={f.img}
                  alt={f.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  width={600}
                  height={450}
                />
              </div>
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-foreground">
                <span className="size-1.5 rounded-full bg-primary" /> {f.tag}
              </div>
              <div className="p-5">
                <div className="font-semibold text-lg">{f.title}</div>
                <div className="text-sm text-muted-foreground">{f.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
