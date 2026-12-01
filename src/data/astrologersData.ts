import hanishPortrait from '../assets/images/acharya_ganesh_portrait_1791887314203.jpg';
import rohanPortrait from '../assets/images/astrologer_vivek_mishra_1796120181894.jpg';
import priyaPortrait from '../assets/images/astrologer_priya_nair_1796120182416.jpg';
import arjunPortrait from '../assets/images/astrologer_raghavendra_joshi_1796120182818.jpg';
import nehaPortrait from '../assets/images/astrologer_meera_kulkarni_1796120183077.jpg';

export type SpecialtyCategory =
  | 'All'
  | 'Match Making & Marriage'
  | 'Career & Business'
  | 'Family & Health'
  | 'Finance & Vastu';

export interface AstrologerReview {
  clientName: string;
  city: string;
  rating: number;
  comment: string;
}

export interface AstrologerProfile {
  id: string;
  name: string;
  shortName: string;
  role: string;
  mentorshipCredential: string;
  experienceYears: string;
  chartsAnalysed: string;
  rating: string;
  reviewCount: string;
  languages: string[];
  specialties: SpecialtyCategory[];
  expertiseLine: string;
  expertiseTags: string[];
  image: string;
  availability: string;
  summary: string;
  fullBio: string;
  methodologyHighlights: string[];
  sampleCase: {
    title: string;
    detail: string;
    outcome: string;
  };
  reviews: AstrologerReview[];
}

export interface ConsultationPackage {
  id: string;
  title: string;
  price: string;
  gstNote: string;
  description: string;
  badge?: string;
}

export const FOUNDER_HIGHLIGHT = {
  name: 'Hanish Bagga',
  title: 'Founder & Lead Astrologer',
  image: hanishPortrait,
  stats: [
    '17+ Years of Experience',
    'Vedic Astrology, Astro Vastu & Lal Kitab',
    '40,000+ Consultations',
    '3 Lakh+ Lives Touched',
  ],
};

export const COMMITMENT_ITEMS = [
  'Accurate Analysis',
  'Practical & Doable Remedies',
  'Privacy & Confidentiality',
  'Dedicated Support',
];

export const TRUST_PILLARS = [
  'Certified & Trained Professionals',
  'Personally Mentored by Hanish Bagga',
  'Experience in Real-Life Cases',
  'Ethical & Reliable Guidance',
  'Practical & Result-Oriented Remedies',
];

export const CONSULTATION_PACKAGES: ConsultationPackage[] = [
  {
    id: 'one-question',
    title: 'One Question',
    price: '₹750',
    gstNote: '+ GST',
    description: 'Quick guidance for a specific question or concern.',
  },
  {
    id: '30-min-session',
    title: '30-Minute Session',
    price: '₹2,500',
    gstNote: '+ GST',
    description: 'In-depth discussion and detailed guidance.',
    badge: 'Most Popular',
  },
  {
    id: '45-min-session',
    title: '45-Minute Session (2 Charts)',
    price: '₹4,500',
    gstNote: '+ GST',
    description: 'Comprehensive consultation with extended clarity and solutions.',
  },
];

