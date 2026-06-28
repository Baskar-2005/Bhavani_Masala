import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "Products", "Recipes", "Quality", "Exports", "Gallery", "About", "Contact"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`glass-panel mx-auto flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${
            scrolled ? "max-w-5xl shadow-lg" : "max-w-7xl"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="font-serif italic text-2xl text-primary font-bold">Bhavani's</span>
            <span className="font-sans font-black tracking-widest text-foreground text-xl mt-1">MASALA</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 shadow-[0_0_15px_rgba(199,62,45,0.4)] hover:shadow-[0_0_25px_rgba(199,62,45,0.6)] transition-all duration-300">
              Become a Dealer
            </Button>
            <button
              className="lg:hidden text-foreground p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-20 left-4 right-4 glass-panel rounded-2xl p-6 flex flex-col gap-4 shadow-xl"
          >
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-foreground hover:text-primary transition-colors border-b border-border/50 pb-2"
              >
                {link}
              </a>
            ))}
            <Button className="mt-4 bg-primary text-white w-full rounded-full">
              Become a Dealer
            </Button>
          </motion.div>
        )}
      </div>
    </header>
  );
}
