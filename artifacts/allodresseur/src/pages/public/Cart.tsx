import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { useUser } from "@clerk/react";
import { useCreateOrder } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total, clearCart } = useCart();
  const { user, isSignedIn } = useUser();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const createOrder = useCreateOrder();

  const [guestName, setGuestName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const name = isSignedIn && user
      ? (user.fullName ?? user.firstName ?? user.username ?? "Client")
      : guestName;
    const email = isSignedIn ? (user?.primaryEmailAddress?.emailAddress ?? null) : null;

    if (!name) {
      toast({
        title: "Nom requis",
        description: "Veuillez entrer votre nom pour valider la commande.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await createOrder.mutateAsync({
        data: {
          clientId: null,
          clientName: name,
          clientEmail: email,
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
          })),
          total,
        },
      });

      clearCart();
      toast({
        title: "Commande validée !",
        description: "Merci pour votre achat. Nous vous contacterons bientôt.",
      });

      if (isSignedIn) {
        setLocation("/espace-client");
      } else {
        setLocation("/");
      }
    } catch {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la commande.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-2xl">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-4">Votre panier est vide</h1>
        <p className="text-muted-foreground mb-8">
          Découvrez notre sélection de produits premium pour votre compagnon.
        </p>
        <Link href="/boutique">
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Visiter la boutique
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl font-serif font-bold text-primary mb-8">Votre Panier</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.productId} className="border-border" data-testid={`card-cart-${item.productId}`}>
                <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-20 h-20 bg-muted rounded-md flex items-center justify-center text-3xl shrink-0 overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <span>{item.emoji ?? "📦"}</span>
                    )}
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-bold text-primary">{item.name}</h3>
                    <p className="text-secondary font-medium">{item.price} MAD</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-border rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none"
                        onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                        data-testid={`button-decrease-${item.productId}`}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-10 text-center text-sm font-medium" data-testid={`text-qty-${item.productId}`}>{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        data-testid={`button-increase-${item.productId}`}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => removeFromCart(item.productId)}
                      data-testid={`button-remove-${item.productId}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Checkout Panel */}
          <div>
            <Card className="border-border sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-4">Résumé de la commande</h3>

                <div className="space-y-3 text-sm mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span>{total} MAD</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Livraison</span>
                    <span>Calculée ultérieurement</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                  <span className="font-bold text-primary text-lg">Total</span>
                  <span className="font-bold text-secondary text-2xl">{total} MAD</span>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  {!isSignedIn && (
                    <div className="space-y-2 mb-6">
                      <Label htmlFor="guestName">Votre nom complet</Label>
                      <Input
                        id="guestName"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Jean Dupont"
                        required
                        data-testid="input-guestname"
                      />
                      <p className="text-xs text-muted-foreground mt-2">
                        Ou{" "}
                        <Link href="/connexion" className="text-secondary hover:underline">
                          connectez-vous
                        </Link>{" "}
                        pour suivre votre commande.
                      </p>
                    </div>
                  )}

                  {isSignedIn && (
                    <div className="mb-4 p-3 bg-muted/50 rounded-md text-sm text-muted-foreground">
                      Commande au nom de <span className="font-medium text-foreground">{user?.fullName ?? user?.firstName}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg"
                    disabled={isSubmitting || items.length === 0}
                    data-testid="button-checkout"
                  >
                    {isSubmitting ? "Validation..." : "Valider la commande"}
                    {!isSubmitting && <ArrowRight className="w-5 h-5 ml-2" />}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
