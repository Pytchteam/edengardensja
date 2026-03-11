import React from 'react';
import Quiz from '../components/Quiz';
import { motion } from 'motion/react';

export default function QuizPage() {
  return (
    <div className="pt-40 pb-20 px-6 min-h-screen bg-eden-green/5">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl mb-6"
        >
          Find Your <span className="text-eden-gold italic">Herbal Path</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-eden-green/70"
        >
          Answer a few questions to receive a personalized wellness recommendation from our Caribbean heritage library.
        </motion.p>
      </div>
      
      <Quiz />
      
      <div className="max-w-2xl mx-auto mt-20 p-6 border-t border-eden-green/10 text-center">
        <p className="text-sm text-eden-green/40 italic">
          Disclaimer: Our recommendations are for wellness guidance and traditional herbal support only. They are not intended to diagnose, treat, or cure any disease.
        </p>
      </div>
    </div>
  );
}
