import { Layout } from "@/components/layout/Layout";
import { useProduct } from "@/hooks/use-products";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ArrowLeft, PackageCheck } from "lucide-react";
import { useAddToCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const id = parseInt(params?.id || "0");
  const { data: product, isLoading, isError } = useProduct(id);
  const addToCart = useAddToCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (!product) return;
    
    addToCart.mutate(
      { productId: product.id, quantity: 1 },
      {
        onSuccess: () => {
          toast({
            title: "Added to cart",
            description: `${product.name} has been added.`,
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Skeleton className="h-[500px] w-full rounded-2xl" />
            <div className="space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-12 w-48" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (isError || !product) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link href="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <div className="bg-background rounded-3xl overflow-hidden border border-border shadow-lg p-2">
             <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
               <img 
                 src={product.imageUrl} 
                 alt={product.name} 
                 className="w-full h-full object-cover"
               />
               {product.stock <= 0 && (
                 <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                   <Badge variant="destructive" className="text-xl px-6 py-2">Out of Stock</Badge>
                 </div>
               )}
             </div>
          </div>

          {/* Details */}
          <div className="space-y-8 pt-4">
            <div className="space-y-4">
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                {product.category}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-primary">
                  ${Number(product.price).toFixed(2)}
                </span>
                <div className="h-6 w-px bg-border" />
                <div className="flex items-center text-muted-foreground">
                  <PackageCheck className="w-5 h-5 mr-2" />
                  <span>{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
                </div>
              </div>
            </div>

            <div className="prose prose-lg text-muted-foreground">
              <p>{product.description}</p>
            </div>

            <div className="pt-8 border-t border-border">
              <Button 
                size="lg" 
                className="w-full md:w-auto px-12 h-14 text-lg rounded-xl shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all"
                onClick={handleAddToCart}
                disabled={product.stock <= 0 || addToCart.isPending}
              >
                {addToCart.isPending ? "Adding..." : (
                  <>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
