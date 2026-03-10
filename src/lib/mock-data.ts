import { Teacher, Region, Product } from "./types";

export const REGIONS_DATA: Region[] = [
  { id: 'eap', name: "East Asia & Pacific", icon: "🌏", color: "#00D4FF" },
  { id: 'eca', name: "Europe & Central Asia", icon: "🌍", color: "#6C63FF" },
  { id: 'lac', name: "Latin America", icon: "🌎", color: "#FF6584" },
  { id: 'men', name: "Middle East & N. Africa", icon: "🕌", color: "#FFD600" },
  { id: 'nam', name: "North America", icon: "🗽", color: "#00E676" },
  { id: 'sas', name: "South Asia", icon: "🌿", color: "#FF9500" },
  { id: 'ssa', name: "Sub-Saharan Africa", icon: "🌍", color: "#A855F7" },
];

export const TEACHERS: Teacher[] = [
  {
    id: 'yuki-tanaka',
    name: 'Yuki Tanaka',
    region: 'East Asia & Pacific',
    regionId: 'eap',
    country: 'Japan',
    countryCode: 'JP',
    subject: 'Mathematics',
    price_crypto: '0.02',
    price_usd: '58',
    currency: 'ETH',
    rating: '4.9',
    reviewCount: 247,
    students_count: 1240,
    avatar_url: 'https://picsum.photos/seed/yuki/200/200',
    bio: 'Specialized in high-level calculus and competitive math strategies.',
    longBio: 'I am a certified mathematics teacher with 8+ years of experience teaching students from across East Asia and globally. I specialize in calculus, linear algebra, and preparing students for university entrance exams. My method focuses on deep conceptual understanding rather than rote memorization.',
    memberSince: 'Jan 2024',
    classesGiven: 1840,
    hoursTaught: 2210,
    totalEarned: '4.2 ETH',
    is_live: true,
    tags: ['Calculus', 'Algebra', 'Competitive'],
    languages: ['Japanese (Native)', 'English (Fluent)', 'Mandarin (Basic)'],
    skills: [
      { name: 'Mathematics', level: 98 },
      { name: 'Calculus', level: 95 },
      { name: 'Linear Algebra', level: 90 },
      { name: 'Statistics', level: 85 },
    ],
    education: [
      { year: '2018', degree: 'PhD Mathematics', institution: 'University of Tokyo' },
      { year: '2015', degree: 'MSc Applied Math', institution: 'Kyoto University' },
    ]
  },
  {
    id: 'sofia-rossi',
    name: 'Sofia Rossi',
    region: 'Europe & Central Asia',
    regionId: 'eca',
    country: 'Italy',
    countryCode: 'IT',
    subject: 'Physics',
    price_crypto: '0.018',
    price_usd: '52',
    currency: 'ETH',
    rating: '4.9',
    reviewCount: 94,
    students_count: 850,
    avatar_url: 'https://picsum.photos/seed/sofia/200/200',
    bio: 'Quantum mechanics researcher with a passion for simplified physics education.',
    is_live: false,
    tags: ['Quantum', 'Mechanics', 'General Physics']
  },
  {
    id: 'amir-hassan',
    name: 'Amir Hassan',
    region: 'Middle East & N. Africa',
    regionId: 'men',
    country: 'Egypt',
    countryCode: 'EG',
    subject: 'Arabic',
    price_crypto: '20',
    price_usd: '20',
    currency: 'USDT',
    rating: '5.0',
    reviewCount: 210,
    students_count: 3400,
    avatar_url: 'https://picsum.photos/seed/amir/200/200',
    bio: 'Native speaker with 10+ years experience in Modern Standard Arabic.',
    is_live: true,
    tags: ['MSA', 'Conversation', 'Literature']
  },
  {
    id: 'james-wright',
    name: 'James Wright',
    region: 'North America',
    regionId: 'nam',
    country: 'USA',
    countryCode: 'US',
    subject: 'Coding',
    price_crypto: '0.03',
    price_usd: '85',
    currency: 'ETH',
    rating: '4.9',
    reviewCount: 342,
    students_count: 5600,
    avatar_url: 'https://picsum.photos/seed/james/200/200',
    bio: 'Full-stack engineer specializing in Next.js and Blockchain architecture.',
    is_live: false,
    tags: ['React', 'Next.js', 'Solidity']
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    region: 'South Asia',
    regionId: 'sas',
    country: 'India',
    countryCode: 'IN',
    subject: 'Chemistry',
    price_crypto: '12',
    price_usd: '12',
    currency: 'USDT',
    rating: '4.9',
    reviewCount: 156,
    students_count: 2300,
    avatar_url: 'https://picsum.photos/seed/priya/200/200',
    bio: 'Expert in Organic Chemistry and laboratory protocol training.',
    is_live: false,
    tags: ['Organic', 'Inorganic', 'Exam Prep']
  },
  {
    id: 'carlos-mendez',
    name: 'Carlos Mendez',
    region: 'Latin America',
    regionId: 'lac',
    country: 'Mexico',
    countryCode: 'MX',
    subject: 'Spanish',
    price_crypto: '15',
    price_usd: '15',
    currency: 'USDT',
    rating: '4.9',
    reviewCount: 88,
    students_count: 1100,
    avatar_url: 'https://picsum.photos/seed/carlos/200/200',
    bio: 'Interactive Spanish lessons focused on conversational fluency.',
    is_live: false,
    tags: ['Conversational', 'Business Spanish']
  }
];

