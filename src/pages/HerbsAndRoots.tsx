import React from 'react';
import { motion } from 'motion/react';
import { INDIVIDUAL_HERBS, ROOT_TONICS } from '../constants';
import { ShoppingBag, ArrowRight, Leaf } from 'lucide-react';

export default function HerbsAndRoots() {
  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl mb-6"
          >
            Herbs & <span className="text-eden-gold italic">Roots</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-eden-green/70"
          >
            Traditional Jamaican healing herbs and potent root extracts. Sourced from the heart of the Caribbean.
          </motion.p>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl mb-8 flex items-center gap-3">
            <Leaf className="text-eden-gold" />
            Individual Herbs
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDIVIDUAL_HERBS.map((herb, i) => (
              <motion.div 
                key={herb.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-[32px] p-6 flex gap-6 items-center"
              >
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                  <img src={herb.image} alt={herb.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold mb-1">{herb.name}</h3>
                  <p className="text-sm text-eden-green/60 mb-2">{herb.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-eden-green">{herb.price}</span>
                    <button className="text-eden-gold hover:text-eden-green transition-colors">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl mb-8 flex items-center gap-3">
            <Leaf className="text-eden-gold" />
            Root Tonics & Extracts
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOT_TONICS.map((tonic, i) => (
              <motion.div 
                key={tonic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-[32px] p-8 flex flex-col"
              >
                <div className="aspect-video rounded-2xl overflow-hidden mb-6">
                  <img src={tonic.image} alt={tonic.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{tonic.name}</h3>
                <p className="text-eden-green/60 mb-6 flex-grow">{tonic.description}</p>
                <div className="flex items-center justify-between pt-6 border-t border-eden-green/5">
                  <span className="text-xl font-bold text-eden-green">{tonic.price}</span>
                  <button className="btn-primary py-2 px-6 text-sm flex items-center gap-2">
                    Add to Cart
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
