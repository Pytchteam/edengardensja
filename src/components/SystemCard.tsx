import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { HealingSystem } from '../types';

export default function SystemCard({ system }: { system: HealingSystem }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-card rounded-3xl overflow-hidden flex flex-col h-full"
    >
      <div className="h-64 overflow-hidden relative">
        <img 
          src={system.image} 
          alt={system.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-eden-gold text-eden-cream px-4 py-1 rounded-full text-sm font-bold shadow-lg">
          {system.price}
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl mb-2">{system.name}</h3>
        <p className="text-eden-gold font-medium mb-4 italic">{system.tagline}</p>
        <p className="text-eden-green/80 mb-6 line-clamp-3">{system.description}</p>
        
        <div className="space-y-2 mb-8 flex-grow">
          {system.supports.slice(0, 3).map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-eden-green">
              <Check className="w-4 h-4 text-eden-gold" />
              {item}
            </div>
          ))}
        </div>
        
        <button className="w-full btn-secondary flex items-center justify-center gap-2 group">
          Explore System
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
