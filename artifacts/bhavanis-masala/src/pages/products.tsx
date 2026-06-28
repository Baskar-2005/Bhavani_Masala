import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Check, Flame, Heart, Star, Info } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useCartContext } from "@/contexts/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export const ALL_PRODUCTS = [
  { id: 'chili',     name: "Chili Powder",    category: "Powders",  tagline: "Fiery · Vibrant · Pure",           color: "#C73E2D", spiceLevel: 5, badge: "Best Seller",   prices: { "50g": 45,  "100g": 80,  "200g": 150, "500g": 350, "1kg": 650  }, desc: "Stone-ground from sun-dried Guntur chilis. Vibrant red, intensely aromatic — the fiery heart of South Indian cooking.", origin: "Guntur, Andhra Pradesh",   benefits: ["Rich in Vitamin C","Boosts metabolism","Natural antioxidant"], recipes: ["Chicken Curry","Chili Chicken","Rasam"] },
  { id: 'turmeric',  name: "Turmeric Powder", category: "Powders",  tagline: "Golden · Healing · Earthy",         color: "#EFBF3A", spiceLevel: 1, badge: "Organic",       prices: { "50g": 35,  "100g": 65,  "200g": 120, "500g": 280, "1kg": 520  }, desc: "Cold-milled Erode turmeric, celebrated worldwide for its vibrant colour and healing curcumin content.", origin: "Erode, Tamil Nadu",         benefits: ["Anti-inflammatory","Boosts immunity","Natural antibiotic"],   recipes: ["Dal Tadka","Turmeric Milk","Sambar"] },
  { id: 'coriander', name: "Coriander Powder", category: "Powders", tagline: "Aromatic · Mild · Wholesome",       color: "#5D8A4F", spiceLevel: 1, badge: "New Arrival",   prices: { "50g": 30,  "100g": 55,  "200g": 100, "500g": 240, "1kg": 450  }, desc: "Whole coriander seeds roasted and ground in-house. Earthy warmth that forms the backbone of every Indian curry.", origin: "Rajasthan",                 benefits: ["Aids digestion","Rich in iron","Controls blood sugar"],        recipes: ["Sambar","Coriander Chicken","Kurma"] },
  { id: 'sambar',    name: "Sambar Powder",   category: "Blends",   tagline: "Soul of South India",               color: "#8A5A44", spiceLevel: 3, badge: "Traditional",   prices: { "50g": 55,  "100g": 95,  "200g": 175, "500g": 420, "1kg": 780  }, desc: "A treasured 12-spice blend handed down through generations. This is the taste of every South Indian home.", origin: "Tamil Nadu",                benefits: ["Aids digestion","Rich in protein","Immunity booster"],         recipes: ["Sambar","Vegetable Sambar","Drumstick Sambar"] },
  { id: 'rasam',     name: "Rasam Powder",    category: "Blends",   tagline: "Tangy · Spicy · Comforting",        color: "#C73E2D", spiceLevel: 4, badge: "Chef's Choice", prices: { "50g": 50,  "100g": 90,  "200g": 165, "500g": 390, "1kg": 720  }, desc: "The quintessential South Indian digestive. Tangy, peppery, and intensely aromatic — a warm hug in a bowl.", origin: "Tamil Nadu",                benefits: ["Aids digestion","Relieves cold","Anti-inflammatory"],          recipes: ["Rasam","Pepper Rasam","Tomato Rasam"] },
  { id: 'chicken',   name: "Chicken Masala",  category: "Masalas",  tagline: "Restaurant Quality at Home",        color: "#2D241F", spiceLevel: 4, badge: "Best Seller",   prices: { "50g": 65,  "100g": 110, "200g": 200, "500g": 480, "1kg": 890  }, desc: "A bold, restaurant-grade spice blend that transforms home cooking into a culinary experience. Balanced heat, rich aroma.", origin: "Blend from 8 States",       benefits: ["High aroma","No artificial colors","Consistent batch quality"], recipes: ["Chicken Curry","Chicken Biryani","Pepper Chicken"] },
  { id: 'mutton',    name: "Mutton Masala",   category: "Masalas",  tagline: "Rich · Robust · Traditional",       color: "#C73E2D", spiceLevel: 4, badge: "Traditional",   prices: { "50g": 70,  "100g": 115, "200g": 210, "500g": 490, "1kg": 910  }, desc: "Deep, slow-cooked flavor in every pinch. A heritage blend crafted for slow-cooked curries and dum preparations.", origin: "Blend from 6 States",       benefits: ["Deep flavour penetration","No MSG","Export certified quality"],  recipes: ["Mutton Curry","Mutton Biryani","Kheema"] },
  { id: 'biryani',   name: "Biryani Masala",  category: "Masalas",  tagline: "The Perfect Sunday Feast",          color: "#EFBF3A", spiceLevel: 3, badge: "Most Popular",  prices: { "50g": 70,  "100g": 120, "200g": 220, "500g": 520, "1kg": 960  }, desc: "The alchemy behind perfect biryani. Fragrant, layered complexity from whole-spice extraction.", origin: "Blend from 7 States",       benefits: ["Whole spice blend","No artificial flavors","Restaurant tested"], recipes: ["Chicken Biryani","Mutton Biryani","Veg Biryani"] },
  { id: 'garam',     name: "Garam Masala",    category: "Blends",   tagline: "Aromatic · Complex · Warm",         color: "#8A5A44", spiceLevel: 3, badge: "Export Quality", prices: { "50g": 60,  "100g": 105, "200g": 190, "500g": 460, "1kg": 850  }, desc: "The crown jewel of Indian spice blending. 11 whole spices, perfectly proportioned and cold-milled.", origin: "Blend from 9 States",       benefits: ["Complex aroma","Cold-milled","Export ISO certified"],           recipes: ["Paneer Butter Masala","Dal Makhani","Chicken Tikka"] },
  { id: 'pepper',    name: "Pepper Powder",   category: "Powders",  tagline: "Sharp · Bold · Ancient",            color: "#2D241F", spiceLevel: 5, badge: "Organic",       prices: { "50g": 75,  "100g": 130, "200g": 240, "500g": 560, "1kg": 1040 }, desc: "Single-origin Kerala black pepper, freshly cracked. The king of spices — pungent, bold, unforgettable.", origin: "Wayanad, Kerala",           benefits: ["Piperine-rich","Aids nutrient absorption","Antioxidant"],      recipes: ["Pepper Rasam","Pepper Chicken","Chettinad Curry"] },
];

