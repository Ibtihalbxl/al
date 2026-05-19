import { useState, useMemo } from "react";
import { useListProducts, getListProductsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "Tous les produits" },
  { id: "alimentation", label: "Alimentation" },
  { id: "accessoires", label: "Accessoires" },
  { id: "hygiene", label: "Hygiène" },
  { id: "jouets", label: "Jouets" },
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { addToCart } = useCart();
  const { toast } = useToast();

  const { data: products, isLoading } = useListProducts({
    category: activeCategory === "all" ? undefined : activeCategory
  }, {
    query: {
      queryKey: getListProductsQueryKey(activeCategory === "all" ? undefined : { category: activeCategory }),
    }
  });

  const handleAddToCart = (product: any) => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      emoji: product.emoji
    });
    
    toast({
      title: "Produit ajouté",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl font-serif font-bold text-primary mb-6">Boutique Premium</h1>
          <p className="text-lg text-muted-foreground">
            Découvrez notre sélection rigoureuse d'articles de qualité pour le bien-être de votre compagnon.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map(category => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className={activeCategory === category.id ? "bg-secondary text-secondary-foreground hover:bg-secondary/90" : "text-muted-foreground"}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <Card key={i} className="flex flex-col">
                <Skeleton className="h-48 w-full rounded-t-xl" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/4" />
                </CardHeader>
                <CardContent className="flex-1">
                  <Skeleton className="h-16 w-full" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products?.filter(p => p.active).map(product => (
              <Card key={product.id} className="flex flex-col overflow-hidden border-border hover:border-secondary/30 transition-all hover:shadow-md">
                <div className="h-48 bg-muted flex items-center justify-center text-6xl">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <span>{product.emoji || "🐕"}</span>
                  )}
                </div>
                <CardHeader className="p-4 pb-2">
                  <div className="flex justify-between items-start gap-2">
                    <CardTitle className="text-lg font-bold text-primary line-clamp-2 leading-tight">
                      {product.name}
                    </CardTitle>
                  </div>
                  <span className="text-sm font-medium text-secondary">{product.price} MAD</span>
                </CardHeader>
                <CardContent className="p-4 pt-0 flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                    {product.description || "Aucune description disponible."}
                  </p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock === "out_of_stock"}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {product.stock === "out_of_stock" ? "Rupture de stock" : "Ajouter au panier"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
            
            {products?.filter(p => p.active).length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-xl font-medium text-muted-foreground">Aucun produit ne correspond à cette catégorie.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
