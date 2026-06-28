import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChefHat, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const recipes = [
  {
    name: "Classic Chicken Curry",
    time: "45 mins",
    difficulty: "Medium",
    masala: "Chicken Masala",
    ingredients: ["500g Chicken", "2 Onions, chopped", "2 Tomatoes, pureed", "3 tbsp Bhavani's Chicken Masala", "Ginger garlic paste"],
    steps: [
      "Marinate chicken with turmeric and salt for 15 mins.",
      "Sauté onions until golden, add ginger-garlic paste and tomato puree.",
      "Add Bhavani's Chicken Masala and cook until oil separates.",
      "Add chicken, water, and simmer until tender. Garnish with coriander."
    ]
  },
  {
    name: "Authentic Madras Sambar",
    time: "30 mins",
    difficulty: "Easy",
    masala: "Sambar Powder",
    ingredients: ["1 cup Toor Dal", "Mixed vegetables (carrot, drumstick)", "Tamarind extract", "2 tbsp Bhavani's Sambar Powder", "Mustard seeds, curry leaves"],
    steps: [
      "Pressure cook the dal until soft and mash it well.",
      "Boil vegetables in tamarind water with salt.",
      "Add Bhavani's Sambar Powder and the mashed dal. Simmer for 10 mins.",
      "Temper mustard seeds and curry leaves in ghee, pour over Sambar."
    ]
  },
  {
    name: "Spicy Pepper Rasam",
    time: "15 mins",
    difficulty: "Easy",
    masala: "Rasam Powder",
    ingredients: ["Tomato juice", "Tamarind extract", "2 tbsp Bhavani's Rasam Powder", "Garlic cloves, crushed", "Coriander leaves"],
    steps: [
      "Mix tomato juice, tamarind extract, and salt in a pot.",
      "Add crushed garlic and Bhavani's Rasam Powder.",
      "Bring to a gentle boil (do not overboil).",
      "Temper with mustard and cumin, garnish with fresh coriander."
    ]
  }
];

export function RecipesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="recipes" className="py-24 bg-background overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Cook with Bhavani's</h2>
              <p className="text-lg text-muted-foreground mb-10">
                Unlock the secrets of traditional Indian cooking. Our masalas do the heavy lifting, you take the credit.
              </p>
            </motion.div>

            <div className="space-y-4">
              {recipes.map((recipe, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel border rounded-2xl overflow-hidden"
                >
                  <button 
                    onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                    className="w-full text-left p-6 flex items-center justify-between hover:bg-card/50 transition-colors"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{recipe.name}</h3>
                      <div className="flex gap-4 text-sm text-muted-foreground font-medium">
                        <span className="flex items-center gap-1"><Clock size={16}/> {recipe.time}</span>
                        <span className="flex items-center gap-1"><ChefHat size={16}/> {recipe.difficulty}</span>
                        <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs">Uses {recipe.masala}</span>
                      </div>
                    </div>
                    <ChevronDown size={24} className={`text-muted-foreground transition-transform duration-300 ${expandedIndex === idx ? "rotate-180" : ""}`} />
                  </button>
                  
                  <AnimatePresence>
                    {expandedIndex === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-6"
                      >
                        <div className="pt-4 border-t border-border/50 grid sm:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-bold text-foreground mb-2">Ingredients</h4>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 pl-4">
                              {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold text-foreground mb-2">Steps</h4>
                            <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-2 pl-4">
                              {recipe.steps.map((step, i) => <li key={i}>{step}</li>)}
                            </ol>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[600px] rounded-3xl overflow-hidden shadow-2xl lg:sticky lg:top-32"
          >
            <img 
              src="/meal-spread.png" 
              alt="Authentic South Indian Meal" 
              className="w-full h-full object-cover"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
