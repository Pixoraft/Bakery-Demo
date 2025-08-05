import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MENU_CATEGORIES } from "@/lib/constants";
import type { MenuItem } from "@shared/schema";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: menuItems, isLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu-items"],
  });

  const filteredItems = menuItems?.filter(item => 
    selectedCategory === "all" || item.category === selectedCategory
  ) || [];

  const handleOrderItem = (itemName: string, itemPrice: number) => {
    const message = `Hello! I'd like to order ${itemName} (₹${itemPrice}) from Kaypee Bakery. Could you please confirm availability and total cost?`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleViewProduct = (item: MenuItem) => {
    // Create detailed WhatsApp message with full product info
    const message = `Hello! I'd like to know more about ${item.name}:

📝 Product: ${item.name}
💰 Price: ₹${item.price}
📋 Description: ${item.description}
🏷️ Category: ${item.category}

Could you please provide:
- Current availability
- Ingredients/customization options
- Delivery time
- Any special offers

Thank you!`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (isLoading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <p>Loading menu...</p>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20" data-testid="menu-page">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-[hsl(var(--rich-brown))] mb-4">
            Our Complete Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our full range of freshly baked goods, made with love and the finest ingredients
          </p>
        </div>
        
        {/* Menu Categories */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {MENU_CATEGORIES.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === category.id
                  ? "bg-[hsl(var(--accent))] text-white"
                  : "bg-gray-200 text-[hsl(var(--rich-brown))] hover:bg-[hsl(var(--accent))] hover:text-white"
              }`}
              data-testid={`category-${category.id}`}
            >
              {category.icon} {category.name}
            </Button>
          ))}
        </div>
        
        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card 
              key={item.id} 
              className="bg-white shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              data-testid={`menu-item-${item.id}`}
            >
              {item.imageUrl && (
                <img 
                  src={item.imageUrl} 
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
              )}
              <CardContent className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-[hsl(var(--rich-brown))] mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[hsl(var(--accent))] font-bold text-xl" data-testid={`price-${item.id}`}>
                      ₹{item.price}
                    </span>
                    <Button 
                      onClick={() => handleViewProduct(item)}
                      variant="outline"
                      className="border-[hsl(var(--accent))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-white transition-colors"
                      data-testid={`button-view-${item.id}`}
                    >
                      📞 Get Details
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => handleOrderItem(item.name, Number(item.price))}
                      className="flex-1 bg-green-500 text-white hover:bg-green-600 transition-colors"
                      data-testid={`button-buy-${item.id}`}
                    >
                      🛒 Buy on WhatsApp
                    </Button>
                    <Button 
                      onClick={() => handleOrderItem(item.name, Number(item.price))}
                      className="flex-1 bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--rich-brown))] transition-colors"
                      data-testid={`button-order-${item.id}`}
                    >
                      Order Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}