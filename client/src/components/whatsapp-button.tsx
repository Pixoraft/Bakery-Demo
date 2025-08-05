import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = `Hello! I'd like to place an order from ${BUSINESS_INFO.name}`;
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 animate-float z-50 h-14 w-14"
      data-testid="whatsapp-button"
    >
      <MessageCircle className="h-6 w-6" />
    </Button>
  );
}
