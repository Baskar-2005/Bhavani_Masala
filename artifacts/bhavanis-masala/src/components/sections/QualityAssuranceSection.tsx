import { motion } from "framer-motion";
import { Search, ShieldCheck, Microscope, PackageCheck, Award, ThumbsUp } from "lucide-react";

const steps = [
  { icon: Search, title: "Raw Material Inspection", desc: "Rigorous sorting to select only the finest whole spices." },
  { icon: ShieldCheck, title: "Stone Grinding", desc: "Low-temperature milling to retain volatile oils and natural color." },
  { icon: Microscope, title: "Lab Testing", desc: "Microbiological and chemical analysis for export-grade safety." },
  { icon: PackageCheck, title: "Hygienic Packing", desc: "Automated, untouched-by-hand multi-layer aroma sealing." },
  { icon: Award, title: "Quality Seal", desc: "Final inspection before the Bhavani's seal of approval is applied." },
  { icon: ThumbsUp, title: "Certified Distribution", desc: "Dispatched globally with full compliance documentation." }
];

const certifications = ["FSSAI Certified", "ISO 22000:2018", "Export Quality", "100% Natural"];

export function QualityAssuranceSection() {
  return (
    <section id="quality" className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Purity You Can Trust</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our uncompromising six-step quality control process ensures every pack delivers perfection.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-background p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary/20 text-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="/quality-lab.png" 
              alt="Modern Spice Quality Lab" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert, idx) => (
                  <span key={idx} className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
