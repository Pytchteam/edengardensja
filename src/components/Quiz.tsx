import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, AlertCircle, CheckCircle2, Calendar, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QUIZ_QUESTIONS, HEALING_SYSTEMS } from '../constants';

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isEscalated, setIsEscalated] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[step];

  const handleOptionSelect = (value: string, escalate?: boolean) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
    
    if (escalate) {
      setIsEscalated(true);
    }

    if (step < QUIZ_QUESTIONS.length - 1 && !escalate) {
      setStep(step + 1);
    } else {
      setIsComplete(true);
    }
  };

  if (isEscalated) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto p-8 glass-card rounded-3xl text-center"
      >
        <AlertCircle className="w-16 h-16 text-amber-600 mx-auto mb-6" />
        <h2 className="text-3xl mb-4">Professional Guidance Required</h2>
        <p className="text-eden-green/80 mb-8 text-lg">
          Based on your safety profile, we recommend a direct consultation with our Advanced Wellness Specialist before starting any new herbal protocol.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary flex items-center justify-center gap-2">
            <Calendar className="w-5 h-5" />
            Book Specialist Call
          </button>
          <button onClick={() => { setStep(0); setIsEscalated(false); setIsComplete(false); }} className="btn-secondary">
            Start Over
          </button>
        </div>
      </motion.div>
    );
  }

  if (isComplete) {
    const recommendation = HEALING_SYSTEMS.find(s => s.id.includes(answers.concern)) || HEALING_SYSTEMS[0];
    
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto p-8 glass-card rounded-3xl text-center"
      >
        <CheckCircle2 className="w-16 h-16 text-eden-green mx-auto mb-6" />
        <h2 className="text-3xl mb-4">Your Path is Ready</h2>
        <p className="text-eden-green/80 mb-8 text-lg">
          Based on your profile, we recommend starting with the <strong>{recommendation.name}</strong>.
        </p>
        
        <div className="bg-eden-cream/50 p-6 rounded-2xl mb-8 text-left border border-eden-green/5">
          <h4 className="font-bold mb-2 text-eden-green">Why this system?</h4>
          <p className="text-sm text-eden-green/70">{recommendation.description}</p>
        </div>

        <div className="flex flex-col gap-4">
          <Link to={`/systems`} className="btn-primary">View My Recommended System</Link>
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-eden-green/10"></div></div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest text-eden-green/30"><span className="bg-white px-4">Or get expert confirmation</span></div>
          </div>
          <button className="btn-secondary flex items-center justify-center gap-2">
            <Phone className="w-5 h-5" />
            Book Free 15-Min Specialist Call
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 flex justify-between items-center text-sm font-medium text-eden-green/60">
        <span>Step {step + 1} of {QUIZ_QUESTIONS.length}</span>
        <div className="w-48 h-1 bg-eden-green/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-eden-gold"
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="glass-card p-8 rounded-3xl"
        >
          <h2 className="text-3xl mb-8 leading-tight">{currentQuestion.question}</h2>
          <div className="grid gap-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleOptionSelect(option.value, option.escalate)}
                className="w-full text-left p-6 rounded-2xl border-2 border-transparent bg-eden-cream/50 hover:border-eden-gold hover:bg-white transition-all group flex justify-between items-center"
              >
                <span className="text-lg font-medium text-eden-green-dark group-hover:text-eden-gold transition-colors">
                  {option.label}
                </span>
                <ChevronRight className="w-5 h-5 text-eden-green/20 group-hover:text-eden-gold group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
          
          {step > 0 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="mt-8 flex items-center gap-2 text-eden-green/60 hover:text-eden-green transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
