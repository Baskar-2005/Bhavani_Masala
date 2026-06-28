import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  businessType: z.string().min(2, "Business type is required"),
  location: z.string().min(2, "Location is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  message: z.string().optional(),
});

const exportCountries = [
  { name: "India", x: 620, y: 250, label: "Origin" },
  { name: "UAE", x: 580, y: 260, label: "UAE" },
  { name: "UK", x: 450, y: 170, label: "UK" },
  { name: "USA", x: 200, y: 220, label: "USA" },
  { name: "Canada", x: 190, y: 170, label: "Canada" },
  { name: "Australia", x: 740, y: 350, label: "Australia" },
  { name: "Singapore", x: 690, y: 295, label: "Singapore" },
  { name: "Malaysia", x: 685, y: 285, label: "Malaysia" },
  { name: "Germany", x: 475, y: 185, label: "Germany" },
];

const flags = [
  { flag: "🇦🇪", name: "UAE" }, { flag: "🇬🇧", name: "UK" }, { flag: "🇺🇸", name: "USA" }, 
  { flag: "🇨🇦", name: "Canada" }, { flag: "🇦🇺", name: "Australia" }, { flag: "🇸🇬", name: "Singapore" }, 
  { flag: "🇲🇾", name: "Malaysia" }, { flag: "🇩🇪", name: "Germany" }, { flag: "🇫🇷", name: "France" }, 
  { flag: "🇳🇱", name: "Netherlands" }, { flag: "🇶🇦", name: "Qatar" }, { flag: "🇧🇭", name: "Bahrain" }
];

function AnimatedCounter({ target, suffix = "" }: { target: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let current = 0;
    const step = Math.ceil(target / 50) || 1;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [target]);

  return <h4 className="text-4xl md:text-5xl font-black mb-1 text-white">{count}{suffix}</h4>;
}

