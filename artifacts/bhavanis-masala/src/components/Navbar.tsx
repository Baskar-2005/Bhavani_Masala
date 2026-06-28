import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartContext } from "@/contexts/CartContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, setIsDrawerOpen } = useCartContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "Products", "Recipes", "Quality", "Exports", "Gallery", "About", "Contact"];

  return (
    <motion.header
      layout
      className={`fixed left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
        scrolled ? "top-4" : "top-0 py-6"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          layout
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            scrolled 
              ? "max-w-5xl rounded-full px-6 py-3 shadow-lg bg-[#F8F1E7]/82 backdrop-blur-[20px] border border-white/40" 
              : "max-w-7xl px-0 bg-transparent border-transparent"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer relative group">
            <svg width="32" height="32" viewBox="0 0 32 32" className="text-[#EFBF3A] shrink-0" fill="currentColor">
              <path d="M16 2C16 2 8 10 8 18C8 22.4183 11.5817 26 16 26C20.4183 26 24 22.4183 24 18C24 10 16 2 16 2Z" />
              <circle cx="16" cy="20" r="3" fill="#C73E2D" />
            </svg>
            <div className="flex flex-col relative">
              <span className={`font-serif italic font-semibold text-xl leading-none transition-colors ${scrolled ? 'text-[#C73E2D]' : 'text-[#FFF9F2]'}`}>
                Bhavani's
              </span>
              <div className="h-[2px] bg-[#EFBF3A] w-full mt-0.5"></div>
              <span className={`font-sans font-black tracking-widest text-[0.65rem] leading-none mt-1 transition-colors ${scrolled ? 'text-[#2D241F]' : 'text-[#EFBF3A]'}`}>
                MASALA
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`text-sm font-medium transition-colors relative group ${
                  scrolled ? "text-[#2D241F] hover:text-[#C73E2D]" : "text-[#FFF9F2] hover:text-white"
                }`}
              >
                {link}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full rounded-full ${
                  scrolled ? "bg-[#C73E2D]" : "bg-white"
                }`}></span>
              </a>
            ))}
          </nav>

          {/* CTA, Cart & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2 rounded-full hover:bg-black/5 transition-colors"
            >
              <ShoppingCart size={22} className={scrolled ? "text-[#2D241F]" : "text-white"} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-[#C73E2D] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <Button className="hidden md:flex bg-[#C73E2D] hover:bg-[#C73E2D]/90 text-white rounded-full px-6 shadow-[0_0_15px_rgba(199,62,45,0.3)] hover:shadow-[0_0_25px_rgba(199,62,45,0.5)] transition-all duration-300">
              Become a Dealer
            </Button>
            <button
              className={`lg:hidden p-2 ${scrolled ? "text-[#2D241F]" : "text-white"}`}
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
            className="lg:hidden fixed inset-0 z-50 bg-[#F8F1E7]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 gap-6"
          >
            <button className="absolute top-6 right-6 p-2 text-[#2D241F]" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-medium text-[#2D241F] hover:text-[#C73E2D] transition-colors"
              >
                {link}
              </a>
            ))}
            <Button className="mt-8 bg-[#C73E2D] text-white rounded-full px-8 py-6 text-xl shadow-lg w-full max-w-sm">
              Become a Dealer
            </Button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
