import { Link } from "wouter";
import { Cake, Facebook, Instagram, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About Us" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  const specialties = [
    "Bun Maska",
    "Custom Cakes",
    "Fresh Pastries",
    "Artisan Breads",
    "Savory Snacks",
  ];

  return (
    <footer className="bg-[hsl(var(--rich-brown))] text-white py-12" data-testid="main-footer">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Cake className="text-[hsl(var(--accent))] text-2xl" />
              <h3 className="font-playfair text-2xl font-bold">{BUSINESS_INFO.name}</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Serving Jalandhar's finest baked goods with love and tradition since generations.
            </p>
            <div className="flex space-x-3">
              <a 
                href="#" 
                className="text-gray-300 hover:text-[hsl(var(--accent))] transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-[hsl(var(--accent))] transition-colors"
                data-testid="social-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`} 
                className="text-gray-300 hover:text-[hsl(var(--accent))] transition-colors"
                data-testid="social-whatsapp"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link 
                    href={href} 
                    className="hover:text-[hsl(var(--accent))] transition-colors"
                    data-testid={`footer-link-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Our Specialties</h4>
            <ul className="space-y-2 text-gray-300">
              {specialties.map((specialty) => (
                <li key={specialty} data-testid={`specialty-${specialty.toLowerCase().replace(/\s+/g, '-')}`}>
                  {specialty}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p data-testid="footer-address">
                <i className="fas fa-map-marker-alt mr-2"></i>
                {BUSINESS_INFO.address}
              </p>
              <p data-testid="footer-phone">
                <i className="fas fa-phone mr-2"></i>
                {BUSINESS_INFO.phone}
              </p>
              <p data-testid="footer-hours">
                <i className="fas fa-clock mr-2"></i>
                {BUSINESS_INFO.openingHours}
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 pt-8 text-center text-gray-300">
          <p>&copy; 2024 {BUSINESS_INFO.name}. All rights reserved. Made with ❤️ for our customers.</p>
        </div>
      </div>
    </footer>
  );
}
