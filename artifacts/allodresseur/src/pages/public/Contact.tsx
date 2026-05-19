import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message envoyé",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="py-12 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-serif font-bold text-primary mb-6">Contactez-nous</h1>
          <p className="text-lg text-muted-foreground">
            Une question sur nos services ? Besoin d'un conseil pour votre chien ? N'hésitez pas à nous contacter, notre équipe est là pour vous.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Info Section */}
          <div className="space-y-8">
            <h2 className="text-2xl font-serif font-bold text-primary">Nos Coordonnées</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Adresse</h3>
                  <p className="text-muted-foreground mt-1">
                    123 Rue de la Liberté<br />
                    Quartier Atlas<br />
                    Fès, Maroc
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Téléphone</h3>
                  <p className="text-muted-foreground mt-1">
                    +212 600 000 000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <p className="text-muted-foreground mt-1">
                    contact@allodresseur.ma
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Horaires d'ouverture</h3>
                  <div className="text-muted-foreground mt-1 space-y-1">
                    <p className="flex justify-between w-48"><span>Lun - Ven:</span> <span>09h00 - 19h00</span></p>
                    <p className="flex justify-between w-48"><span>Samedi:</span> <span>09h00 - 14h00</span></p>
                    <p className="flex justify-between w-48 text-primary font-medium"><span>Dimanche:</span> <span>Fermé</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-primary mb-6">Envoyez-nous un message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Nom complet</label>
                <Input id="name" required placeholder="Votre nom" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input id="email" type="email" required placeholder="votre@email.com" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">Sujet</label>
                <Input id="subject" required placeholder="Sujet de votre message" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea 
                  id="message" 
                  required 
                  placeholder="Comment pouvons-nous vous aider ?" 
                  className="min-h-[150px] bg-background" 
                />
              </div>
              <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Envoyer le message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
