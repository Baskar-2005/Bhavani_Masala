import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Globe, Ship, CheckCircle2 } from "lucide-react";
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

export function ExportAndDealerSection() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessName: "",
      businessType: "",
      location: "",
      contactName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setSubmitted(true);
  }

  return (
    <section id="exports" className="py-24 bg-card relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Export Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-16 mb-24 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <Globe size={400} className="translate-x-1/4 -translate-y-1/4" />
          </div>
          
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Taking India's Flavors Global</h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Exporting premium grade spices to the UAE, UK, USA, Canada, Australia, Singapore, Malaysia, and Germany.
            </p>
            <div className="flex flex-wrap gap-8 mb-8">
              <div>
                <h4 className="text-3xl font-black mb-1">15+</h4>
                <p className="text-sm uppercase tracking-wider opacity-80">Countries</p>
              </div>
              <div>
                <h4 className="text-3xl font-black mb-1">50+</h4>
                <p className="text-sm uppercase tracking-wider opacity-80">Products</p>
              </div>
              <div>
                <h4 className="text-3xl font-black mb-1">25</h4>
                <p className="text-sm uppercase tracking-wider opacity-80">Years Exp</p>
              </div>
            </div>
            <div className="flex gap-4 text-sm font-medium">
              <span className="bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm">Retail Packs</span>
              <span className="bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm">Bulk Bags</span>
              <span className="bg-black/20 px-4 py-2 rounded-full backdrop-blur-sm">Private Label</span>
            </div>
          </div>
        </motion.div>

        {/* Dealer Form */}
        <div id="contact" className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-12 rounded-3xl shadow-xl"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Become a Bhavani's Partner</h2>
              <p className="text-muted-foreground">Join our global network of distributors and retailers.</p>
            </div>

            {submitted ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <CheckCircle2 size={80} className="text-accent mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-2">Inquiry Submitted Successfully!</h3>
                <p className="text-muted-foreground">Our export team will contact you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Business Name</label>
                    <Input {...form.register("businessName")} placeholder="Acme Enterprises" className="bg-background" />
                    {form.formState.errors.businessName && <span className="text-xs text-destructive">{form.formState.errors.businessName.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Business Type</label>
                    <select {...form.register("businessType")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <option value="">Select Type...</option>
                      <option value="distributor">Distributor</option>
                      <option value="wholesaler">Wholesaler</option>
                      <option value="retailer">Retailer</option>
                    </select>
                    {form.formState.errors.businessType && <span className="text-xs text-destructive">{form.formState.errors.businessType.message}</span>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Location</label>
                    <Input {...form.register("location")} placeholder="City, Country" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Contact Name</label>
                    <Input {...form.register("contactName")} placeholder="John Doe" className="bg-background" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Email Address</label>
                    <Input type="email" {...form.register("email")} placeholder="john@example.com" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Phone Number</label>
                    <Input {...form.register("phone")} placeholder="+1 234 567 8900" className="bg-background" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Message / Requirements</label>
                  <Textarea {...form.register("message")} placeholder="Tell us about your expected volumes and target markets..." className="bg-background min-h-[120px]" />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-6 text-lg font-bold">
                  Send Enquiry
                </Button>
              </form>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
