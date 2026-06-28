import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { Star } from "lucide-react";

const reviews = [
  { name: "Anjali M.", city: "Chennai, India", text: "Finally, a store-bought sambar powder that actually tastes like my grandmother's. The aroma when you open the packet is incredible." },
  { name: "Priya S.", city: "Dubai, UAE", text: "Living abroad, I miss home food the most. Bhavani's spices bring that authentic taste straight to my kitchen in Dubai. Pure nostalgia." },
  { name: "Rahul V.", city: "London, UK", text: "The Chicken Masala is mind-blowing. It has the perfect balance of heat and flavor without artificial coloring. A staple in my pantry now." },
  { name: "Meenakshi K.", city: "Bangalore, India", text: "You can feel the quality. The turmeric is bright yellow and highly potent. I use half of what I used to with other commercial brands." },
  { name: "Sara J.", city: "Sydney, Australia", text: "Consistently excellent. The packaging keeps it fresh for months, and the flavor profile is complex and deeply satisfying." },
];

export function ReviewsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  useEffect(() => {
    if (emblaApi) {
      const interval = setInterval(() => {
        emblaApi.scrollNext();
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [emblaApi]);

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What Our Families Say</h2>
          <p className="text-lg text-muted-foreground">Trusted by home cooks and professional chefs globally.</p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 -ml-4 pl-4 py-8">
              {reviews.map((review, idx) => (
                <div key={idx} className="flex-[0_0_100%] md:flex-[0_0_45%] lg:flex-[0_0_33.33%] min-w-0">
                  <div className="glass-panel p-8 rounded-3xl h-full shadow-lg border border-border/60 flex flex-col">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} className="fill-secondary text-secondary" />
                      ))}
                    </div>
                    <p className="text-lg text-foreground/80 mb-8 italic flex-grow">"{review.text}"</p>
                    <div className="mt-auto">
                      <h4 className="font-bold text-foreground">{review.name}</h4>
                      <p className="text-sm text-muted-foreground">{review.city}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
