import { Camera } from "lucide-react";

export default function About() {
  return (
    <div className="py-12 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">À Propos d'AlloDresseur</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Notre mission est de renforcer le lien entre vous et votre chien, à travers l'éducation positive et des produits de qualité.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-primary">Notre Histoire</h2>
            <p className="text-muted-foreground leading-relaxed">
              Fondée en 2016 à Fès, AlloDresseur est née d'une passion profonde pour le comportement canin. Face au manque de structures professionnelles alliant éducation moderne et boutique spécialisée, nous avons décidé de créer un espace unique.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Ce qui a commencé comme un simple service de dressage à domicile s'est transformé en un centre complet dédié au bien-être de votre compagnon. Aujourd'hui, nous sommes fiers d'avoir accompagné plus de 500 familles marocaines dans l'éducation de leurs chiens.
            </p>
          </div>
          <div className="relative aspect-video md:aspect-square bg-muted rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-secondary/50 p-6 text-center">
            <Camera className="w-12 h-12 text-secondary mb-4 opacity-50" />
            <p className="text-sm font-medium text-muted-foreground">📷 Remplacer cette zone par votre photo réelle</p>
            <p className="text-xs text-muted-foreground/70 mt-2">Photo du centre / fondateurs</p>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-primary/5 rounded-3xl p-8 md:p-12 mb-24">
          <h2 className="text-3xl font-serif font-bold text-center text-primary mb-12">Nos Valeurs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-6 rounded-xl shadow-sm border border-border">
              <h3 className="text-xl font-bold text-primary mb-3">Bienveillance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nous rejetons toute méthode coercitive. Notre approche est basée sur le renforcement positif, le respect de l'animal et la compréhension de ses signaux d'apaisement.
              </p>
            </div>
            <div className="bg-background p-6 rounded-xl shadow-sm border border-border">
              <h3 className="text-xl font-bold text-primary mb-3">Exigence</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Qu'il s'agisse de nos méthodes de travail ou des produits que nous sélectionnons pour notre boutique, nous ne faisons aucun compromis sur la qualité.
              </p>
            </div>
            <div className="bg-background p-6 rounded-xl shadow-sm border border-border">
              <h3 className="text-xl font-bold text-primary mb-3">Partage</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nous ne nous contentons pas de dresser votre chien : nous vous apprenons à le comprendre. L'éducation est un travail d'équipe.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-center text-primary mb-12">Notre Équipe</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 rounded-full bg-muted flex flex-col items-center justify-center border-2 border-dashed border-secondary/50 mb-6 p-4 text-center">
                <Camera className="w-8 h-8 text-secondary mb-2 opacity-50" />
                <p className="text-xs font-medium text-muted-foreground leading-tight">📷 Remplacer par votre photo</p>
              </div>
              <h3 className="text-xl font-bold text-primary">Youssef</h3>
              <p className="text-secondary font-medium text-sm mb-3">Fondateur & Éducateur Principal</p>
              <p className="text-muted-foreground text-sm text-center">
                Certifié en éducation comportementale canine, spécialiste des chiens réactifs.
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 rounded-full bg-muted flex flex-col items-center justify-center border-2 border-dashed border-secondary/50 mb-6 p-4 text-center">
                <Camera className="w-8 h-8 text-secondary mb-2 opacity-50" />
                <p className="text-xs font-medium text-muted-foreground leading-tight">📷 Remplacer par votre photo</p>
              </div>
              <h3 className="text-xl font-bold text-primary">Sarah</h3>
              <p className="text-secondary font-medium text-sm mb-3">Conseillère Nutrition</p>
              <p className="text-muted-foreground text-sm text-center">
                Experte en alimentation canine, elle vous guide pour choisir les meilleurs produits de la boutique.
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 rounded-full bg-muted flex flex-col items-center justify-center border-2 border-dashed border-secondary/50 mb-6 p-4 text-center">
                <Camera className="w-8 h-8 text-secondary mb-2 opacity-50" />
                <p className="text-xs font-medium text-muted-foreground leading-tight">📷 Remplacer par votre photo</p>
              </div>
              <h3 className="text-xl font-bold text-primary">Karim</h3>
              <p className="text-secondary font-medium text-sm mb-3">Éducateur Assistant</p>
              <p className="text-muted-foreground text-sm text-center">
                Passionné par l'agility et l'éducation des chiots, il anime les cours collectifs.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
