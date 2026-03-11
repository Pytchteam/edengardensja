export interface HealingSystem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  supports: string[];
  includes: string[];
  howToUse: string;
  bestFor: string;
  image: string;
  price: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    value: string;
    escalate?: boolean;
  }[];
}

export interface Herb {
  id: string;
  name: string;
  scientificName: string;
  origin: string;
  benefits: string[];
  description: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'herb' | 'tonic' | 'juice' | 'system' | 'spice';
  price: string;
  description: string;
  image: string;
  benefits?: string[];
}
