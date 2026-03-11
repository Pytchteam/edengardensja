import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Globe, Sparkles, Phone, MessageSquare, Play, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HEALING_SYSTEMS } from '../constants';
import SystemCard from '../components/SystemCard';

export default function Home() {
  return (
    <div className="pb-20">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Video Overlay */}
        <div className="absolute inset-0 bg-eden-green-dark/60 z-10" />
        
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-a-person-walking-in-a-forest-34404-large.mp4" type="video/mp4" />
          <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1920" alt="Jamaican Nature" className="w-full h-full object-cover" />
        </video>

        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-eden-gold/20 backdrop-blur-md border border-eden-gold/30 px-4 py-2 rounded-full text-eden-gold font-medium text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              Talk to a Herbal Product Specialist Today – Free Guidance
            </div>
            <h1 className="text-6xl md:text-8xl mb-8 leading-[0.85] tracking-tighter text-eden-cream font-display">
              Start Your <span className="italic text-eden-gold">Natural Healing</span> Journey Today.
            </h1>
            <p className="text-xl text-eden-cream/80 mb-10 max-w-xl leading-relaxed">
              Discover Caribbean herbs, roots, and natural remedies guided by experienced specialists. We don't just sell products; we provide complete healing systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/consultation" className="btn-primary flex items-center justify-center gap-3 group">
                <MessageSquare className="w-5 h-5" />
                Book Your Free Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/shop" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                Explore Shop
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-eden-cream/50"
        >
          <div className="w-6 h-10 border-2 border-eden-cream/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-eden-gold rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* How It Works - The Guided Path */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl mb-6">Your Path to <span className="text-eden-gold">Healing</span></h2>
            <p className="text-xl text-eden-green/60 max-w-2xl mx-auto">We've simplified the journey from guesswork to guided natural wellness.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Identify the Problem',
                desc: 'Complete our "Find Your Path" quiz to help us understand your specific wellness needs and goals.',
                icon: <Sparkles className="w-8 h-8" />
              },
              {
                step: '02',
                title: 'Free Specialist Call',
                desc: 'Book a free 15-minute call with a Product Specialist to receive a personalized solution recommendation.',
                icon: <Phone className="w-8 h-8" />
              },
              {
                step: '03',
                title: 'Start Your System',
                desc: 'Receive your curated bundle of herbs, extracts, and guides to begin your transformation.',
                icon: <CheckCircle className="w-8 h-8" />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative p-8 rounded-[40px] bg-eden-cream/30 border border-eden-green/5"
              >
                <div className="text-6xl font-display text-eden-gold/20 absolute top-6 right-8">{item.step}</div>
                <div className="bg-eden-green text-eden-gold w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                  {item.icon}
                </div>
                <h4 className="text-2xl mb-4">{item.title}</h4>
                <p className="text-eden-green/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem -> Solution Journeys */}
      <section className="py-32 px-6 bg-eden-cream/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl mb-6">Targeted <span className="text-eden-gold italic">Solutions</span></h2>
              <p className="text-lg text-eden-green/70">Move from browsing products to choosing the right path for your specific situation.</p>
            </div>
            <Link to="/systems" className="btn-secondary">View All Systems</Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HEALING_SYSTEMS.slice(0, 3).map((system) => (
              <div key={system.id}>
                <SystemCard system={system} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Heritage Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto glass-card rounded-[60px] p-12 lg:p-24 overflow-hidden relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <div className="inline-block bg-eden-gold/10 text-eden-gold px-4 py-1 rounded-full text-sm font-bold mb-6">OUR HERITAGE</div>
              <h2 className="text-5xl mb-8 leading-tight">Revolutionizing Wellness with <span className="italic text-eden-gold">Ancient Roots</span></h2>
              <p className="text-lg text-eden-green/70 mb-10 leading-relaxed">
                Eden Gardens JA isn't just a store—it's a guided natural healing ecosystem. We source high-quality herbs like Chaney Root, Vervine, and Dog Blood directly from the heart of the Caribbean to provide you with solutions that are proven to work.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-eden-green/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-eden-green" />
                  </div>
                  <span className="font-medium">Certified Specialists</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-eden-green/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-eden-green" />
                  </div>
                  <span className="font-medium">Wildcrafted Purity</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-eden-green/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-eden-green" />
                  </div>
                  <span className="font-medium">Fast-Acting Solutions</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-eden-green/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-eden-green" />
                  </div>
                  <span className="font-medium">Ethical Sourcing</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-square shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000" 
                  alt="Jamaican Landscape" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-eden-green p-8 rounded-3xl text-eden-cream max-w-xs shadow-xl">
                <p className="text-sm italic opacity-80 mb-4">"We strive to make a positive impact on individuals' lives while building a successful and ethical business."</p>
                <div className="font-bold">Eden Gardens JA Team</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-eden-green-dark text-eden-cream">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl mb-16">Healing <span className="text-eden-gold">Journeys</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "The Skin Healing System cleared my breakouts in just 14 days. I've never felt more confident.",
                author: "Sarah J.",
                location: "Kingston, JA"
              },
              {
                text: "The Energy & Vitality System is a game changer. No more afternoon crashes during my long shifts.",
                author: "Marcus T.",
                location: "Miami, FL"
              },
              {
                text: "I was skeptical about natural remedies until I spoke with their specialist. The guidance was life-changing.",
                author: "Elena R.",
                location: "London, UK"
              }
            ].map((t, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-white/5 border border-white/10 text-left">
                <p className="text-xl mb-8 leading-relaxed italic">"{t.text}"</p>
                <div>
                  <div className="font-bold text-eden-gold">{t.author}</div>
                  <div className="text-sm opacity-50">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
