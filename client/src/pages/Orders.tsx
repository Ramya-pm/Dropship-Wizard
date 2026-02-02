import { Layout } from "@/components/layout/Layout";
import { useOrders } from "@/hooks/use-orders";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Loader2, Package } from "lucide-react";

export default function Orders() {
  const { data: orders, isLoading } = useOrders();

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Order History</h1>
          <p className="text-muted-foreground mt-1">View and track your past purchases.</p>
        </div>

        {orders?.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium">No orders yet</h3>
            <p className="text-muted-foreground">When you make a purchase, it will appear here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders?.map((order) => (
              <Card key={order.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardHeader className="bg-muted/30 border-b py-4 flex flex-row items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Order Placed</p>
                    <p className="font-medium">
                      {order.createdAt ? format(new Date(order.createdAt), "PPP") : "Unknown"}
                    </p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="font-bold text-primary">${Number(order.total).toFixed(2)}</p>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <span className="text-sm text-muted-foreground mr-2">Order #</span>
                      <span className="font-mono font-medium">{order.id}</span>
                    </div>
                    <Badge 
                      variant={order.status === "delivered" ? "default" : "secondary"}
                      className="uppercase text-xs tracking-wider"
                    >
                      {order.status}
                    </Badge>
                  </div>
                  
                  {/* Items snapshot visualization if we had items in a separate table or parsed items JSON */}
                  <div className="text-sm text-muted-foreground">
                    {/* For MVP, items are stored as JSONB, displaying count */}
                    <p>Contains {Array.isArray(order.items) ? order.items.length : 0} items.</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
