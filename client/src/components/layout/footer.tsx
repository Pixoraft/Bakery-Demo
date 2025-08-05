import { Link } from "wouter";
import { MapPin, Phone, Clock, Heart, MessageCircle, Facebook, Instagram } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-100 pt-16 pb-8 relative z-10" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Business Info */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-dancing font-bold text-pink-400 mb-4">
              Kaypee Bakery
            </div>
            <p className="text-gray-200 mb-6 leading-relaxed">
              Serving Jalandhar's finest fresh baked goods since generations. From traditional 
              Bun Maska to custom celebration cakes, we bring sweetness to every occasion with 
              love, quality, and authentic flavors.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-gray-200" data-testid="footer-address">
                <MapPin className="w-5 h-5 mr-3 text-pink-400" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center text-gray-200" data-testid="footer-phone">
                <Phone className="w-5 h-5 mr-3 text-pink-400" />
                <span>{BUSINESS_INFO.phone}</span>
              </div>
              <div className="flex items-center text-gray-200" data-testid="footer-hours">
                <Clock className="w-5 h-5 mr-3 text-pink-400" />
                <span>Daily: {BUSINESS_INFO.openingHours}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-playfair font-semibold text-pink-400 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-200 hover:text-pink-400 transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div>
            <h3 className="text-xl font-playfair font-semibold text-pink-400 mb-6">
              Connect With Us
            </h3>
            <div className="space-y-4">
              <a 
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                className="flex items-center text-gray-200 hover:text-green-400 transition-colors"
                data-testid="footer-whatsapp"
              >
                <MessageCircle className="w-5 h-5 mr-3" />
                WhatsApp Order
              </a>
              <a 
                href="#" 
                className="flex items-center text-gray-200 hover:text-blue-400 transition-colors"
                data-testid="footer-facebook"
              >
                <Facebook className="w-5 h-5 mr-3" />
                Facebook
              </a>
              <a 
                href="#" 
                className="flex items-center text-gray-200 hover:text-pink-400 transition-colors"
                data-testid="footer-instagram"
              >
                <Instagram className="w-5 h-5 mr-3" />
                Instagram
              </a>
            </div>
            
            <div className="mt-6 p-4 bg-pink-500/10 rounded-lg border border-pink-500/20">
              <p className="text-sm text-gray-200">
                <span className="text-pink-400 font-semibold">⭐ {BUSINESS_INFO.rating}/5</span>
                <br />
                Based on {BUSINESS_INFO.totalReviews}+ customer reviews
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm mb-4 md:mb-0">
            © {currentYear} Kaypee Bakery. All rights reserved.
          </p>
          <p className="text-gray-300 text-sm flex items-center" data-testid="footer-made-with-love">
            Made with <Heart className="w-4 h-4 mx-1 text-pink-400" fill="currentColor" /> in Jalandhar
          </p>
        </div>
      </div>
    </footer>
  );
}