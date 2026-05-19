import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ShieldCheck, Star, ArrowRight, Dog, ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2938&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
              L'éducation bienveillante pour un compagnon épanoui
            </h1>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90">
              AlloDresseur est votre partenaire de confiance à Témara, Rabat et Salé pour l'éducation canine bienveillante et les produits premium pour chiens.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 w-full sm:w-auto">
                  Découvrir nos services
                </Button>
              </Link>
              <Link href="/boutique">
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary w-full sm:w-auto">
                  Visiter la boutique
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-background py-10 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-secondary mb-2">500+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Chiens dressés</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-secondary mb-2">8</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Ans d'expérience</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-secondary mb-2">98%</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Clients satisfaits</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-bold text-secondary mb-2">200+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Produits premium</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Shop Cards */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Notre Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tout ce dont votre chien a besoin, réuni au même endroit avec un accompagnement professionnel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="group overflow-hidden border-border transition-all hover:shadow-lg hover:border-secondary/50">
              <CardContent className="p-0">
                <div className="h-48 bg-primary/10 flex items-center justify-center relative">
                   <Dog className="w-20 h-20 text-primary opacity-20" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-3">Éducation Canine</h3>
                  <p className="text-muted-foreground mb-6">
                    Des programmes personnalisés pour l'obéissance, la résolution de problèmes comportementaux et la sociabilisation.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span className="text-sm">Méthodes positives</span></li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span className="text-sm">Séances à domicile ou en centre</span></li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span className="text-sm">Suivi personnalisé</span></li>
                  </ul>
                  <Link href="/services">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Voir les services <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-border transition-all hover:shadow-lg hover:border-secondary/50">
              <CardContent className="p-0">
                <div className="h-48 bg-secondary/10 flex items-center justify-center relative">
                   <ShoppingBag className="w-20 h-20 text-secondary opacity-20" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-3">Boutique Premium</h3>
                  <p className="text-muted-foreground mb-6">
                    Une sélection rigoureuse d'alimentation de haute qualité, d'accessoires robustes et de jouets stimulants.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span className="text-sm">Alimentation saine</span></li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span className="text-sm">Accessoires durables</span></li>
                    <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-accent" /> <span className="text-sm">Livraison partout au Maroc</span></li>
                  </ul>
                  <Link href="/boutique">
                    <Button variant="outline" className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors border-secondary text-secondary">
                      Découvrir la boutique <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust Elements */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
             <div>
               <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                 <ShieldCheck className="w-6 h-6" />
               </div>
               <h4 className="font-bold mb-2">Expertise Reconnue</h4>
               <p className="text-sm text-muted-foreground">Des dresseurs certifiés passionnés par le bien-être animal.</p>
             </div>
             <div>
               <div className="mx-auto w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-4">
                 <Star className="w-6 h-6" />
               </div>
               <h4 className="font-bold mb-2">Qualité Premium</h4>
               <p className="text-sm text-muted-foreground">Des produits sélectionnés pour leur durabilité et leur impact positif.</p>
             </div>
             <div>
               <div className="mx-auto w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
                 <Dog className="w-6 h-6" />
               </div>
               <h4 className="font-bold mb-2">Approche Bienveillante</h4>
               <p className="text-sm text-muted-foreground">Des méthodes respectueuses basées sur la confiance mutuelle.</p>
             </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Prêt à transformer la relation avec votre chien ?</h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Contactez-nous aujourd'hui pour une évaluation initiale ou visitez notre boutique pour découvrir nos nouveautés.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Prendre rendez-vous
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
