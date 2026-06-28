import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-serif italic text-3xl text-primary font-bold">Bhavani's</span>
              <span className="font-sans font-black tracking-widest text-white text-2xl mt-1">MASALA</span>
            </div>
            <p className="text-white/60 mb-6 max-w-sm">
              Where Indian heritage meets modern luxury. Bringing the authentic taste of home to every kitchen globally.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#products" className="hover:text-primary transition-colors">Our Products</a></li>
              <li><a href="#recipes" className="hover:text-primary transition-colors">Recipes</a></li>
              <li><a href="#exports" className="hover:text-primary transition-colors">Export Enquiries</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4 text-white/60">
              <li>Erode, Tamil Nadu, India</li>
              <li>info@bhavanismasala.com</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Newsletter</h4>
            <p className="text-white/60 mb-4">Subscribe for new recipes and product launches.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-primary text-white"
              />
              <Button className="bg-primary hover:bg-primary/90 text-white">Subscribe</Button>
            </div>
          </div>

        </div>

        <div className="text-center text-white/40 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2024 Bhavani's Masala. All Rights Reserved.</p>
          <p>Made with ❤️ in Tamil Nadu.</p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50 animate-pulse"
      >
        <FaWhatsapp size={28} />
      </a>
    </footer>
  );
}
