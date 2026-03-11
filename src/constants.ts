import { HealingSystem, QuizQuestion, Herb, Product } from './types';

export const HEALING_SYSTEMS: HealingSystem[] = [
  {
    id: 'detox-blood',
    name: 'Detox & Blood Cleanse System',
    tagline: 'Purify your internal ecosystem from the root.',
    description: 'A comprehensive 21-day protocol designed to support the body\'s natural filtration systems using wildcrafted Jamaican roots.',
    supports: ['Liver Function', 'Blood Purification', 'Skin Clarity'],
    includes: ['Cerasee Extract', 'Guinea Hen Weed Tea', 'Vervine Blend', 'Detox Juice Schedule', '14-Day Detox Guide'],
    howToUse: 'Steep 1 tsp of Guinea Hen Weed for 10 mins daily; take 2ml Cerasee extract in AM.',
    bestFor: 'Individuals feeling sluggish, experiencing skin breakouts, or seeking a seasonal reset.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    price: '$89.00'
  },
  {
    id: 'energy-vitality',
    name: 'Energy & Vitality System',
    tagline: 'Sustained power without the crash.',
    description: 'Harness the power of Jamaican Sea Moss and adaptogenic roots to fuel your daily performance.',
    supports: ['Metabolic Rate', 'Mental Clarity', 'Physical Stamina'],
    includes: ['Chaney Root Extract', 'Sarsaparilla Tonic', 'Gold Sea Moss Gel', 'Vitality Meal Plan'],
    howToUse: 'Add 2 tbsp Sea Moss to morning smoothie; 1oz Chaney Root tonic daily.',
    bestFor: 'Busy professionals and athletes needing consistent, natural energy.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    price: '$95.00'
  },
  {
    id: 'hair-growth',
    name: 'Herbal Hair Growth System',
    tagline: 'Nourish your crown from the inside out.',
    description: 'A synergistic blend of mineral-rich roots and topical extracts to support follicular health and hair density.',
    supports: ['Follicle Strength', 'Scalp Circulation', 'Mineral Density'],
    includes: ['Chaney Root', 'Sarsaparilla', 'Irish Moss', 'Herbal Scalp Oil', 'Hair Nutrition Guide'],
    howToUse: 'Daily root tea infusion; apply scalp oil 3x weekly.',
    bestFor: 'Those experiencing thinning, slow growth, or wanting to improve hair quality.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    price: '$110.00'
  },
  {
    id: 'gut-balance',
    name: 'Gut Health System',
    tagline: 'Restore harmony to your second brain.',
    description: 'Soothe inflammation and promote healthy microbial diversity with traditional Caribbean digestive supports.',
    supports: ['Digestive Comfort', 'Nutrient Absorption', 'Immune Defense'],
    includes: ['Ginger & Peppermint Blend', 'Fennel Seeds', 'Aloe Vera Concentrate', 'Gut Health Protocol'],
    howToUse: '2oz Aloe Vera on empty stomach; Ginger tea after largest meal.',
    bestFor: 'Those dealing with bloating, irregular digestion, or post-antibiotic recovery.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    price: '$68.00'
  },
  {
    id: 'immune-defense',
    name: 'Immune Defense System',
    tagline: 'Fortify your natural barriers.',
    description: 'A potent combination of vitamin-rich leaves and anti-inflammatory spices to keep your defenses sharp.',
    supports: ['Immune Response', 'Respiratory Health', 'Inflammation Control'],
    includes: ['Moringa Powder', 'Ginger & Turmeric Blend', 'Herbal Tea Blend', 'Immune Diet Guide'],
    howToUse: '1 tsp Moringa in water daily; Turmeric tea at night.',
    bestFor: 'Seasonal support or those with high-stress lifestyles.',
    image: 'https://images.unsplash.com/photo-1563483783225-fd5326207559?auto=format&fit=crop&q=80&w=800',
    price: '$79.00'
  },
  {
    id: 'skin-healing',
    name: 'Skin Healing System',
    tagline: 'Glow from the inside out.',
    description: 'Target inflammatory skin conditions by purifying the blood and supporting liver detoxification with traditional Jamaican bitters.',
    supports: ['Skin Clarity', 'Inflammation Reduction', 'Blood Purification'],
    includes: ['Cerasee', 'Sarsaparilla', 'Aloe Vera Concentrate', 'Skin Nutrition Guide'],
    howToUse: 'Daily Cerasee tea; Aloe Vera topical and internal protocol.',
    bestFor: 'Those dealing with acne, eczema, or dull skin seeking a natural reset.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800',
    price: '$85.00'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'concern',
    question: 'What is your primary wellness focus right now?',
    options: [
      { label: 'Deep Internal Cleansing / Detox', value: 'detox' },
      { label: 'Energy, Focus & Vitality', value: 'energy' },
      { label: 'Hair Growth & Scalp Health', value: 'hair' },
      { label: 'Digestive & Gut Harmony', value: 'gut' },
      { label: 'Immune System Strength', value: 'immune' },
      { label: 'Skin Clarity & Healing', value: 'skin' }
    ]
  },
  {
    id: 'duration',
    question: 'How long has this been a concern for you?',
    options: [
      { label: 'Just recently (under 1 month)', value: 'new' },
      { label: 'Consistently (1-6 months)', value: 'mid' },
      { label: 'Long-term (over 6 months)', value: 'long' }
    ]
  },
  {
    id: 'lifestyle',
    question: 'How would you describe your current stress levels?',
    options: [
      { label: 'Low - I feel balanced', value: 'low' },
      { label: 'Moderate - Busy but managing', value: 'mid' },
      { label: 'High - Constantly overwhelmed', value: 'high' }
    ]
  },
  {
    id: 'diet',
    question: 'How is your daily nutrition?',
    options: [
      { label: 'Mostly whole foods & plants', value: 'good' },
      { label: 'Balanced but inconsistent', value: 'mid' },
      { label: 'High in processed foods/sugar', value: 'poor' }
    ]
  },
  {
    id: 'safety',
    question: 'Safety Check: Are you pregnant, nursing, or on prescription blood thinners?',
    options: [
      { label: 'Yes', value: 'yes', escalate: true },
      { label: 'No', value: 'no' }
    ]
  }
];