export const TEACHER_MATERIALS: Product[] = [
  {
    id: 'mat-1',
    name: 'Calculus Mastery PDF Bundle',
    category: 'Software',
    price: '15.00',
    crypto_price: '0.005',
    image_url: 'https://picsum.photos/seed/book1/600/400',
    rating: '4.9',
    description: '142 pages of comprehensive calculus notes.',
    pages: 142,
    downloads: 1240
  },
  {
    id: 'mat-2',
    name: 'Linear Algebra Video Course',
    category: 'Software',
    price: '60.00',
    crypto_price: '0.02',
    image_url: 'https://picsum.photos/seed/video1/600/400',
    rating: '5.0',
    description: '14 hours of high-quality linear algebra video lessons.',
    hours: 14,
    downloads: 850
  },
  {
    id: 'mat-3',
    name: 'University Entrance Exam Pack',
    category: 'Software',
    price: '24.00',
    crypto_price: '0.008',
    image_url: 'https://picsum.photos/seed/exam1/600/400',
    rating: '4.8',
    description: '280 practice questions for elite university entrance.',
    downloads: 2100
  },
];

export const PRODUCTS = Array.from({ length: 40 }).map((_, i) => {
  const priceVal = (120 + (i * 15.5) % 2500).toFixed(2);
  const cryptoVal = (0.005 + (i * 0.0013) % 0.15).toFixed(4);
  const ratingVal = (4.0 + (i * 0.09) % 1.0).toFixed(1);

  return {
    id: `product-${i}`,
    name: `Nexus ${['Encryption Core', 'Encrypted Payload', 'Satellite Uplink', 'Node Access Token', 'Cold Storage V9'][ i % 5 ]}`,
    category: ['Software', 'Hardware', 'Bandwidth', 'Access', 'Security'][ i % 5 ],
    price: priceVal,
    crypto_price: cryptoVal,
    image_url: `https://picsum.photos/seed/intel-${i}/600/400`,
    rating: ratingVal
  };
});

const BASE_TIMESTAMP = 1704067200000;

export const FORUM_POSTS = Array.from({ length: 20 }).map((_, i) => ({
  id: `post-${i}`,
  title: `Protocol Analysis: ${['Quantum Threat', 'Node Rebalancing', 'Privacy Layers', 'Global Arbitrage'][ i % 4 ]} in ${REGIONS_DATA[ i % 7 ].name}`,
  author: `Ghost_User_${100 + i}`,
  region: REGIONS_DATA[ i % 7 ].name,
  likes: (i * 85) % 1200,
  comments: (i * 12) % 350,
  timestamp: new Date(BASE_TIMESTAMP - i * 86400000).toISOString()
}));

export const TICKER_DATA = [
  { pair: 'BTC/USDT', price: '94,231.42', change: '+2.4%' },
  { pair: 'ETH/USDT', price: '3,124.89', change: '-0.8%' },
  { pair: 'SOL/USDT', price: '198.45', change: '+5.1%' },
  { pair: 'BNB/USDT', price: '642.12', change: '+1.2%' },
];
