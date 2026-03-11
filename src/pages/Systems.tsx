import React from 'react';
import { motion } from 'motion/react';
import { HEALING_SYSTEMS } from '../constants';
import SystemCard from '../components/SystemCard';

export default function Systems() {
  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl mb-6"
          >
            Healing <span className="text-eden-gold italic">Systems</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-eden-green/70"
          >
            Our systems are curated protocols that combine wildcrafted herbs, dietary guidance, and traditional wisdom to address specific wellness goals.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HEALING_SYSTEMS.map((system, index) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <SystemCard system={system} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
