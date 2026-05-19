import { useListServices, getListServicesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Clock, CheckCircle } from "lucide-react";

export default function Services() {
  const { data: services, isLoading } = useListServices({
    query: {
      queryKey: getListServicesQueryKey(),
    }
  });

  return (
    <div className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-serif font-bold text-primary mb-6">Nos Services d'Éducation Canine</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Chaque chien est unique. Nos programmes sont conçus pour s'adapter à la personnalité de votre compagnon, en utilisant des méthodes positives et respectueuses pour des résultats durables.
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <Card key={i} className="flex flex-col">
                <CardHeader>
                  <Skeleton className="h-8 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/4" />
                </CardHeader>
                <CardContent className="flex-1">
                  <Skeleton className="h-24 w-full mb-4" />
                  <Skeleton className="h-6 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services?.filter(s => s.active).map((service) => (
              <Card key={service.id} className="flex flex-col border-border hover:border-secondary/50 transition-colors shadow-sm">
                <CardHeader>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <CardTitle className="text-xl font-serif text-primary leading-tight">{service.name}</CardTitle>
                  </div>
                  {service.category && (
                     <span className="inline-block px-2 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full w-fit">
                       {service.category}
                     </span>
                  )}
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-muted-foreground text-sm flex-1 mb-6">
                    {service.description || "Aucune description disponible."}
                  </p>
                  
                  <div className="bg-muted/30 p-4 rounded-lg space-y-3 mt-auto">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" /> Durée
                      </span>
                      <span className="font-medium">{service.duration}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-border pt-3">
                      <span className="text-sm font-medium text-muted-foreground">Tarif</span>
                      <span className="text-xl font-bold text-primary">{service.price} MAD</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Link href="/contact" className="w-full">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Demander un rendez-vous
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
            
            {services?.filter(s => s.active).length === 0 && (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                Aucun service disponible pour le moment.
              </div>
            )}
          </div>
        )}

        <div className="mt-20 bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Vous ne savez pas par où commencer ?</h2>
          <p className="mb-8 max-w-2xl mx-auto text-primary-foreground/80">
            Nous proposons une séance d'évaluation initiale pour comprendre vos besoins et ceux de votre chien.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Réserver une évaluation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
