import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // === Products ===
  app.get(api.products.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const search = req.query.search as string | undefined;
    const products = await storage.getProducts(category, search);
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  app.post(api.products.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.products.create.input.parse(req.body);
      const product = await storage.createProduct(input);
      res.status(201).json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // === Cart ===
  // Protected routes
  app.get(api.cart.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const items = await storage.getCart(userId);
    res.json(items);
  });

  app.post(api.cart.addItem.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.cart.addItem.input.parse(req.body);
      // Construct InsertCartItem manually as schema expects userId which we get from auth
      const item = await storage.addItemToCart(userId, {
        productId: input.productId,
        quantity: input.quantity,
        userId: userId // This is redundant in `addItemToCart` params but needed for type check if strict
      });
      res.json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error" });
      }
      throw err;
    }
  });

  app.patch(api.cart.updateItem.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const id = Number(req.params.id);
    try {
      const input = api.cart.updateItem.input.parse(req.body);
      const updated = await storage.updateCartItem(id, userId, input.quantity);
      if (!updated) {
        return res.status(404).json({ message: "Item not found" });
      }
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error" });
      }
      throw err;
    }
  });

  app.delete(api.cart.removeItem.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const id = Number(req.params.id);
    await storage.removeCartItem(id, userId);
    res.status(204).send();
  });

  app.delete(api.cart.clear.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    await storage.clearCart(userId);
    res.status(204).send();
  });

  // === Orders ===
  app.post(api.orders.create.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    
    // Get cart items
    const cartItems = await storage.getCart(userId);
    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      return sum + (Number(item.product.price) * item.quantity);
    }, 0);

    // Create order
    const order = await storage.createOrder({
      userId,
      total: total.toString(),
      status: "pending",
      items: cartItems.map(item => ({
        productId: item.productId,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price
      }))
    });

    // Clear cart
    await storage.clearCart(userId);

    res.status(201).json(order);
  });

  app.get(api.orders.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const orders = await storage.getOrders(userId);
    res.json(orders);
  });
  
  // Seed Database with some products if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existing = await storage.getProducts();
  if (existing.length === 0) {
    const dummyProducts = [
      {
        name: "Wireless Earbuds",
        description: "High quality noise cancelling wireless earbuds with 24h battery life.",
        price: "129.99",
        category: "Electronics",
        imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
        stock: 50
      },
      {
        name: "Mechanical Keyboard",
        description: "RGB mechanical keyboard with blue switches for tactile typing experience.",
        price: "89.99",
        category: "Electronics",
        imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
        stock: 30
      },
      {
        name: "Ergonomic Office Chair",
        description: "Comfortable office chair with lumbar support and adjustable height.",
        price: "199.99",
        category: "Furniture",
        imageUrl: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
        stock: 15
      },
      {
        name: "Minimalist Desk Lamp",
        description: "LED desk lamp with adjustable brightness and color temperature.",
        price: "45.00",
        category: "Home & Living",
        imageUrl: "https://images.unsplash.com/photo-1534073828943-f801091a7d58?w=800&q=80",
        stock: 100
      },
      {
        name: "Smart Watch",
        description: "Fitness tracker and smart watch with heart rate monitor.",
        price: "159.50",
        category: "Electronics",
        imageUrl: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
        stock: 45
      }
    ];

    for (const p of dummyProducts) {
      await storage.createProduct(p);
    }
  }
}