export function ExportAndDealerSection() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { businessName: "", businessType: "", location: "", contactName: "", email: "", phone: "", message: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setSubmitted(true);
  }

  return (
    <>
      <section id="exports" className="py-24 bg-[#2D241F] text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-16">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-6xl font-bold mb-4">
              Taking India's Flavors Global
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-xl text-[#FFF9F2]/70 max-w-2xl mx-auto">
              Delivering premium grade spices and blends to kitchens around the world.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-center">
            <div><AnimatedCounter target={15} suffix="+" /><p className="text-sm uppercase tracking-wider text-[#FFF9F2]/60 mt-2">Countries</p></div>
            <div><AnimatedCounter target={50} suffix="+" /><p className="text-sm uppercase tracking-wider text-[#FFF9F2]/60 mt-2">Products</p></div>
            <div><AnimatedCounter target={25} /><p className="text-sm uppercase tracking-wider text-[#FFF9F2]/60 mt-2">Years Experience</p></div>
            <div><h4 className="text-4xl md:text-5xl font-black mb-1 text-white flex items-center justify-center gap-2">⭐</h4><p className="text-sm uppercase tracking-wider text-[#FFF9F2]/60 mt-2">Women-Led Brand</p></div>
          </div>

          {/* Interactive World Map */}
          <div className="bg-white/5 rounded-3xl p-4 md:p-8 mb-16 shadow-2xl border border-white/10 relative overflow-hidden">
            <svg className="w-full h-auto aspect-[2/1] text-white/5" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="1000" height="500" fill="url(#grid)" />
              {/* Very simplified abstract continent shapes */}
              <path d="M150,100 Q300,50 350,200 Q200,300 150,100 Z" fill="currentColor" />
              <path d="M450,100 Q600,80 650,250 Q550,350 450,100 Z" fill="currentColor" />
              <path d="M700,250 Q800,200 850,350 Q750,450 700,250 Z" fill="currentColor" />
              <path d="M250,250 Q350,200 300,450 Q200,400 250,250 Z" fill="currentColor" />

              {exportCountries.map((country, i) => {
                if (country.name === "India") return null;
                return (
                  <motion.path
                    key={`line-${i}`}
                    d={`M620,250 Q${(620+country.x)/2},${Math.min(250, country.y)-100} ${country.x},${country.y}`}
                    fill="none"
                    stroke="rgba(239,191,58,0.4)"
                    strokeWidth="2"
                    strokeDasharray="10 5"
                    animate={{ strokeDashoffset: [0, -30] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 pointer-events-none">
              {exportCountries.map((country, i) => (
                <div key={i} className="absolute flex flex-col items-center group pointer-events-auto" style={{ left: `${(country.x / 1000) * 100}%`, top: `${(country.y / 500) * 100}%`, transform: 'translate(-50%, -50%)' }}>
                  <motion.div
                    className={`w-3 h-3 rounded-full cursor-pointer ${country.name === "India" ? "bg-[#EFBF3A]" : "bg-[#C73E2D]"}`}
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                  />
                  <div className="absolute top-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 z-20 pointer-events-none">
                    <div className="font-bold text-white">{country.label}</div>
                    <div className="text-[#EFBF3A]">Exporting since 20XX</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
              <h4 className="text-xl font-bold mb-2 text-white">Retail Packs</h4>
              <p className="text-[#FFF9F2]/70 text-sm">50g to 1kg, in premium branded packaging.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
              <h4 className="text-xl font-bold mb-2 text-white">Bulk Bags</h4>
              <p className="text-[#FFF9F2]/70 text-sm">5kg to 50kg bags for wholesale distributors.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
              <h4 className="text-xl font-bold mb-2 text-white">Private Label</h4>
              <p className="text-[#FFF9F2]/70 text-sm">Custom branding with our trusted quality.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors group">
              <h4 className="text-xl font-bold mb-2 text-white">Container Loading</h4>
              <p className="text-[#FFF9F2]/70 text-sm">Full 20ft & 40ft container options.</p>
              <div className="flex gap-1 mt-4 h-6 items-end">
                {[1,2,3,4].map(i => (
                  <motion.div key={i} className="w-4 bg-[#EFBF3A]"
                    initial={{ height: 0 }}
                    whileInView={{ height: [0, 16, 24, 12][i%4] }}
                    transition={{ duration: 0.5, delay: i*0.1 }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {flags.map((f, i) => (
              <span key={i} className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 text-sm font-medium flex items-center gap-2 hover:bg-white/20 transition-colors text-white">
                <span className="text-lg">{f.flag}</span> {f.name}
              </span>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-[#EFBF3A] hover:bg-[#EFBF3A]/90 text-[#2D241F] rounded-full px-10 py-6 text-lg font-bold shadow-[0_0_20px_rgba(239,191,58,0.3)] hover:scale-105 transition-transform">
              Request Export Enquiry
            </Button>
          </div>
        </div>
      </section>

      {/* Dealer Form Section */}
      <section id="contact" className="py-24 bg-[#F8F1E7]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-xl border border-white"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2D241F] mb-4">Become a Bhavani's Partner</h2>
              <p className="text-[#8A5A44]">Join our network of domestic and international distributors.</p>
            </div>

            {submitted ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <CheckCircle2 size={80} className="text-[#5D8A4F] mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-[#2D241F] mb-2">Inquiry Submitted Successfully!</h3>
                <p className="text-[#8A5A44]">Our team will contact you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#2D241F]">Business Name</label>
                    <Input {...form.register("businessName")} placeholder="Acme Enterprises" className="bg-white/50 border-[#8A5A44]/20 focus:border-[#EFBF3A]" />
                    {form.formState.errors.businessName && <span className="text-xs text-[#C73E2D]">{form.formState.errors.businessName.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#2D241F]">Business Type</label>
                    <select {...form.register("businessType")} className="flex h-10 w-full rounded-md border border-[#8A5A44]/20 bg-white/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFBF3A]">
                      <option value="">Select Type...</option>
                      <option value="distributor">Distributor</option>
                      <option value="wholesaler">Wholesaler</option>
                      <option value="retailer">Retailer</option>
                    </select>
                    {form.formState.errors.businessType && <span className="text-xs text-[#C73E2D]">{form.formState.errors.businessType.message}</span>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#2D241F]">Location</label>
                    <Input {...form.register("location")} placeholder="City, Country" className="bg-white/50 border-[#8A5A44]/20 focus:border-[#EFBF3A]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#2D241F]">Contact Name</label>
                    <Input {...form.register("contactName")} placeholder="John Doe" className="bg-white/50 border-[#8A5A44]/20 focus:border-[#EFBF3A]" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#2D241F]">Email Address</label>
                    <Input type="email" {...form.register("email")} placeholder="john@example.com" className="bg-white/50 border-[#8A5A44]/20 focus:border-[#EFBF3A]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#2D241F]">Phone Number</label>
                    <Input {...form.register("phone")} placeholder="+1 234 567 8900" className="bg-white/50 border-[#8A5A44]/20 focus:border-[#EFBF3A]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#2D241F]">Message / Requirements</label>
                  <Textarea {...form.register("message")} placeholder="Tell us about your expected volumes and target markets..." className="bg-white/50 min-h-[120px] border-[#8A5A44]/20 focus:border-[#EFBF3A]" />
                </div>

                <Button type="submit" size="lg" className="w-full bg-[#C73E2D] hover:bg-[#C73E2D]/90 text-white rounded-xl py-6 text-lg font-bold shadow-lg hover:scale-[1.02] transition-transform">
                  Send Enquiry
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