export const HERB_LIBRARY: Herb[] = [
  {
    id: 'seamoss',
    name: 'Jamaican Gold Sea Moss',
    scientificName: 'Gracilaria',
    origin: 'St. Thomas Coast, Jamaica',
    benefits: ['92/102 Essential Minerals', 'Thyroid Support', 'Mucus Removal'],
    description: 'A nutrient-dense seaweed wildcrafted from the pristine waters of Jamaica.',
    image: 'https://images.unsplash.com/photo-1628559819373-e7bad71c503b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'chaney-root',
    name: 'Chaney Root',
    scientificName: 'Smilax balbisiana',
    origin: 'Cockpit Country, Jamaica',
    benefits: ['Iron & Blood Support', 'Physical Stamina', 'Skin Health'],
    description: 'Traditionally used as a potent blood tonic and aphrodisiac in Caribbean culture.',
    image: 'https://picsum.photos/seed/chaney/400/400'
  },
  {
    id: 'vervine',
    name: 'Vervine (Blue Porterweed)',
    scientificName: 'Stachytarpheta jamaicensis',
    origin: 'Clarendon, Jamaica',
    benefits: ['Nervous System Calm', 'Digestive Aid', 'Respiratory Support'],
    description: 'A versatile herb known for its ability to soothe the nerves and the stomach.',
    image: 'https://picsum.photos/seed/vervine/400/400'
  },
  {
    id: 'dog-blood',
    name: 'Dog Blood Bush',
    scientificName: 'Rivina humilis',
    origin: 'Manchester, Jamaica',
    benefits: ['Female Reproductive Health', 'Fallopian Tube Support', 'Internal Cleansing'],
    description: 'A highly revered herb in Jamaica for supporting women\'s reproductive wellness.',
    image: 'https://picsum.photos/seed/dogblood/400/400'
  },
  {
    id: 'guinea-hen-weed',
    name: 'Guinea Hen Weed',
    scientificName: 'Petiveria alliacea',
    origin: 'St. Elizabeth, Jamaica',
    benefits: ['Immune modulation', 'Pain relief', 'Anti-viral properties'],
    description: 'A potent herb used traditionally for its broad-spectrum wellness properties.',
    image: 'https://picsum.photos/seed/guinea/400/400'
  },
  {
    id: 'cerasee',
    name: 'Cerasee',
    scientificName: 'Momordica charantia',
    origin: 'All-Island, Jamaica',
    benefits: ['Blood Sugar Support', 'Skin Detox', 'Parasite Cleanse'],
    description: 'The most famous Jamaican "bitter" herb for deep internal cleansing.',
    image: 'https://picsum.photos/seed/cerasee/400/400'
  },
  {
    id: 'moringa',
    name: 'Moringa (Miracle Leaf)',
    scientificName: 'Moringa oleifera',
    origin: 'St. Catherine, Jamaica',
    benefits: ['Multi-vitamin Source', 'Anti-inflammatory', 'Energy Boost'],
    description: 'One of the most nutrient-dense plants on earth, grown in rich Jamaican soil.',
    image: 'https://picsum.photos/seed/moringa/400/400'
  }
];

