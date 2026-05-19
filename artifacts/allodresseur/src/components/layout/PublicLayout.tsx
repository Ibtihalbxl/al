import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { useUser, useClerk } from "@clerk/react";
import { ShoppingBag, User, Menu, X, Phone, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function PublicLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { itemCount } = useCart();
  const { user, isSignedIn } = useUser();
  const { signOut } = useClerk();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Services" },
    { href: "/boutique", label: "Boutique" },
    { href: "/a-propos", label: "À propos" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background font-sans text-foreground">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-sm flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          <span>+212 600 000 000</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span>Témara · Rabat · Salé — L'expert de confiance pour votre chien</span>
          <a
            href="https://www.instagram.com/allodresseur.ma/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-serif font-bold text-2xl text-primary tracking-tight">
            <img src="/logo-dog.jpg" alt="AlloDresseur" className="w-10 h-10 rounded-full object-cover border-2 border-secondary/40" />
            Allo<span className="text-secondary">Dresseur</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-secondary ${
                  location === link.href ? "text-secondary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/panier" className="relative flex items-center justify-center p-2 text-foreground hover:text-secondary transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-secondary text-secondary-foreground">
                  {itemCount}
                </Badge>
              )}
            </Link>

            {isSignedIn ? (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/espace-client">
                  <Button variant="outline" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    {user?.firstName ?? "Mon Espace"}
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={() => signOut({ redirectUrl: "/" })}>
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Link href="/connexion" className="hidden md:block">
                <Button variant="outline" size="sm" className="gap-2">
                  <User className="w-4 h-4" />
                  Connexion
                </Button>
              </Link>
            )}

            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-medium p-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="h-px bg-border my-2" />
            {isSignedIn ? (
              <>
                <Link href="/espace-client" className="text-lg font-medium p-2" onClick={() => setIsMobileMenuOpen(false)}>
                  Mon Espace
                </Link>
                <button
                  className="text-left text-lg font-medium p-2 text-destructive"
                  onClick={() => { signOut({ redirectUrl: "/" }); setIsMobileMenuOpen(false); }}
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <Link href="/connexion" className="text-lg font-medium p-2" onClick={() => setIsMobileMenuOpen(false)}>
                Connexion / Inscription
              </Link>
            )}
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>
      <WhatsAppButton />

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 font-serif font-bold text-2xl mb-4">
              <img src="/logo-dog.jpg" alt="AlloDresseur" className="w-9 h-9 rounded-full object-cover border-2 border-secondary/50" />
              Allo<span className="text-secondary">Dresseur</span>
            </Link>
            <p className="text-primary-foreground/80 text-sm mt-4 leading-relaxed">
              L'expert canin au Maroc. Éducation, comportement, et boutique de produits premium pour votre compagnon.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/" className="hover:text-secondary">Accueil</Link></li>
              <li><Link href="/services" className="hover:text-secondary">Services</Link></li>
              <li><Link href="/boutique" className="hover:text-secondary">Boutique</Link></li>
              <li><Link href="/a-propos" className="hover:text-secondary">À propos</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Légal</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="#" className="hover:text-secondary">Mentions légales</Link></li>
              <li><Link href="#" className="hover:text-secondary">Politique de confidentialité</Link></li>
              <li><Link href="#" className="hover:text-secondary">CGV</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Témara · Rabat · Salé, Maroc</li>
              <li>
                <a href="mailto:contact@allodresseur.ma" className="hover:text-secondary transition-colors">
                  contact@allodresseur.ma
                </a>
              </li>
              <li>+212 600 000 000</li>
              <li className="pt-2 flex gap-3">
                <a
                  href="https://www.instagram.com/allodresseur.ma/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} AlloDresseur. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}
