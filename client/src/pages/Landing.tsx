import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Globe, TrendingUp } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <header className="absolute top-0 w-full z-10 p-6">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-display font-bold text-2xl text-foreground">
            <ShoppingBag className="text-primary" />
            <span>DropShip Pro</span>
          </div>
          <Link href="/api/login">
            <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              Login
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-50 pointer-events-none">
          <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.1]">
              Scale your <br />
              <span className="text-primary">E-commerce</span> <br />
              Empire.
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              The all-in-one platform for modern dropshippers. 
              Manage products, orders, and customers with effortless elegance.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/api/login">
                <Button size="xl" className="h-14 px-8 text-lg rounded-full font-semibold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="xl" variant="outline" className="h-14 px-8 text-lg rounded-full font-semibold border-2 hover:bg-muted/50">
                View Demo
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Hero Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/20 border border-border/50 bg-background rotate-2 hover:rotate-0 transition-transform duration-500">
               {/* Hero modern workspace */}
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" 
                alt="Dashboard Preview" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-8">
                <div className="bg-background/80 backdrop-blur-md p-4 rounded-xl border border-border/50 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-medium">Real-time Analytics Active</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary/30 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Everything you need to grow</h2>
            <p className="text-muted-foreground text-lg">Powerful tools designed for the modern entrepreneur.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Globe className="w-8 h-8 text-primary" />}
              title="Global Reach"
              description="Sell to customers anywhere in the world with automated shipping calculations."
            />
            <FeatureCard 
              icon={<TrendingUp className="w-8 h-8 text-primary" />}
              title="Analytics"
              description="Deep insights into your sales performance and customer behavior."
            />
            <FeatureCard 
              icon={<ShoppingBag className="w-8 h-8 text-primary" />}
              title="Inventory"
              description="Real-time stock tracking and automated reordering suggestions."
            />
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-muted-foreground border-t">
        <p>© 2024 DropShip Pro. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-background p-8 rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="font-display font-bold text-xl mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
