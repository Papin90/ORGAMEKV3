import { Linkedin, Facebook, Instagram, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-black text-white/80 pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-2">
            <img src={logo} alt="ORGAMEK SAS" className="h-14 w-auto object-contain brightness-110" width={500} height={500} />
            <p className="mt-5 text-sm text-white/60 max-w-sm leading-relaxed">
              Commissionnaire de transport — solutions logistiques routières, maritimes et conseil
              à travers toute l'Europe.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Linkedin, Facebook, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Réseau social"
                  className="size-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Navigation" links={[
            ["Accueil", "#accueil"], ["Services", "#services"], ["Zones", "#zones"], ["Flotte", "#flotte"], ["Contact", "#contact"],
          ]} />
          <FooterCol title="Services" links={[
            ["Transport routier", "#services"], ["Transport maritime", "#services"], ["Conseil logistique", "#services"], ["Demande de devis", "#contact"],
          ]} />

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Newsletter</div>
            <p className="mt-3 text-sm text-white/60">Insights logistiques mensuels.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex">
              <input
                type="email"
                required
                placeholder="Votre email"
                className="flex-1 rounded-l-full bg-white/5 border border-white/10 px-4 py-2.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-primary"
              />
              <button className="rounded-r-full bg-primary text-primary-foreground px-4 hover:bg-primary-glow transition-colors">
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <div>© {new Date().getFullYear()} ORGAMEK SAS. Tous droits réservés.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Mentions légales</a>
            <a href="#" className="hover:text-white">CGV</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white">{title}</div>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map(([l, h]) => (
          <li key={l}>
            <a href={h} className="text-white/60 hover:text-primary transition-colors">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
