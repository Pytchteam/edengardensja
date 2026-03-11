import React from 'react';
import { motion } from 'motion/react';
import { HEALING_SYSTEMS, HERB_LIBRARY, MEDICINAL_SPICES } from '../constants';
import { Search, MapPin, Sparkles, Beaker } from 'lucide-react';

export default function Library() {
  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl mb-6"
            >
              Herb & Spice <span className="text-eden-gold italic">Library</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-eden-green/70"
            >
              Explore the potent botanicals of the Caribbean. Each entry includes traditional uses, scientific classification, and sourcing origins.
            </motion.p>
          </div>
          
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-eden-green/40 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search herbs (e.g. Sea Moss)" 
              className="w-full pl-12 pr-6 py-4 rounded-2xl border-2 border-eden-green/10 focus:border-eden-gold outline-none transition-all bg-white"
            />
          </div>
        </div>

        {/* Spices Section */}
        <div className="mb-20">
          <h2 className="text-3xl mb-8 flex items-center gap-3">
            <Beaker className="text-eden-gold" />
            Medicinal Spices
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {MEDICINAL_SPICES.map((spice, i) => (
              <div key={i} className="glass-card p-6 rounded-3xl text-center hover:border-eden-gold transition-colors cursor-default">
                <div className="font-bold text-eden-green mb-2">{spice.name}</div>
                <div className="text-xs text-eden-green/50">{spice.benefit}</div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-3xl mb-8 flex items-center gap-3">
          <Sparkles className="text-eden-gold" />
          Jamaican Healing Herbs
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {HERB_LIBRARY.map((herb, index) => (
            <motion.div
              key={herb.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-[40px] p-8 flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="w-48 h-48 rounded-3xl overflow-hidden shrink-0">
                <img 
                  src={herb.image} 
                  alt={herb.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 text-eden-gold text-sm font-bold uppercase tracking-widest mb-2">
                  <MapPin className="w-4 h-4" />
                  {herb.origin}
                </div>
                <h3 className="text-3xl mb-1">{herb.name}</h3>
                <p className="text-sm italic text-eden-green/40 mb-4">{herb.scientificName}</p>
                <p className="text-eden-green/70 mb-6">{herb.description}</p>
                <div className="flex flex-wrap gap-2">
                  {herb.benefits.map(benefit => (
                    <span key={benefit} className="bg-eden-green/5 text-eden-green px-3 py-1 rounded-full text-xs font-medium">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
