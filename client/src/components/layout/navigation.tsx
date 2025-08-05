import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Cake, Menu, X } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  const NavLinks = ({ mobile = false, onClick }: { mobile?: boolean; onClick?: () => void }) => (
    <div className={`${mobile ? 'flex flex-col space-y-4' : 'hidden md:flex space-x-8'}`}>
      {navItems.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          data-testid={`nav-link-${label.toLowerCase()}`}
          className={`text-[hsl(var(--rich-brown))] hover:text-[hsl(var(--accent))] transition-colors font-medium ${
            location === href ? 'text-[hsl(var(--accent))]' : ''
          }`}
          onClick={onClick}
        >
          {label}
        </Link>
      ))}
    </div>
  );

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'glass-effect'
      }`}
      data-testid="main-navigation"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2" data-testid="logo-link">
            <Cake className="text-[hsl(var(--accent))] text-2xl" />
            <h1 className="font-playfair text-2xl font-bold text-[hsl(var(--rich-brown))]">
              {BUSINESS_INFO.name}
            </h1>
          </Link>
          
          <NavLinks />
          
          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden text-[hsl(var(--rich-brown))]"
                data-testid="mobile-menu-trigger"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center space-x-2">
                    <Cake className="text-[hsl(var(--accent))] text-xl" />
                    <span className="font-playfair text-xl font-bold text-[hsl(var(--rich-brown))]">
                      {BUSINESS_INFO.name}
                    </span>
                  </div>
                </div>
                <NavLinks mobile onClick={() => setIsMobileMenuOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
