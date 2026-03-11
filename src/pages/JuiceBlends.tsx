import React from 'react';
import { motion } from 'motion/react';
import { JUICE_BLENDS } from '../constants';
import { ShoppingBag, Droplets, ArrowRight } from 'lucide-react';

export default function JuiceBlends() {
  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl mb-6"
          >
            Juice <span className="text-eden-gold italic">Blends</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-eden-green/70"
          >
            Nutrient-rich juice blends designed to support your health goals. Freshly prepared with Caribbean botanicals.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {JUICE_BLENDS.map((juice, i) => (
            <motion.div 
              key={juice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-[40px] p-8 flex flex-col text-center"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-8 border-4 border-eden-gold/20">
                <img src={juice.image} alt={juice.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{juice.name}</h3>
              <p className="text-sm text-eden-green/60 mb-8 flex-grow">{juice.description}</p>
              <div className="text-2xl font-display font-bold text-eden-green mb-6">{juice.price}</div>
              <button className="btn-primary w-full py-3 rounded-2xl flex items-center justify-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Order Now
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 glass-card rounded-[60px] p-12 lg:p-24 flex flex-col lg:flex-row items-center gap-16"
        >
          <div className="lg:w-1/2">
            <h2 className="text-5xl mb-8">Custom <span className="text-eden-gold italic">Juice Cleanses</span></h2>
            <p className="text-lg text-eden-green/70 mb-10 leading-relaxed">
              Looking for a more personalized approach? Our specialists can design a custom juice cleanse protocol tailored to your specific health needs and detox goals.
            </p>
            <button className="btn-secondary flex items-center gap-2">
              Book a Free Guidance Call
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img src="https://picsum.photos/seed/juice1/400/400" alt="Juice" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden translate-y-8">
              <img src="https://picsum.photos/seed/juice2/400/400" alt="Juice" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
