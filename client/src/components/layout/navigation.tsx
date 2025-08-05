import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleCall = () => {
    window.open(`tel:${BUSINESS_INFO.phone}`, '_self');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg" data-testid="navigation">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center" data-testid="logo-link">
            <div className="text-2xl font-dancing font-bold text-[hsl(var(--accent))]">
              Kaypee Bakery
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors hover:text-[hsl(var(--accent))] ${
                  location === item.href
                    ? "text-[hsl(var(--accent))]"
                    : "text-[hsl(var(--rich-brown))]"
                }`}
                data-testid={`nav-link-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Contact Info & Call Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-sm text-gray-600" data-testid="nav-contact-info">
              <MapPin className="w-4 h-4 mr-1" />
              <span>Rasta Mohalla, Jalandhar</span>
            </div>
            <Button 
              onClick={handleCall}
              className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--rich-brown))] transition-colors"
              data-testid="nav-call-button"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="mobile-menu-trigger">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-6 mt-6">
                <div className="text-2xl font-dancing font-bold text-[hsl(var(--accent))]">
                  Kaypee Bakery
                </div>
                
                <div className="flex flex-col space-y-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-medium transition-colors hover:text-[hsl(var(--accent))] ${
                        location === item.href
                          ? "text-[hsl(var(--accent))]"
                          : "text-[hsl(var(--rich-brown))]"
                      }`}
                      data-testid={`mobile-nav-link-${item.name.toLowerCase()}`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{BUSINESS_INFO.address}</span>
                  </div>
                  <Button 
                    onClick={handleCall}
                    className="w-full bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--rich-brown))] transition-colors"
                    data-testid="mobile-call-button"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call {BUSINESS_INFO.phone}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}