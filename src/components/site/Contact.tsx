import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-radial)" }} />
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Contact</div>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
              Parlons de votre prochain <span className="text-gradient">flux</span>.
            </h2>
            <p className="mt-5 text-white/70 max-w-md">
              Décrivez votre besoin — nos équipes reviennent vers vous avec une solution chiffrée
              sous 24h ouvrées.
            </p>

            <div className="mt-10 space-y-4">
              {[
                { icon: Phone, label: "+33 (0)1 00 00 00 00", sub: "Lun–Ven · 8h–19h", href: "tel:+33000000000" },
                { icon: Mail, label: "contact@orgamek.fr", sub: "Réponse sous 24h", href: "mailto:contact@orgamek.fr" },
                { icon: MessageCircle, label: "WhatsApp Business", sub: "Suivi expéditions", href: "https://wa.me/33000000000" },
                { icon: MapPin, label: "Siège social — France", sub: "Adresse à confirmer", href: "#" },
                { icon: Clock, label: "Suivi 24/7", sub: "Astreinte logistique", href: "#" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4 hover:border-primary/40 hover:bg-white/10 transition-all"
                >
                  <div className="size-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                    <c.icon className="size-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{c.label}</div>
                    <div className="text-xs text-white/50">{c.sub}</div>
                  </div>
                  <ArrowRight className="size-4 text-white/40 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
            }}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 lg:p-10"
          >
            <h3 className="text-2xl font-bold">Demander un devis</h3>
            <p className="text-sm text-white/60 mt-1">Tous les champs sont requis.</p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <Field label="Nom" name="name" />
              <Field label="Société" name="company" />
              <Field label="Email" name="email" type="email" />
              <Field label="Téléphone" name="phone" type="tel" />
              <Field label="Origine" name="from" placeholder="Ex. Paris, FR" />
              <Field label="Destination" name="to" placeholder="Ex. Milan, IT" />
            </div>

            <div className="mt-4">
              <label className="text-xs uppercase tracking-wider text-white/60">Détails de l'expédition</label>
              <textarea
                rows={4}
                required
                placeholder="Type de marchandise, volume, délai souhaité..."
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={sent}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground hover:bg-primary-glow shadow-[var(--shadow-elegant)] transition-all disabled:opacity-80"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="size-4" /> Demande envoyée
                </>
              ) : (
                <>
                  Envoyer la demande <ArrowRight className="size-4" />
                </>
              )}
            </button>
            <p className="mt-3 text-[11px] text-white/40 text-center">
              Vos données sont traitées confidentiellement et utilisées uniquement pour répondre à votre demande.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-white/60">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition"
      />
    </div>
  );
}
