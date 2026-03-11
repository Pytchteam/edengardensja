import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, MessageSquare, ShieldCheck, Clock, UserCheck } from 'lucide-react';

export default function Consultation() {
  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl mb-6"
          >
            Book Your <span className="text-eden-gold italic">Consultation</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-eden-green/70"
          >
            Get personalized guidance from our certified herb specialists and herbal doctors. Choose the path that fits your needs.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Free Call */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-[48px] p-12 border-2 border-transparent hover:border-eden-gold/20 transition-all"
          >
            <div className="bg-eden-green/5 text-eden-green w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-4xl mb-4">Product Specialist Call</h3>
            <div className="flex items-center gap-4 text-eden-gold font-bold mb-6">
              <span className="text-2xl">FREE</span>
              <span className="w-1 h-1 bg-eden-gold rounded-full" />
              <span>15 Minutes</span>
            </div>
            <p className="text-eden-green/60 mb-10 leading-relaxed">
              Perfect for those new to herbal healing. We'll help you identify the right product bundle or system for your current wellness goals.
            </p>
            <ul className="space-y-4 mb-12">
              {[
                "Identify your primary health concern",
                "Receive product recommendations",
                "Learn how to use our systems",
                "Quick response to simple questions"
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                  <ShieldCheck className="w-5 h-5 text-eden-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-primary w-full py-5 rounded-3xl text-lg">Book Free Call</button>
          </motion.div>

          {/* Paid Consultation */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-eden-green-dark rounded-[48px] p-12 text-eden-cream"
          >
            <div className="bg-eden-gold text-eden-green-dark w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <UserCheck className="w-8 h-8" />
            </div>
            <h3 className="text-4xl mb-4">Herbal Doctor Consultation</h3>
            <div className="flex items-center gap-4 text-eden-gold font-bold mb-6">
              <span className="text-2xl">$120.00</span>
              <span className="w-1 h-1 bg-eden-gold rounded-full" />
              <span>45 Minutes</span>
            </div>
            <p className="text-eden-cream/60 mb-10 leading-relaxed">
              An in-depth clinical assessment for complex or chronic issues. Receive a personalized natural remedy prescription and lifestyle protocol.
            </p>
            <ul className="space-y-4 mb-12">
              {[
                "Comprehensive health history review",
                "Personalized herbal prescriptions",
                "Detailed diet and exercise plans",
                "Guided transition from chemical meds",
                "Safe dosage instructions"
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                  <ShieldCheck className="w-5 h-5 text-eden-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="btn-primary bg-eden-gold text-eden-green-dark hover:bg-white w-full py-5 rounded-3xl text-lg">Book Advanced Consultation</button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
