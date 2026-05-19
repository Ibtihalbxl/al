import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "212600000000";
const WHATSAPP_MESSAGE = "Bonjour AlloDresseur ! Je souhaite en savoir plus sur vos services.";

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
            Une question sur nos services ? Besoin d'un conseil pour votre chien ? Contactez-nous directement sur WhatsApp — nous répondons rapidement !
          </p>
        </div>

        {/* WhatsApp CTA Banner */}
        <div className="bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shrink-0">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-primary">Réponse rapide sur WhatsApp</h3>
              <p className="text-muted-foreground text-sm">Obtenez un devis personnalisé en quelques minutes</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-[#25D366] hover:bg-[#20bc5a] text-white gap-2 shrink-0">
              <MessageCircle className="w-4 h-4" />
              Écrire sur WhatsApp
            </Button>
          </a>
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
                  <h3 className="font-bold text-lg">Zone d'intervention</h3>
                  <p className="text-muted-foreground mt-1">
                    Témara, Rabat et Salé<br />
                    Région Rabat-Salé-Kénitra, Maroc
                  </p>
                  <p className="text-sm text-secondary mt-2 font-medium">✓ Déplacement à domicile disponible</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">WhatsApp</h3>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] font-medium mt-1 hover:underline block"
                  >
                    +212 600 000 000
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">Canal principal de contact</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <a href="mailto:contact@allodresseur.ma" className="text-muted-foreground mt-1 hover:text-secondary transition-colors block">
                    contact@allodresseur.ma
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <Instagram className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Instagram</h3>
                  <a
                    href="https://www.instagram.com/allodresseur.ma/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground mt-1 hover:text-secondary transition-colors block"
                  >
                    @allodresseur.ma
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">6 249 abonnés — Suivez notre quotidien</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Disponibilité</h3>
                  <div className="text-muted-foreground mt-1 space-y-1">
                    <p className="flex justify-between w-52"><span>Lun - Ven :</span> <span>09h00 – 19h00</span></p>
                    <p className="flex justify-between w-52"><span>Samedi :</span> <span>09h00 – 14h00</span></p>
                    <p className="flex justify-between w-52 text-primary font-medium"><span>Dimanche :</span> <span>Fermé</span></p>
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
                <label htmlFor="phone" className="text-sm font-medium">Téléphone / WhatsApp</label>
                <Input id="phone" type="tel" placeholder="+212 6XX XXX XXX" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">Sujet</label>
                <Input id="subject" required placeholder="Ex : Devis dressage à domicile" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea
                  id="message"
                  required
                  placeholder="Décrivez votre chien et vos besoins..."
                  className="min-h-[140px] bg-background"
                />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Envoyer le message
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Pour une réponse immédiate, préférez{" "}
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-medium hover:underline">
                  WhatsApp
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