const EMOJI_MAP: Record<string, string> = {
  chili: "🌶", turmeric: "✨", coriander: "🌿", sambar: "🍲", rasam: "🌺",
  chicken: "🍗", mutton: "🥩", biryani: "🍚", garam: "⭐", pepper: "⚫"
};

const CATEGORIES = ["All", "Powders", "Blends", "Masalas", "Chili", "Turmeric", "Coriander", "Sambar", "Rasam", "Chicken", "Mutton", "Biryani", "Garam", "Pepper"];
const SORT_OPTIONS = ["Popular", "Price ↑", "Price ↓", "Newest"];
const WEIGHTS = ["50g", "100g", "200g", "500g", "1kg"] as const;

export default function ProductsPage() {
  const [showOverlay, setShowOverlay] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("Popular");
  const [selectedWeights, setSelectedWeights] = useState<Record<string, string>>(
    Object.fromEntries(ALL_PRODUCTS.map(p => [p.id, "50g"]))
  );
  const [modalProduct, setModalProduct] = useState<typeof ALL_PRODUCTS[0] | null>(null);
  const [modalQty, setModalQty] = useState(1);
  const [recentlyViewed, setRecentlyViewed] = useState<typeof ALL_PRODUCTS>([]);
  const { addItem, items } = useCartContext();
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const timer = setTimeout(() => setShowOverlay(false), 500);
    
    try {
      const stored = localStorage.getItem('bhavanis-viewed');
      if (stored) {
        const ids = JSON.parse(stored) as string[];
        const viewed = ids.map(id => ALL_PRODUCTS.find(p => p.id === id)).filter(Boolean) as typeof ALL_PRODUCTS;
        setRecentlyViewed(viewed);
      }
    } catch {}

    return () => clearTimeout(timer);
  }, []);

  const handleQuickView = (product: typeof ALL_PRODUCTS[0]) => {
    setModalProduct(product);
    setModalQty(1);
    
    const newViewed = [product, ...recentlyViewed.filter(p => p.id !== product.id)].slice(0, 10);
    setRecentlyViewed(newViewed);
    localStorage.setItem('bhavanis-viewed', JSON.stringify(newViewed.map(p => p.id)));
  };

  const handleAddToCart = (product: typeof ALL_PRODUCTS[0], weight: string, qty: number = 1) => {
    const price = product.prices[weight as keyof typeof product.prices];
    for (let i = 0; i < qty; i++) {
      addItem({ id: product.id, name: product.name, weight, price });
    }
    
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 800);
  };

  const handleAddBundleToCart = (bundle: typeof ALL_PRODUCTS, bundlePrice: number) => {
    bundle.forEach(p => {
      addItem({ id: p.id, name: p.name, weight: "50g", price: Math.floor(bundlePrice / bundle.length) });
    });
  };

  const filteredProducts = useMemo(() => {
    let result = ALL_PRODUCTS;
    
    if (activeCategory !== "All") {
      if (["Powders", "Blends", "Masalas"].includes(activeCategory)) {
        result = result.filter(p => p.category === activeCategory);
      } else {
        result = result.filter(p => p.name.toLowerCase().includes(activeCategory.toLowerCase()));
      }
    }

    if (search) {
      const s = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(s) || p.desc.toLowerCase().includes(s) || p.category.toLowerCase().includes(s));
    }

    result = [...result].sort((a, b) => {
      const aPrice = a.prices[selectedWeights[a.id] as keyof typeof a.prices];
      const bPrice = b.prices[selectedWeights[b.id] as keyof typeof b.prices];
      if (sort === "Price ↑") return aPrice - bPrice;
      if (sort === "Price ↓") return bPrice - aPrice;
      if (sort === "Newest") return a.badge === "New Arrival" ? -1 : 1;
      return 0; // Popular
    });

    return result;
  }, [activeCategory, search, sort, selectedWeights]);

  const recommendedProducts = useMemo(() => {
    if (activeCategory === "All" && items.length === 0) return [];
    
    let suggested: typeof ALL_PRODUCTS = [];
    if (activeCategory === "Masalas") {
      suggested = ALL_PRODUCTS.filter(p => p.category === "Powders");
    } else if (items.some(i => i.id === "chili")) {
      suggested = ALL_PRODUCTS.filter(p => ["turmeric", "coriander"].includes(p.id));
    } else {
      suggested = ALL_PRODUCTS.filter(p => p.id !== activeCategory.toLowerCase()).slice(0, 4);
    }
    return suggested.slice(0, 4);
  }, [activeCategory, items]);

  const bundle = useMemo(() => {
    if (activeCategory === "Masalas") return ALL_PRODUCTS.filter(p => ["chicken", "biryani", "garam"].includes(p.id));
    if (activeCategory === "Powders") return ALL_PRODUCTS.filter(p => ["chili", "turmeric", "coriander"].includes(p.id));
    return ALL_PRODUCTS.filter(p => ["sambar", "rasam", "garam"].includes(p.id));
  }, [activeCategory]);
  
  const bundleTotal = bundle.reduce((sum, p) => sum + p.prices["50g"], 0);

  return (
    <div className="min-h-screen bg-[#F8F1E7] w-full overflow-x-hidden font-sans pb-20">
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#EFBF3A]"
          />
        )}
      </AnimatePresence>

      <Navbar />

      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-bg.png" alt="Spices" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg"
          >
            Authentic Flavours for Every Kitchen
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-white/90 drop-shadow"
          >
            Discover handcrafted spice blends made from premium ingredients
          </motion.p>
        </div>
        
        {/* Floating emojis */}
        {["🌶", "🌿", "⭐", "🍃"].map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl opacity-30 select-none pointer-events-none"
            animate={{ 
              y: [0, -20, 0],
              x: [0, 15, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 5 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              left: `${15 + i * 25}%`,
              bottom: `${20 + (i % 2) * 20}%`
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </section>

      <div className="sticky top-[72px] lg:top-[88px] z-30 px-4 py-4 transition-all" >
        <div className="container mx-auto max-w-7xl">
          <div className="glass-panel bg-[rgba(255,249,242,0.88)] backdrop-blur-[20px] rounded-2xl p-4 shadow-sm border border-white/50">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A5A44] w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search spices, blends, masalas..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full bg-white/60 border border-[#8A5A44]/20 rounded-full pl-10 pr-4 py-2 text-[#2D241F] placeholder:text-[#8A5A44]/60 focus:outline-none focus:ring-2 focus:ring-[#EFBF3A]/50 transition-all"
                />
              </div>
              
              <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                {SORT_OPTIONS.map(s => (
                  <button
                    key={s}
                    onClick={() => setSort(s)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      sort === s 
                        ? "bg-white text-[#2D241F] shadow-sm border border-[#EFBF3A]/30" 
                        : "bg-transparent text-[#8A5A44] hover:bg-white/40"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-[#C73E2D] text-white shadow-[0_0_10px_rgba(199,62,45,0.3)]"
                      : "bg-white/50 text-[#8A5A44] border border-white hover:bg-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl pt-8 pb-12">
        <p className="text-[#8A5A44] text-sm mb-6 font-medium">
          {filteredProducts.length} spices found
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, boxShadow: "0 20px 50px rgba(239,191,58,0.2)" }}
              className="glass-panel p-6 rounded-3xl border bg-white/50 shadow-sm relative flex flex-col transition-all duration-300 group"
              data-testid={`product-card-${product.id}`}
            >
              <div 
                className="absolute top-0 left-0 right-0 h-[4px] rounded-t-3xl" 
                style={{ backgroundColor: product.color }} 
              />
              
              <div className="flex justify-between items-start mb-6 pt-2">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-inner relative"
                  style={{ background: `radial-gradient(circle, white, ${product.color}20)` }}
                >
                  {EMOJI_MAP[product.id]}
                </div>
                <div 
                  className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-sm"
                  style={{ backgroundColor: product.color }}
                >
                  {product.badge}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-[10px] font-bold text-[#8A5A44] uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="text-xl font-bold text-[#2D241F] mb-1 leading-tight">{product.name}</h3>
                <p className="text-sm text-[#8A5A44]">{product.tagline}</p>
              </div>

              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(level => (
                  <Flame 
                    key={level} 
                    className={`w-4 h-4 ${level <= product.spiceLevel ? "fill-[#C73E2D] text-[#C73E2D]" : "text-[#8A5A44]/30"}`} 
                  />
                ))}
              </div>

              <div className="flex gap-2 flex-wrap mb-6 bg-white/40 p-1.5 rounded-xl border border-white/60">
                {WEIGHTS.map(w => (
                  <button
                    key={w}
                    onClick={() => setSelectedWeights(prev => ({ ...prev, [product.id]: w }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex-1 ${
                      selectedWeights[product.id] === w 
                        ? "bg-white shadow-sm text-[#2D241F]" 
                        : "text-[#8A5A44] hover:bg-white/50"
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>

              <div className="mt-auto pt-4 flex flex-col gap-4 border-t border-[#8A5A44]/10">
                <div className="text-3xl font-black text-[#EFBF3A]">
                  ₹{product.prices[selectedWeights[product.id] as keyof typeof product.prices]}
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1 border-[#8A5A44]/30 text-[#8A5A44] hover:bg-[#8A5A44]/10 hover:text-[#2D241F] rounded-xl"
                    onClick={() => handleQuickView(product)}
                  >
                    Quick View
                  </Button>
                  <Button 
                    className={`flex-1 rounded-xl transition-all duration-300 ${
                      addedItems[product.id] 
                        ? "bg-green-600 hover:bg-green-700 text-white" 
                        : "bg-[#C73E2D] hover:bg-[#a83325] text-white"
                    }`}
                    onClick={() => handleAddToCart(product, selectedWeights[product.id])}
                  >
                    {addedItems[product.id] ? <Check className="w-4 h-4 mr-2" /> : null}
                    {addedItems[product.id] ? "Added!" : "Add to Cart"}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-[#8A5A44] font-medium">No spices found matching your search.</p>
            <Button 
              variant="outline" 
              className="mt-4 border-[#C73E2D] text-[#C73E2D]"
              onClick={() => { setSearch(""); setActiveCategory("All"); }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* AI Recommendations */}
        {recommendedProducts.length > 0 && (
          <div className="mt-20 pt-10 border-t border-[#8A5A44]/10">
            <h3 className="text-2xl font-bold text-[#2D241F] mb-2 flex items-center gap-2">
              <span className="text-[#EFBF3A]">✨</span> AI Recommended For Your Taste
            </h3>
            <p className="text-[#8A5A44] mb-8">Based on your selections, our spice AI thinks you'll love these</p>
            
            <div className="flex overflow-x-auto gap-6 pb-8 hide-scrollbar">
              {recommendedProducts.map((p, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={`rec-${p.id}`}
                  className="min-w-[280px] glass-panel bg-white/60 p-4 rounded-2xl flex items-center gap-4 border border-white"
                >
                  <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center text-3xl shadow-sm">
                    {EMOJI_MAP[p.id]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-[#2D241F] text-sm">{p.name}</h4>
                      <div className="group relative cursor-help">
                        <Info className="w-3 h-3 text-[#8A5A44]" />
                        <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-[#2D241F] text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          Frequently paired together for richer flavour
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-[#8A5A44] mb-2 truncate">{p.tagline}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#EFBF3A]">₹{p.prices["50g"]}</span>
                      <Button 
                        size="sm" 
                        className="h-7 text-xs bg-[#C73E2D] hover:bg-[#a83325] rounded-lg"
                        onClick={() => handleAddToCart(p, "50g")}
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Frequently Bought Together */}
        {bundle.length === 3 && (
          <div className="mt-16 bg-white/40 p-8 rounded-3xl border border-[#8A5A44]/10 shadow-sm">
            <h3 className="text-2xl font-bold text-[#2D241F] mb-8">Frequently Bought Together</h3>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex items-center gap-4 flex-1 overflow-x-auto pb-4 md:pb-0 hide-scrollbar w-full">
                {bundle.map((p, i) => (
                  <div key={`bundle-${p.id}`} className="flex items-center gap-4 min-w-max">
                    <div className="bg-white p-3 rounded-2xl border border-[#8A5A44]/10 flex flex-col items-center gap-2">
                      <span className="text-4xl">{EMOJI_MAP[p.id]}</span>
                      <span className="text-xs font-bold text-[#2D241F]">{p.name}</span>
                    </div>
                    {i < bundle.length - 1 && <span className="text-2xl text-[#8A5A44]/30 font-light">+</span>}
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center md:items-end gap-3 min-w-[200px] border-t md:border-t-0 md:border-l border-[#8A5A44]/20 pt-6 md:pt-0 md:pl-8">
                <div className="text-[#8A5A44] line-through text-sm">₹{bundleTotal}</div>
                <div className="text-3xl font-black text-[#EFBF3A]">Bundle: ₹{Math.floor(bundleTotal * 0.9)}</div>
                <Button 
                  className="bg-[#2D241F] hover:bg-black text-white rounded-xl w-full"
                  onClick={() => handleAddBundleToCart(bundle, Math.floor(bundleTotal * 0.9))}
                >
                  Add Bundle to Cart
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <div className="mt-20">
            <h3 className="text-xl font-bold text-[#2D241F] mb-6">Recently Viewed</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
              {recentlyViewed.map(p => (
                <div 
                  key={`recent-${p.id}`} 
                  className="min-w-[120px] bg-white/50 p-3 rounded-2xl flex flex-col items-center gap-2 cursor-pointer hover:bg-white transition-colors border border-transparent hover:border-[#EFBF3A]/30"
                  onClick={() => handleQuickView(p)}
                >
                  <div className="w-[70px] h-[70px] rounded-full bg-white flex items-center justify-center text-3xl shadow-sm">
                    {EMOJI_MAP[p.id]}
                  </div>
                  <span className="text-xs font-bold text-[#2D241F] text-center">{p.name}</span>
                  <span className="text-xs font-bold text-[#EFBF3A]">₹{p.prices["50g"]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="bg-[#2D241F] py-16 px-4 mt-12">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Can't find what you need? Talk to our Spice Expert</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full px-8 py-6 text-lg font-bold">
              <FaWhatsapp className="w-6 h-6 mr-2" /> WhatsApp Us
            </Button>
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg font-bold">
              Download Catalogue
            </Button>
          </div>
        </div>
      </div>
      <Footer />

      {/* Product Detail Modal */}
      <AnimatePresence>
        {modalProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalProduct(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-[4px] z-[100]"
            />
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="bg-[#FFF9F2] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl flex flex-col md:flex-row pointer-events-auto relative"
              >
                <button 
                  onClick={() => setModalProduct(null)}
                  className="absolute top-4 right-4 p-2 bg-white/50 rounded-full hover:bg-white text-[#2D241F] z-10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div 
                  className="w-full md:w-2/5 p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${modalProduct.color}15, ${modalProduct.color}40)` }}
                >
                  <div className="w-48 h-48 rounded-full bg-white/60 shadow-xl flex items-center justify-center text-[100px] mb-8 relative z-10 backdrop-blur-md">
                    {EMOJI_MAP[modalProduct.id]}
                  </div>
                  
                  <div className="bg-white/80 px-4 py-2 rounded-full text-sm font-bold text-[#2D241F] mb-4 shadow-sm z-10">
                    From: {modalProduct.origin}
                  </div>
                  
                  <div className="flex gap-1 z-10 bg-white/60 px-4 py-2 rounded-full shadow-sm">
                    {[1, 2, 3, 4, 5].map(level => (
                      <Flame 
                        key={level} 
                        className={`w-5 h-5 ${level <= modalProduct.spiceLevel ? "fill-[#C73E2D] text-[#C73E2D]" : "text-[#8A5A44]/30"}`} 
                      />
                    ))}
                  </div>
                </div>

                <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl md:text-4xl font-black text-[#2D241F]">{modalProduct.name}</h2>
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: modalProduct.color }}
                    >
                      {modalProduct.badge}
                    </span>
                  </div>
                  
                  <p className="text-lg text-[#8A5A44] mb-4">{modalProduct.tagline}</p>
                  
                  <div className="flex items-center gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-[#EFBF3A] text-[#EFBF3A]" />)}
                    <span className="text-sm font-bold text-[#2D241F] ml-2">4.9</span>
                    <span className="text-sm text-[#8A5A44] ml-1">(180 reviews)</span>
                  </div>

                  <p className="text-[#2D241F]/80 leading-relaxed mb-8 border-l-4 pl-4" style={{ borderColor: modalProduct.color }}>
                    {modalProduct.desc}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-bold text-[#2D241F] mb-3 text-sm uppercase tracking-wider">Select Weight</h4>
                    <div className="flex gap-2 flex-wrap">
                      {WEIGHTS.map(w => (
                        <button
                          key={w}
                          onClick={() => setSelectedWeights(prev => ({ ...prev, [modalProduct.id]: w }))}
                          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                            selectedWeights[modalProduct.id] === w 
                              ? "bg-white shadow-md text-[#2D241F] border-[#EFBF3A]" 
                              : "bg-white/50 text-[#8A5A44] border-transparent hover:bg-white"
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-between mb-8">
                    <div>
                      <h4 className="font-bold text-[#2D241F] mb-3 text-sm uppercase tracking-wider">Quantity</h4>
                      <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl shadow-sm border border-[#8A5A44]/10 w-fit">
                        <button 
                          onClick={() => setModalQty(Math.max(1, modalQty - 1))}
                          className="text-[#8A5A44] hover:text-[#2D241F] text-xl font-bold w-6 h-6 flex items-center justify-center"
                        >−</button>
                        <span className="font-black text-lg w-6 text-center text-[#2D241F]">{modalQty}</span>
                        <button 
                          onClick={() => setModalQty(modalQty + 1)}
                          className="text-[#8A5A44] hover:text-[#2D241F] text-xl font-bold w-6 h-6 flex items-center justify-center"
                        >+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-[#8A5A44] font-medium mb-1">Total</div>
                      <div className="text-4xl font-black text-[#EFBF3A]">
                        ₹{modalProduct.prices[selectedWeights[modalProduct.id] as keyof typeof modalProduct.prices] * modalQty}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="font-bold text-[#2D241F] mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                        <Heart className="w-4 h-4 text-[#C73E2D]" /> Benefits
                      </h4>
                      <ul className="space-y-2 text-sm text-[#8A5A44]">
                        {modalProduct.benefits.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#5D8A4F] mt-0.5 shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2D241F] mb-3 text-sm uppercase tracking-wider">Perfect For</h4>
                      <div className="flex flex-wrap gap-2">
                        {modalProduct.recipes.map((r, i) => (
                          <span key={i} className="bg-white px-3 py-1 rounded-full text-xs font-medium text-[#8A5A44] border border-[#8A5A44]/10">
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-3">
                    <Button 
                      className="w-full py-6 text-lg rounded-xl font-bold shadow-lg transition-all duration-300"
                      style={{ 
                        backgroundColor: addedItems[modalProduct.id] ? "#16a34a" : "#C73E2D",
                        transform: addedItems[modalProduct.id] ? "scale(0.98)" : "scale(1)"
                      }}
                      onClick={() => handleAddToCart(modalProduct, selectedWeights[modalProduct.id], modalQty)}
                    >
                      {addedItems[modalProduct.id] ? <Check className="w-6 h-6 mr-2" /> : null}
                      {addedItems[modalProduct.id] ? "Added to Cart!" : "Add to Cart"}
                    </Button>
                    <Button variant="outline" className="w-full py-6 text-lg rounded-xl font-bold border-[#2D241F] text-[#2D241F] hover:bg-[#2D241F] hover:text-white">
                      Add to Wishlist
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}