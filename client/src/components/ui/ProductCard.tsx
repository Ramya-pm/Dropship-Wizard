import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { useAddToCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useAddToCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart.mutate(
      { productId: product.id, quantity: 1 },
      {
        onSuccess: () => {
          toast({
            title: "Added to cart",
            description: `${product.name} has been added to your cart.`,
          });
        },
        onError: () => {
          toast({
            title: "Error",
            description: "Could not add item to cart. Please try again.",
            variant: "destructive",
          });
        }
      }
    );
  };

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="group overflow-hidden h-full flex flex-col cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/50 bg-card">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
          />
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
              <Badge variant="destructive" className="text-sm font-semibold px-3 py-1">Out of Stock</Badge>
            </div>
          )}
        </div>
        
        <CardContent className="p-5 flex-1 flex flex-col gap-2">
          <div className="flex justify-between items-start gap-2">
            <Badge variant="secondary" className="text-xs font-normal">
              {product.category}
            </Badge>
            <span className="font-bold text-lg text-primary">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>
          
          <h3 className="font-display font-semibold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mt-auto pt-2">
            {product.description}
          </p>
        </CardContent>
        
        <CardFooter className="p-5 pt-0">
          <Button 
            onClick={handleAddToCart}
            className="w-full font-semibold gap-2 shadow-sm group-hover:shadow-md transition-all" 
            disabled={product.stock <= 0 || addToCart.isPending}
          >
            {addToCart.isPending ? (
              "Adding..."
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
