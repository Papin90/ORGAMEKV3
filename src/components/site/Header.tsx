import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";

const nav = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Zones", href: "#zones" },
  { label: "Flotte", href: "#flotte" },
  { label: "À propos", href: "#apropos" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-ink text-white text-xs">
        <div className="container mx-auto flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6 text-white/70">
            <a href="tel:+33000000000" className="flex items-center gap-2 hover:text-primary-glow transition-colors">
              <Phone className="size-3.5" />
              <span>+33 (0)1 00 00 00 00</span>
            </a>
            <a href="mailto:contact@orgamek.fr" className="flex items-center gap-2 hover:text-primary-glow transition-colors">
              <Mail className="size-3.5" />
              <span>contact@orgamek.fr</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-white/60">
            <span className="size-1.5 rounded-full bg-primary animate-pulse-glow" />
            Suivi 24/7 · Réseau européen actif
          </div>
        </div>
      </div>

      <motion.header
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0)",
          borderColor: scrolled ? "var(--color-border)" : "transparent",
          boxShadow: scrolled ? "0 10px 30px -20px rgba(0,0,0,0.15)" : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.3 }}
        className="sticky top-0 z-50 border-b backdrop-blur-xl"
        style={{ WebkitBackdropFilter: "saturate(160%) blur(14px)" }}
      >
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src={logo}
              alt="ORGAMEK SAS"
              className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain select-none"
              width={500}
              height={500}
              draggable={false}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground rounded-md hover:bg-muted transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-primary-glow transition-all"
            >
              Demander un devis
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 -mr-2 text-foreground"
            aria-label="Menu"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t bg-background"
            >
              <div className="px-6 py-4 flex flex-col gap-1">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="px-3 py-3 rounded-md text-foreground hover:bg-muted"
                  >
                    {n.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Demander un devis <ArrowRight className="size-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