export const ASTROLOGERS_LIST: AstrologerProfile[] = [
  {
    id: 'astrologer-priya',
    name: 'Astrologer Priya',
    shortName: 'Astrologer Priya',
    role: 'Vedic Astrology Specialist',
    mentorshipCredential: 'Team Astrologer · Trained by Hanish Bagga',
    experienceYears: '7+ Years of Experience',
    chartsAnalysed: '8,500+',
    rating: '4.9',
    reviewCount: '620+',
    languages: ['Hindi', 'English'],
    specialties: ['Match Making & Marriage', 'Career & Business'],
    expertiseLine: 'Match Making, Career & Relationship',
    expertiseTags: ['Match Making', 'Career Planning', 'Relationship Clarity', 'D9 Navamsha'],
    image: priyaPortrait,
    availability: 'Available Today',
    summary:
      'Known for empathetic, accurate readings in kundli matchmaking, marriage compatibility, and career growth under Hanish Bagga’s methodology.',
    fullBio:
      'Astrologer Priya has 7+ years of active consultation experience and was personally trained by Hanish Bagga in classical Parashari Jyotish and Navamsha (D9) evaluation. She helps individuals and families move beyond generic Guna Milan scores to gain clear, practical insight into relationships and career transitions.',
    methodologyHighlights: [
      'Detailed D1 Lagna and D9 Navamsha assessment for relationship longevity',
      'Clear Manglik evaluation without fear-mongering',
      'Simple, doable remedies suited to daily life',
    ],
    sampleCase: {
      title: 'Marriage Timing & Compatibility Clarification',
      detail:
        'A working professional faced repeated delays and conflicting opinions on match compatibility. Priya mapped the Venus-Jupiter Antardasha window and verified partner alignment.',
      outcome: 'Moved ahead with complete family confidence and celebrated a harmonious marriage.',
    },
    reviews: [
      {
        clientName: 'Sakshi Verma',
        city: 'Delhi',
        rating: 5,
        comment:
          'The calling team suggested Priya ji when I wanted an affordable yet detailed matchmaking session. She explained everything calmly and accurately.',
      },
      {
        clientName: 'Ankit Bansal',
        city: 'Noida',
        rating: 5,
        comment:
          'Very practical advice and simple remedies. Zero fear tactics and completely worth the consultation.',
      },
    ],
  },
  {
    id: 'astrologer-rohan',
    name: 'Astrologer Rohan',
    shortName: 'Astrologer Rohan',
    role: 'Kundli Analysis Expert',
    mentorshipCredential: 'Team Astrologer · Trained by Hanish Bagga',
    experienceYears: '6+ Years of Experience',
    chartsAnalysed: '7,200+',
    rating: '4.9',
    reviewCount: '540+',
    languages: ['Hindi', 'English'],
    specialties: ['Career & Business', 'Finance & Vastu'],
    expertiseLine: 'Career, Wealth & Business',
    expertiseTags: ['Kundli Analysis', 'Career Transitions', 'Wealth Houses', 'Business Timing'],
    image: rohanPortrait,
    availability: 'Slots Today & Tomorrow',
    summary:
      'Specialises in deep Kundli analysis, Vimshottari Dasha timing, and D10 Dashamsha evaluation for job switches, wealth creation, and startups.',
    fullBio:
      'Astrologer Rohan has analysed over 7,200+ birth charts over 6+ years of dedicated practice. Mentored directly by Hanish Bagga, he specialises in decoding career plateaus, partnership viability, and financial timing using classical Vedic rules and Lal Kitab principles.',
    methodologyHighlights: [
      'Cross-verifies 2nd, 10th, and 11th houses in D1 and D10 charts',
      'Pinpoints favourable Dasha windows before job changes or investments',
      'Provides actionable, non-expensive remedial steps',
    ],
    sampleCase: {
      title: 'Strategic Job Switch After 3-Year Stagnation',
      detail:
        'A senior engineer was unsure whether to accept a risky startup offer or wait. Rohan studied his running Rahu-Mercury period and advised waiting 8 weeks for a stronger transition.',
      outcome: 'Secured a better leadership role with strong stability and compensation growth.',
    },
    reviews: [
      {
        clientName: 'Manish Kulkarni',
        city: 'Pune',
        rating: 5,
        comment:
          'Rohan ji explained my D10 chart line by line during my 30-minute session. His timing prediction came true within two months.',
      },
      {
        clientName: 'Deepak Khanna',
        city: 'Gurgaon',
        rating: 5,
        comment:
          'Honest, sharp, and grounded. Great experience with Acharya Ganesh’s trained team.',
      },
    ],
  },
  {
    id: 'astrologer-neha',
    name: 'Astrologer Neha',
    shortName: 'Astrologer Neha',
    role: 'Family & Marriage Specialist',
    mentorshipCredential: 'Team Astrologer · Trained by Hanish Bagga',
    experienceYears: '5+ Years of Experience',
    chartsAnalysed: '6,100+',
    rating: '4.9',
    reviewCount: '480+',
    languages: ['Hindi', 'English'],
    specialties: ['Family & Health', 'Match Making & Marriage'],
    expertiseLine: 'Marriage, Family, Children & Health',
    expertiseTags: ['Family Harmony', 'Marriage Guidance', 'Children & Education', 'Health Periods'],
    image: nehaPortrait,
    availability: 'Available Today',
    summary:
      'Guides families on marital harmony, childbirth timing, children’s education, and sensitive health-related planetary transits with care.',
    fullBio:
      'Astrologer Neha brings 5+ years of compassionate, ethical Vedic consultation experience under the mentorship of Hanish Bagga. Families rely on her for calm, confidential readings on household harmony, progeny prospects, education streams, and overcoming stressful transit phases.',
    methodologyHighlights: [
      'Studies 4th, 5th, 6th, and 7th houses alongside running transits',
      'Recommends simple household and mantra remedies anyone can follow',
      'Strictly ethical—encourages pairing spiritual balance with medical care',
    ],
    sampleCase: {
      title: 'Restoring Calm During Difficult Saturn Transit',
      detail:
        'A family facing constant domestic stress and health anxiety consulted Neha. She identified a temporary Sade Sati peak and mapped out when relief would begin.',
      outcome: 'Followed simple daily remedies and communication guidance; family peace improved significantly.',
    },
    reviews: [
      {
        clientName: 'Pooja Malhotra',
        city: 'Chandigarh',
        rating: 5,
        comment:
          'Neha ji listens so patiently and gives genuine comfort without ever trying to scare you. Truly trustworthy.',
      },
      {
        clientName: 'Ramesh Agarwal',
        city: 'Jaipur',
        rating: 5,
        comment:
          'Consulted her for my son’s education and family peace. Her remedies were completely doable at home.',
      },
    ],
  },
  {
    id: 'astrologer-arjun',
    name: 'Astrologer Arjun',
    shortName: 'Astrologer Arjun',
    role: 'Career & Finance Specialist',
    mentorshipCredential: 'Team Astrologer · Trained by Hanish Bagga',
    experienceYears: '5+ Years of Experience',
    chartsAnalysed: '5,900+',
    rating: '4.9',
    reviewCount: '450+',
    languages: ['Hindi', 'English'],
    specialties: ['Finance & Vastu', 'Career & Business'],
    expertiseLine: 'Career, Finance, Vastu & Life Guidance',
    expertiseTags: ['Career & Finance', 'Astro-Vastu', 'No-Demolition Fixes', 'Life Direction'],
    image: arjunPortrait,
    availability: 'Slots Today',
    summary:
      'Combines Vedic chart analysis with practical Astro-Vastu desk and home alignment to help resolve financial blocks and career uncertainty.',
    fullBio:
      'Astrologer Arjun is trained in Hanish Bagga’s signature integration of Vedic Astrology, Lal Kitab, and Astro-Vastu. With 5+ years of practice, he helps business owners, professionals, and homeowners align their physical workspaces and financial decisions with their birth chart.',
    methodologyHighlights: [
      'Connects natal financial houses with directional Vastu zones in your home or office',
      'Suggests non-destructive spatial adjustments suitable for rented spaces',
      'Clear, structured roadmap for debt reduction and steady career growth',
    ],
    sampleCase: {
      title: 'Office Desk & Financial Flow Correction',
      detail:
        'A consultant experienced delayed client payments despite steady work. Arjun reviewed both his Kundli and office layout during a 30-minute video call.',
      outcome: 'Implemented two simple non-structural adjustments; cashflow stabilised within weeks.',
    },
    reviews: [
      {
        clientName: 'Vikram Singh',
        city: 'Ghaziabad',
        rating: 5,
        comment:
          'Started with the ₹750 One Question option with Arjun ji and was so impressed I booked a full 45-minute Vastu & Kundli session.',
      },
      {
        clientName: 'Meera Joshi',
        city: 'Mumbai',
        rating: 5,
        comment:
          'Practical, clear, and zero nonsense. Gives exact steps rather than vague predictions.',
      },
    ],
  },
];
