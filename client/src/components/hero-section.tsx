import { Button } from "@/components/ui/button";
import { ShoppingCart, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function HeroSection() {
  const handleOrderNow = () => {
    document.getElementById('order-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsAppOrder = () => {
    const message = `Hello! I'd like to place an order from ${BUSINESS_INFO.name}`;
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center" data-testid="hero-section">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      >
        <div className="absolute inset-0 gradient-overlay"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-[hsl(var(--rich-brown))] mb-6 text-shadow">
            Fresh. Artisan. <br />
            <span className="text-[hsl(var(--accent))] font-dancing text-6xl md:text-8xl">
              Delicious
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-[hsl(var(--rich-brown))] mb-8 opacity-90">
            Serving Jalandhar's finest baked goods since generations. From our famous Bun Maska to exquisite custom cakes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={handleOrderNow}
              className="bg-[hsl(var(--accent))] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[hsl(var(--rich-brown))] transition-all duration-300 transform hover:scale-105"
              data-testid="button-order-now"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Order Now
            </Button>
            <Button 
              onClick={handleWhatsAppOrder}
              variant="outline"
              className="border-2 border-[hsl(var(--accent))] text-[hsl(var(--accent))] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[hsl(var(--accent))] hover:text-white transition-all duration-300"
              data-testid="button-whatsapp-order"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Order
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
