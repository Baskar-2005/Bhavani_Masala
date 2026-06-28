import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartContext } from "@/contexts/CartContext";
import { useLocation } from "wouter";

const links = [
  { label: "Home", href: "/", isRoute: true },
  { label: "Products", href: "/products", isRoute: true },
  { label: "Recipes", href: "/#recipes" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About", href: "/#about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, setIsDrawerOpen } = useCartContext();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY >= 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? "top-3" : "top-0 py-5"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`mx-auto flex items-center justify-between transition-all duration-500 ${
              scrolled
                ? "max-w-5xl rounded-full px-6 py-3 shadow-xl border border-white/30"
                : "max-w-7xl px-2"
            }`}
            style={
              scrolled
                ? { background: "rgba(248,241,231,0.88)", backdropFilter: "blur(22px)" }
                : { background: "transparent" }
            }
          >
            {/* Logo */}
            <a 
              onClick={(e) => { e.preventDefault(); setLocation('/'); }} 
              href="/" 
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3C16 3 7 12 7 19.5C7 24.1944 11.0294 28 16 28C20.9706 28 25 24.1944 25 19.5C25 12 16 3 16 3Z"
                  fill="#EFBF3A"
                />
                <ellipse cx="16" cy="21" rx="3.5" ry="3.5" fill="#C73E2D" />
                <path d="M12 10 Q16 6 20 10" stroke="#EFBF3A" strokeWidth="1.5" fill="none" opacity="0.6" />
              </svg>
              <div className="flex flex-col leading-none">
                <span
                  className={`font-serif italic font-semibold text-[1.2rem] transition-colors duration-300 ${
                    scrolled ? "text-[#C73E2D]" : "text-white"
                  }`}
                >
                  Bhavani's
                </span>
                <div className="h-[1.5px] bg-[#EFBF3A] w-full rounded-full" />
                <span
                  className={`font-sans font-black tracking-[0.22em] text-[0.58rem] mt-0.5 transition-colors duration-300 ${
                    scrolled ? "text-[#2D241F]" : "text-[#EFBF3A]"
                  }`}
                >
                  MASALA
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {links.map(({ label, href, isRoute }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    if (isRoute) {
                      e.preventDefault();
                      setLocation(href);
                    }
                  }}
                  data-testid={`nav-link-${label.toLowerCase()}`}
                  className={`text-sm font-medium transition-colors relative group ${
                    scrolled
                      ? "text-[#2D241F]/80 hover:text-[#C73E2D]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-full ${
                      scrolled ? "bg-[#C73E2D]" : "bg-white/80"
                    }`}
                  />
                </a>
              ))}
            </nav>

            {/* Right: Cart + Dealer CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              {/* Cart button */}
              <button
                data-testid="button-cart"
                onClick={() => setIsDrawerOpen(true)}
                className={`relative p-2 rounded-full transition-all hover:scale-110 ${
                  scrolled ? "hover:bg-black/8" : "hover:bg-white/15"
                }`}
              >
                <ShoppingCart
                  size={21}
                  className={`transition-colors ${scrolled ? "text-[#2D241F]" : "text-white"}`}
                />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      key="badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 bg-[#C73E2D] text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full shadow"
                    >
                      {totalItems > 9 ? "9+" : totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <Button
                data-testid="button-become-dealer"
                className="hidden md:flex bg-[#C73E2D] hover:bg-[#a83325] text-white rounded-full px-5 py-2 text-sm font-semibold shadow-[0_0_18px_rgba(199,62,45,0.35)] hover:shadow-[0_0_28px_rgba(199,62,45,0.55)] transition-all duration-300 hover:scale-105"
              >
                Become a Dealer
              </Button>

              <button
                className={`lg:hidden p-2 transition-colors ${scrolled ? "text-[#2D241F]" : "text-white"}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 p-8"
            style={{ background: "rgba(248,241,231,0.97)", backdropFilter: "blur(28px)" }}
          >
            <button
              className="absolute top-6 right-6 p-2 text-[#2D241F]"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={30} />
            </button>
            {links.map(({ label, href, isRoute }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => {
                  if (isRoute) {
                    e.preventDefault();
                    setLocation(href);
                  }
                  setMobileMenuOpen(false);
                }}
                className="text-4xl font-bold text-[#2D241F] hover:text-[#C73E2D] transition-colors"
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => { setIsDrawerOpen(true); setMobileMenuOpen(false); }}
              className="flex items-center gap-3 text-2xl font-semibold text-[#2D241F] hover:text-[#C73E2D] transition-colors"
            >
              <ShoppingCart size={26} /> Cart {totalItems > 0 && `(${totalItems})`}
            </button>
            <Button className="mt-4 bg-[#C73E2D] text-white rounded-full px-10 py-6 text-xl shadow-lg w-full max-w-xs font-bold">
              Become a Dealer
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
