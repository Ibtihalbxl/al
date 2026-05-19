import { Camera, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="py-12 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">À Propos d'AlloDresseur</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Votre partenaire de confiance pour l'éducation canine bienveillante à Témara, Rabat et Salé.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-primary">Notre Histoire</h2>
            <p className="text-muted-foreground leading-relaxed">
              Née d'une passion profonde pour le comportement canin, AlloDresseur propose des services d'éducation professionnelle basés sur des méthodes positives et bienveillantes. Notre approche respecte l'animal et renforce durablement le lien avec son propriétaire.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nous intervenons à domicile dans toute la région de Témara, Rabat et Salé, pour offrir un accompagnement personnalisé dans l'environnement naturel de votre chien. Nous sommes fiers de notre communauté de plus de 6 000 passionnés sur Instagram.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://www.instagram.com/allodresseur.ma/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="gap-2 border-secondary/40 hover:border-secondary">
                  <Instagram className="w-4 h-4 text-secondary" />
                  @allodresseur.ma
                </Button>
              </a>
              <a
                href="https://wa.me/212600000000?text=Bonjour%20AlloDresseur%20!"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="gap-2 bg-[#25D366] hover:bg-[#20bc5a] text-white">
                  <MessageCircle className="w-4 h-4" />
                  Nous contacter
                </Button>
              </a>
            </div>
          </div>
          <div className="relative aspect-video md:aspect-square bg-muted rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-secondary/50 p-6 text-center overflow-hidden">
            <img
              src="/logo-dog.jpg"
              alt="AlloDresseur logo"
              className="w-40 h-40 rounded-full object-cover mx-auto mb-4 shadow-lg border-4 border-secondary/30"
            />
            <p className="text-sm font-medium text-muted-foreground">📷 Remplacer par une vraie photo</p>
            <p className="text-xs text-muted-foreground/70 mt-1">Photo du centre / du dresseur</p>
          </div>
        </div>

        {/* Instagram Highlight */}
        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-12 mb-24 border border-secondary/20">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888] flex items-center justify-center mx-auto mb-3">
                <Instagram className="w-10 h-10 text-white" />
              </div>
              <p className="text-3xl font-bold text-primary">6 249</p>
              <p className="text-sm text-muted-foreground">abonnés</p>
            </div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">Suivez-nous sur Instagram</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Retrouvez nos conseils, démonstrations et réussites canines chaque semaine. Une communauté active de passionnés de chiens au Maroc.
              </p>
              <a
                href="https://www.instagram.com/allodresseur.ma/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="gap-2 border-secondary/40 hover:border-secondary">
                  <Instagram className="w-4 h-4 text-secondary" />
                  Voir notre profil
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-primary/5 rounded-3xl p-8 md:p-12 mb-24">
          <h2 className="text-3xl font-serif font-bold text-center text-primary mb-12">Nos Valeurs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-6 rounded-xl shadow-sm border border-border">
              <h3 className="text-xl font-bold text-primary mb-3">Bienveillance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nous rejetons toute méthode coercitive. Notre approche est fondée sur le renforcement positif, le respect de l'animal et la compréhension de ses signaux d'apaisement.
              </p>
            </div>
            <div className="bg-background p-6 rounded-xl shadow-sm border border-border">
              <h3 className="text-xl font-bold text-primary mb-3">Personnalisation</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Chaque chien est unique. Nous adaptons nos méthodes à la personnalité, l'âge et les besoins spécifiques de chaque animal pour des résultats durables.
              </p>
            </div>
            <div className="bg-background p-6 rounded-xl shadow-sm border border-border">
              <h3 className="text-xl font-bold text-primary mb-3">Partage</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nous ne nous contentons pas de dresser votre chien : nous vous apprenons à le comprendre. L'éducation est un travail d'équipe qui inclut le propriétaire.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-center text-primary mb-4">Notre Équipe</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Des passionnés dévoués au bien-être de votre compagnon — disponibles à Témara, Rabat et Salé.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { name: "Le Dresseur Principal", role: "Fondateur & Éducateur", desc: "Spécialiste en éducation comportementale canine, méthodes positives certifiées." },
              { name: "Conseiller Comportement", role: "Comportementaliste", desc: "Expert en correction comportementale : anxiété, réactivité, agressions." },
              { name: "Équipe Support", role: "Boutique & Suivi", desc: "Sélection des meilleurs produits et suivi post-éducation de votre chien." },
            ].map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <div className="w-48 h-48 rounded-full bg-muted flex flex-col items-center justify-center border-2 border-dashed border-secondary/50 mb-6 p-4 text-center">
                  <Camera className="w-8 h-8 text-secondary mb-2 opacity-50" />
                  <p className="text-xs font-medium text-muted-foreground leading-tight">📷 Ajouter photo</p>
                </div>
                <h3 className="text-xl font-bold text-primary">{member.name}</h3>
                <p className="text-secondary font-medium text-sm mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm text-center">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
