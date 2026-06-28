import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartContext } from "@/contexts/CartContext";

const products = [
  { id: 'chili', name: "Chili Powder", tagline: "Fiery · Vibrant · Pure", color: "#C73E2D", emoji: "🌶", prices: { "50g": 45, "100g": 80, "500g": 350 } },
  { id: 'turmeric', name: "Turmeric Powder", tagline: "Golden · Healing · Earthy", color: "#EFBF3A", emoji: "✨", prices: { "50g": 35, "100g": 65, "500g": 280 } },
  { id: 'coriander', name: "Coriander Powder", tagline: "Aromatic · Mild · Wholesome", color: "#5D8A4F", emoji: "🌿", prices: { "50g": 30, "100g": 55, "500g": 240 } },
  { id: 'sambar', name: "Sambar Powder", tagline: "Soul of South India", color: "#8A5A44", emoji: "🍲", prices: { "50g": 55, "100g": 95, "500g": 420 } },
  { id: 'rasam', name: "Rasam Powder", tagline: "Tangy · Spicy · Comforting", color: "#C73E2D", emoji: "🌺", prices: { "50g": 50, "100g": 90, "500g": 390 } },
  { id: 'chicken', name: "Chicken Masala", tagline: "Restaurant Quality at Home", color: "#2D241F", emoji: "🍗", prices: { "50g": 65, "100g": 110, "500g": 480 } },
  { id: 'garam', name: "Garam Masala", tagline: "Aromatic · Complex · Warm", color: "#8A5A44", emoji: "⭐", prices: { "50g": 60, "100g": 105, "500g": 460 } },
  { id: 'biryani', name: "Biryani Masala", tagline: "The Perfect Sunday Feast", color: "#EFBF3A", emoji: "🍚", prices: { "50g": 70, "100g": 120, "500g": 520 } },
  { id: 'pepper', name: "Pepper Powder", tagline: "Sharp · Bold · Ancient", color: "#2D241F", emoji: "⚫", prices: { "50g": 75, "100g": 130, "500g": 560 } },
  { id: 'mutton', name: "Mutton Masala", tagline: "Rich · Robust · Traditional", color: "#C73E2D", emoji: "🥩", prices: { "50g": 70, "100g": 115, "500g": 490 } },
];

function ProductCard({ product }: { product: typeof products[0] }) {
  const [selectedWeight, setSelectedWeight] = useState<keyof typeof product.prices>("50g");
  const [added, setAdded] = useState(false);
  const { addItem } = useCartContext();

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      weight: selectedWeight,
      price: product.prices[selectedWeight]
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="glass-panel p-6 rounded-3xl border bg-white/40 shadow-sm hover:shadow-[0_20px_40px_rgba(239,191,58,0.15)] relative overflow-hidden group transition-all duration-300 flex flex-col"
    >
      <div className="absolute top-0 left-0 right-0 h-[3px] transition-all duration-300 group-hover:shadow-[0_0_15px_currentColor]" style={{ backgroundColor: product.color, color: product.color }} />
      <div className="absolute -right-4 -top-4 text-7xl opacity-5 group-hover:opacity-10 transition-opacity duration-300">
        {product.emoji}
      </div>
      
      <div className="mb-6 z-10">
        <h4 className="text-xl font-bold text-[#2D241F] mb-1">{product.name}</h4>
        <p className="text-sm text-[#8A5A44]">{product.tagline}</p>
      </div>

      <div className="flex gap-2 mb-6 z-10 bg-white/50 p-1 rounded-xl w-fit border border-black/5">
        {(["50g", "100g", "500g"] as const).map(w => (
          <button
            key={w}
            onClick={() => setSelectedWeight(w)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              selectedWeight === w ? "bg-white shadow-sm text-[#2D241F]" : "text-[#2D241F]/60 hover:bg-white/40"
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-4 flex items-center justify-between z-10 border-t border-black/5">
        <div className="text-2xl font-black text-[#EFBF3A]">
          ₹{product.prices[selectedWeight]}
        </div>
        <Button 
          onClick={handleAdd}
          className={`rounded-xl px-6 transition-all duration-300 ${
            added ? "bg-green-500 hover:bg-green-600 text-white" : "bg-[#C73E2D] hover:bg-[#C73E2D]/90 text-white shadow-md hover:shadow-lg"
          }`}
        >
          {added ? <Check size={18} className="mr-1" /> : null}
          {added ? "Added!" : "Add to Cart"}
        </Button>
      </div>
    </motion.div>
  );
}

export function ProductSection() {
  return (
    <section id="products" className="py-24 bg-[#F8F1E7] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block relative">
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D241F] mb-4">Our Finest Spices</h2>
            <div className="h-2 w-full bg-[#EFBF3A] absolute bottom-2 -z-10 opacity-40 rounded-full blur-[2px]" />
          </div>
          <p className="text-lg text-[#8A5A44] max-w-2xl mx-auto mt-4">
            Milled at low temperatures to retain volatile oils. Pure, potent, and perfectly balanced.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button size="lg" variant="outline" className="border-[#2D241F] text-[#2D241F] hover:bg-[#2D241F] hover:text-white rounded-full px-8 font-bold">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