export const MEDICINAL_SPICES = [
  { name: 'Turmeric', benefit: 'Anti-inflammatory & Joint Support' },
  { name: 'Ginger', benefit: 'Digestion & Immune Defense' },
  { name: 'Cinnamon', benefit: 'Blood Sugar & Metabolism' },
  { name: 'Clove', benefit: 'Oral Health & Anti-parasitic' },
  { name: 'Nutmeg', benefit: 'Sleep Aid & Brain Health' },
  { name: 'Allspice (Pimento)', benefit: 'Digestive Comfort & Antioxidant' }
];

export const INDIVIDUAL_HERBS: Product[] = [
  { id: 'h1', name: 'Vervine', category: 'herb', price: '$15.00', description: 'Nervous system calm and respiratory support.', image: 'https://picsum.photos/seed/vervine/400/400' },
  { id: 'h2', name: 'Cerasee', category: 'herb', price: '$12.00', description: 'Deep internal cleansing and blood sugar support.', image: 'https://picsum.photos/seed/cerasee/400/400' },
  { id: 'h3', name: 'Dog Blood Bush', category: 'herb', price: '$18.00', description: 'Female reproductive health and internal cleansing.', image: 'https://picsum.photos/seed/dogblood/400/400' },
  { id: 'h4', name: 'Guinea Hen Weed', category: 'herb', price: '$20.00', description: 'Immune modulation and pain relief.', image: 'https://picsum.photos/seed/guinea/400/400' },
  { id: 'h5', name: 'Soursop Leaf', category: 'herb', price: '$14.00', description: 'Calming and immune support.', image: 'https://picsum.photos/seed/soursop/400/400' },
  { id: 'h6', name: 'Chaney Root', category: 'herb', price: '$22.00', description: 'Iron and blood support, physical stamina.', image: 'https://picsum.photos/seed/chaney/400/400' },
  { id: 'h7', name: 'Lemongrass', category: 'herb', price: '$10.00', description: 'Digestive aid and refreshing tea.', image: 'https://picsum.photos/seed/lemongrass/400/400' },
  { id: 'h8', name: 'Fever Grass', category: 'herb', price: '$10.00', description: 'Traditional remedy for cooling the body.', image: 'https://picsum.photos/seed/fevergrass/400/400' },
  { id: 'h9', name: 'Noni Leaf', category: 'herb', price: '$16.00', description: 'Anti-inflammatory and skin health.', image: 'https://picsum.photos/seed/noni/400/400' },
];

export const ROOT_TONICS: Product[] = [
  { id: 't1', name: 'Chaney Root Extract', category: 'tonic', price: '$35.00', description: 'Concentrated blood tonic for vitality.', image: 'https://picsum.photos/seed/chaneytonic/400/400' },
  { id: 't2', name: 'Sarsaparilla Root Tonic', category: 'tonic', price: '$38.00', description: 'Mineral-rich tonic for overall health.', image: 'https://picsum.photos/seed/sarsaparilla/400/400' },
  { id: 't3', name: 'Herbal Bitters', category: 'tonic', price: '$30.00', description: 'Traditional digestive and detox bitters.', image: 'https://picsum.photos/seed/bitters/400/400' },
  { id: 't4', name: 'Liver Cleanse Tonic', category: 'tonic', price: '$42.00', description: 'Targeted support for liver detoxification.', image: 'https://picsum.photos/seed/livertonic/400/400' },
];

export const JUICE_BLENDS: Product[] = [
  { id: 'j1', name: 'Detox Cleanse Juice', category: 'juice', price: '$12.00', description: 'Refreshing and purifying green blend.', image: 'https://picsum.photos/seed/detoxjuice/400/400' },
  { id: 'j2', name: 'Iron Boost Juice', category: 'juice', price: '$14.00', description: 'Rich in iron and essential minerals.', image: 'https://picsum.photos/seed/ironjuice/400/400' },
  { id: 'j3', name: 'Immune Juice', category: 'juice', price: '$13.00', description: 'Vitamin-packed defense booster.', image: 'https://picsum.photos/seed/immunejuice/400/400' },
  { id: 'j4', name: 'Liver Support Juice', category: 'juice', price: '$15.00', description: 'Nutrient-dense support for liver health.', image: 'https://picsum.photos/seed/liverjuice/400/400' },
];

export const ALL_PRODUCTS: Product[] = [
  ...INDIVIDUAL_HERBS,
  ...ROOT_TONICS,
  ...JUICE_BLENDS
];
