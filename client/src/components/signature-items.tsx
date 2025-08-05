import { Button } from "@/components/ui/button";
import { SIGNATURE_ITEMS } from "@/lib/constants";

export default function SignatureItems() {
  const handleOrderItem = (itemName: string) => {
    const orderSection = document.getElementById('order-section');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
      // You could also pre-fill the order form with the item name here
    }
  };

  const handleBuyWhatsApp = (itemName: string, itemPrice: string) => {
    const message = `Hello! I'd like to buy ${itemName} (${itemPrice}) from Kaypee Bakery. Could you please confirm availability and total cost?`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-white" data-testid="signature-items-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[hsl(var(--rich-brown))] mb-4">
            Our Signature Delights
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hand-crafted with love and the finest ingredients, these are the treats that made Kaypee Bakery famous
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SIGNATURE_ITEMS.map((item) => (
            <div 
              key={item.id} 
              className="group cursor-pointer"
              data-testid={`signature-item-${item.id}`}
            >
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-[hsl(var(--rich-brown))] mb-2">
                {item.name}
              </h3>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <div className="space-y-3">
                <p className="text-[hsl(var(--accent))] font-bold text-xl" data-testid={`price-${item.id}`}>
                  {item.price}
                </p>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleBuyWhatsApp(item.name, item.price)}
                    className="flex-1 bg-green-500 text-white hover:bg-green-600 transition-colors"
                    data-testid={`button-buy-${item.id}`}
                  >
                    🛒 Buy
                  </Button>
                  <Button 
                    onClick={() => handleOrderItem(item.name)}
                    className="flex-1 bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--rich-brown))] transition-colors"
                    data-testid={`button-order-${item.id}`}
                  >
                    Order
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}