import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight, Calendar, Utensils, Activity, Droplets } from 'lucide-react';

export default function Programs() {
  const programs = [
    {
      title: "30-Day Full Body Detox",
      desc: "A complete reset for your internal systems using traditional Jamaican roots and a structured juice schedule.",
      features: ["Custom Herbal Regimen", "Daily Juice Schedule", "Anti-inflammatory Diet Plan", "Weekly Specialist Check-in"],
      icon: <Droplets className="w-8 h-8" />,
      price: "$249"
    },
    {
      title: "Hair Growth Mastery",
      desc: "Address thinning and slow growth from both nutritional and topical angles with our heritage protocol.",
      features: ["Mineral-Rich Root Teas", "Topical Follicle Stimulants", "Hair Nutrition Guide", "Scalp Massage Routine"],
      icon: <Activity className="w-8 h-8" />,
      price: "$199"
    },
    {
      title: "Metabolic Vitality Plan",
      desc: "Boost energy and balance blood sugar through Caribbean medicinal spices and tailored exercise.",
      features: ["Spice-Infused Meal Prep", "Low-Impact Exercise Guide", "Energy-Boosting Tonics", "Glucose Monitoring Support"],
      icon: <Utensils className="w-8 h-8" />,
      price: "$179"
    }
  ];

  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl mb-6"
          >
            Wellness <span className="text-eden-gold italic">Programs</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-eden-green/70"
          >
            Beyond products, we provide structured lifestyle transformations. Our programs combine herbs, nutrition, and movement for long-term healing.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-[40px] p-10 flex flex-col h-full"
            >
              <div className="bg-eden-green text-eden-gold w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                {program.icon}
              </div>
              <h3 className="text-3xl mb-4">{program.title}</h3>
              <p className="text-eden-green/60 mb-8 flex-grow">{program.desc}</p>
              
              <div className="space-y-4 mb-10">
                {program.features.map(f => (
                  <div key={f} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle className="w-5 h-5 text-eden-gold" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-eden-green/5 flex items-center justify-between">
                <div className="text-2xl font-display font-bold">{program.price}</div>
                <button className="btn-primary py-3 px-6 text-sm flex items-center gap-2">
                  Enroll Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subscription Box Mention */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 bg-eden-green-dark rounded-[60px] p-12 lg:p-24 text-eden-cream relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <Leaf className="w-full h-full rotate-45" />
          </div>
          
          <div className="max-w-2xl relative z-10">
            <div className="inline-block bg-eden-gold text-eden-green-dark px-4 py-1 rounded-full text-sm font-bold mb-6">NEW: MONTHLY SUBSCRIPTION</div>
            <h2 className="text-5xl mb-8">The Eden <span className="text-eden-gold">Wellness Box</span></h2>
            <p className="text-xl text-eden-cream/70 mb-10">
              Never run out of your essential roots. Receive a curated monthly box of herbs, tea blends, recipes, and wellness guides delivered from Jamaica to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary bg-eden-gold text-eden-green-dark hover:bg-white">Join the Waitlist</button>
              <button className="text-eden-gold font-bold flex items-center gap-2">Learn More <ArrowRight className="w-5 h-5" /></button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

import { Leaf } from 'lucide-react';
