import { motion } from "framer-motion";

const images = [
  "/gallery-1.png",
  "/gallery-2.png",
  "/gallery-3.png",
  "/gallery-4.png",
];

const titles = [
  "Raw Splendor",
  "The Kitchen Soul",
  "Premium Packaging",
  "Sunday Feast"
];

export function GallerySection() {
  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">From Our Kitchen to Yours</h2>
          <p className="text-lg text-muted-foreground">A glimpse into the world of Bhavani's Masala.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                idx === 1 || idx === 2 ? "md:mt-12" : ""
              }`}
            >
              <div className="aspect-[3/4]">
                <img 
                  src={src} 
                  alt={titles[idx]} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                <h3 className="text-white text-2xl font-bold font-serif italic translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{titles[idx]}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
