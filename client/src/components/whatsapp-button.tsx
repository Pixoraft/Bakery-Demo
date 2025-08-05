import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = `Hello! I'd like to know more about your bakery products and services.`;
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 transform hover:scale-110 animate-float"
      data-testid="whatsapp-floating-button"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}