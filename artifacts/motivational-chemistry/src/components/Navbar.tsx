import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { FlaskConical, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "About Us", path: "/about" },
    { name: "Visit Us", path: "/visit" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[1000] transition-all duration-300",
        isScrolled
          ? "bg-midnight/90 backdrop-blur-md shadow-lg py-3"
          : "bg-midnight py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-saffron/10 flex items-center justify-center group-hover:bg-saffron/20 transition-colors">
              <FlaskConical className="text-saffron w-6 h-6" />
            </div>
            <span className="font-heading font-bold text-white text-xl hidden sm:block">
              Motivational<br /><span className="text-saffron text-sm font-accent tracking-wide">CHEMISTRY CLASSES</span>
            </span>
            <span className="font-heading font-bold text-white text-lg sm:hidden">
              MCC
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  "font-accent text-sm font-medium transition-colors hover:text-saffron",
                  location === link.path ? "text-saffron" : "text-white/90"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/visit" className="btn-saffron text-sm py-2.5 px-5">
              Enroll Now
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 w-full bg-midnight/95 backdrop-blur-lg transition-all duration-300 overflow-hidden",
          isMobileMenuOpen ? "max-h-96 border-b border-white/10" : "max-h-0"
        )}
      >
        <div className="p-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={cn(
                "font-accent text-lg font-medium p-2 rounded-lg transition-colors",
                location === link.path ? "text-saffron bg-white/5" : "text-white/90"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/visit"
            className="btn-saffron text-center mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Enroll Now
          </Link>
        </div>
      </div>
    </header>
  );
}
