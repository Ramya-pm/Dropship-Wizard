import { Layout } from "@/components/layout/Layout";
import { useCart, useClearCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@/hooks/use-orders";
import { CartItemRow } from "@/components/ui/CartItemRow";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, ShoppingBag } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Cart() {
  const { data: cartItems, isLoading } = useCart();
  const clearCart = useClearCart();
  const createOrder = useCreateOrder();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const total = cartItems?.reduce((sum, item) => {
    return sum + (Number(item.product.price) * item.quantity);
  }, 0) || 0;

  const handleCheckout = () => {
    createOrder.mutate(undefined, {
      onSuccess: () => {
        toast({
          title: "Order Placed!",
          description: "Your order has been successfully created.",
        });
        setLocation("/orders");
      },
      onError: () => {
        toast({
          title: "Checkout Failed",
          description: "There was a problem processing your order.",
          variant: "destructive",
        });
      }
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <Layout>
        <div className="max-w-md mx-auto py-20 text-center">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link href="/">
            <Button size="lg" className="rounded-full px-8">Start Shopping</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display font-bold">Shopping Cart</h1>
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:text-destructive"
            onClick={() => clearCart.mutate()}
            disabled={clearCart.isPending}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear Cart
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-card rounded-2xl border border-border shadow-sm px-6 py-2">
              {cartItems.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl border border-border shadow-lg p-6 sticky top-24">
              <h3 className="font-display font-bold text-xl mb-6">Order Summary</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (Estimated)</span>
                  <span className="font-medium">${(total * 0.08).toFixed(2)}</span>
                </div>
                
                <div className="h-px bg-border my-4" />
                
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${(total * 1.08).toFixed(2)}</span>
                </div>
              </div>

              <Button 
                className="w-full mt-8 h-12 text-lg font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all" 
                onClick={handleCheckout}
                disabled={createOrder.isPending}
              >
                {createOrder.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Checkout"
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
