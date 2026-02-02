import { CartItemWithProduct } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useUpdateCartItem, useRemoveCartItem } from "@/hooks/use-cart";
import { useState } from "react";
import { Link } from "wouter";

export function CartItemRow({ item }: { item: CartItemWithProduct }) {
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();
  const [quantity, setQuantity] = useState(item.quantity);

  const handleUpdate = (newQty: number) => {
    if (newQty < 1) return;
    setQuantity(newQty);
    // Debounce this in a real app, but direct for now
    updateItem.mutate({ id: item.id, quantity: newQty });
  };

  const handleRemove = () => {
    removeItem.mutate(item.id);
  };

  return (
    <div className="flex gap-4 py-6 border-b border-border/50 last:border-0 items-center">
      <Link href={`/product/${item.product.id}`}>
        <div className="h-24 w-24 rounded-lg overflow-hidden bg-muted flex-shrink-0 cursor-pointer border border-border/50">
          <img 
            src={item.product.imageUrl} 
            alt={item.product.name} 
            className="w-full h-full object-cover"
          />
        </div>
      </Link>
      
      <div className="flex-1 min-w-0">
        <Link href={`/product/${item.product.id}`}>
          <h4 className="font-semibold text-base hover:text-primary transition-colors cursor-pointer truncate">
            {item.product.name}
          </h4>
        </Link>
        <p className="text-sm text-muted-foreground mt-1">
          {item.product.category}
        </p>
        <p className="font-medium text-primary mt-1">
          ${Number(item.product.price).toFixed(2)}
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="flex items-center gap-1 border rounded-md p-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-7 w-7"
            onClick={() => handleUpdate(quantity - 1)}
            disabled={quantity <= 1 || updateItem.isPending}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <Input 
            className="h-7 w-12 text-center border-none p-0 focus-visible:ring-0" 
            value={quantity}
            readOnly
          />
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-7 w-7"
            onClick={() => handleUpdate(quantity + 1)}
            disabled={updateItem.isPending}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={handleRemove}
          disabled={removeItem.isPending}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
