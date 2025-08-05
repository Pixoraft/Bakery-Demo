import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Phone, Facebook, Instagram, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function Contact() {
  return (
    <div className="pt-24 pb-20" data-testid="contact-page">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-[hsl(var(--rich-brown))] mb-4">
            Visit Our Bakery
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Come experience the aroma of fresh-baked goods and taste the difference that quality makes
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-[hsl(var(--primary))]">
              <CardContent className="p-8">
                <h2 className="font-playfair text-2xl font-bold text-[hsl(var(--rich-brown))] mb-6">
                  Get in Touch
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4" data-testid="contact-address">
                    <div className="bg-[hsl(var(--accent))] text-white p-3 rounded-full">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[hsl(var(--rich-brown))] mb-1">Address</h3>
                      <p className="text-gray-700">{BUSINESS_INFO.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-hours">
                    <div className="bg-[hsl(var(--accent))] text-white p-3 rounded-full">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[hsl(var(--rich-brown))] mb-1">Opening Hours</h3>
                      <p className="text-gray-700">
                        Daily: {BUSINESS_INFO.openingHours}<br />
                        Fresh items available all day!
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-phone">
                    <div className="bg-[hsl(var(--accent))] text-white p-3 rounded-full">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[hsl(var(--rich-brown))] mb-1">Phone</h3>
                      <p className="text-gray-700">
                        {BUSINESS_INFO.phone}<br />
                        Call for orders & inquiries
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-[hsl(var(--accent))]/20">
                  <h3 className="font-semibold text-[hsl(var(--rich-brown))] mb-4">Connect with us</h3>
                  <div className="flex space-x-4">
                    <a 
                      href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                      className="bg-green-500 text-white p-3 rounded-full hover:bg-green-600 transition-colors"
                      data-testid="contact-whatsapp"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </a>
                    <a 
                      href="#" 
                      className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 transition-colors"
                      data-testid="contact-facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a 
                      href="#" 
                      className="bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600 transition-colors"
                      data-testid="contact-instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Map Placeholder */}
          <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center" data-testid="map-container">
            <div className="text-center text-gray-500">
              <MapPin className="w-16 h-16 mx-auto mb-4" />
              <p className="font-semibold">Interactive Google Map</p>
              <p className="text-sm">Ali Mohalla, Old GT Road, Rasta Mohalla</p>
              <p className="text-sm">Jalandhar, Punjab 144001</p>
              <p className="text-xs mt-2 text-gray-400">
                Map integration would be added here
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
