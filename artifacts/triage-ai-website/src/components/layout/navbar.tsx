import React from "react";
import { Link, useLocation } from "wouter";
import triageLogo from "@assets/triage_ai_transparent_1781808689258.png";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", anchor: null },
  { label: "Platform", anchor: "platform" },
  { label: "Solutions", anchor: "solutions" },
  { label: "Technology", anchor: "technology" },
  { label: "Hospitals", anchor: "hospitals" },
  { label: "About", anchor: "about" },
  { label: "Contact", anchor: "contact" },
];

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToAnchor = (anchor: string | null) => {
    if (!anchor) {
      if (location !== "/") {
        setLocation("/");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (location !== "/") {
      setLocation("/");
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavClick = (e: React.MouseEvent, anchor: string | null) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToAnchor(anchor);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src={triageLogo} alt="Triage AI Logo" className="h-14 md:h-16 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.anchor ? `/#${link.anchor}` : "/"}
              onClick={(e) => handleNavClick(e, link.anchor)}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-primary cursor-pointer"
              data-testid={`nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}
          <Link href="/download" data-testid="nav-link-download">
            <Button
              variant={location === "/download" ? "default" : "outline"}
              className="ml-2 font-medium"
            >
              Download
            </Button>
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-lg absolute top-20 left-0 right-0 py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.anchor ? `/#${link.anchor}` : "/"}
              onClick={(e) => handleNavClick(e, link.anchor)}
              className="text-base font-medium text-gray-800 hover:text-primary py-2 px-2 rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
              data-testid={`nav-link-mobile-${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-gray-100">
            <Link href="/download" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full justify-start font-medium" variant="default">
                Download App
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
