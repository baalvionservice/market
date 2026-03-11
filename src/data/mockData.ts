import { Region, Teacher, Product, Session } from '@/lib/types';

export const REGIONS: Region[] = [
  { 
    id: 'sas', 
    name: 'South Asia', 
    icon: '🌿', 
    teachers: 42, 
    sessions: 12, 
    color: '#39FF14',
    countries: ['India', 'Pakistan', 'Bangladesh', 'Nepal', 'Sri Lanka']
  },
  { 
    id: 'eap', 
    name: 'East Asia & Pacific', 
    icon: '🌏', 
    teachers: 82, 
    sessions: 24, 
    color: '#3B82F6',
    countries: ['Japan', 'China', 'South Korea', 'Australia', 'Vietnam']
  },
  { 
    id: 'eca', 
    name: 'Europe & Central Asia', 
    icon: '🌍', 
    teachers: 104, 
    sessions: 31, 
    color: '#A855F7',
    countries: ['Germany', 'France', 'Poland', 'Turkey', 'United Kingdom']
  },
  { 
    id: 'nam', 
    name: 'North America', 
    icon: '🗽', 
    teachers: 58, 
    sessions: 18, 
    color: '#00E676',
    countries: ['United States', 'Canada']
  },
  { 
    id: 'mena', 
    name: 'Middle East & North Africa', 
    icon: '🕌', 
    teachers: 32, 
    sessions: 9, 
    color: '#F59E0B',
    countries: ['Saudi Arabia', 'UAE', 'Egypt', 'Qatar', 'Morocco']
  },
  { 
    id: 'lac', 
    name: 'Latin America', 
    icon: '🌎', 
    teachers: 45, 
    sessions: 14, 
    color: '#EF4444',
    countries: ['Brazil', 'Mexico', 'Argentina', 'Chile', 'Colombia']
  },
  { 
    id: 'ssa', 
    name: 'Sub-Saharan Africa', 
    icon: '🌍', 
    teachers: 12, 
    sessions: 4, 
    color: '#F7931A',
    countries: ['Nigeria', 'South Africa', 'Kenya', 'Ghana', 'Ethiopia']
  },
];

export const TEACHERS: Teacher[] = [
  { 
    id: 't1', 
    name: 'Priya Sharma', 
    subject: 'Chemistry', 
    region: 'South Asia', 
    regionId: 'sas',
    country: 'India',
    countryCode: 'IN',
    students: 1240, 
    sessions: 247, 
    sales: '12.4 ETH', 
    rating: 4.9, 
    avatar: 'https://picsum.photos/seed/p1/200/200',
    isLive: true
  },
  { 
    id: 't2', 
    name: 'Yuki Tanaka', 
    subject: 'Calculus', 
    region: 'East Asia & Pacific', 
    regionId: 'eap',
    country: 'Japan',
    countryCode: 'JP',
    students: 890, 
    sessions: 184, 
    sales: '8.2 ETH', 
    rating: 4.9, 
    avatar: 'https://picsum.photos/seed/p2/200/200',
    isLive: true
  },
  { 
    id: 't3', 
    name: 'James Wright', 
    subject: 'Physics', 
    region: 'North America', 
    regionId: 'nam',
    country: 'United States',
    countryCode: 'US',
    students: 2100, 
    sessions: 432, 
    sales: '24.5 ETH', 
    rating: 4.8, 
    avatar: 'https://picsum.photos/seed/p3/200/200',
    isLive: false
  },
];

export const MARKETPLACE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'High-Grade Lithium Concentrate',
    description: 'Bulk supply of high-purity lithium for battery manufacturing.',
    price: 15000,
    crypto_price: '4.82',
    category: 'Commodities',
    region: 'Latin America',
    regionId: 'lac',
    country: 'Chile',
    rating: 4.9,
    purchases: 142,
    seller: 'Andes Mining Group',
    sellerVerified: true
  },
  {
    id: 'p2',
    title: 'European Textile Sourcing Guide',
    description: 'Verified directory of 50+ manufacturers in Portugal and Italy.',
    price: 450,
    crypto_price: '450',
    category: 'Clothing',
    region: 'Europe & Central Asia',
    regionId: 'eca',
    country: 'Portugal',
    rating: 4.8,
    purchases: 842,
    seller: 'EuroThreads',
    sellerVerified: true
  },
  {
    id: 'p3',
    title: 'VIP Dubai Penthouse Access',
    description: 'Exclusive 40% discount access for 5-star properties.',
    price: 1200,
    crypto_price: '0.38',
    category: 'Hotel Booking',
    region: 'Middle East & North Africa',
    regionId: 'mena',
    country: 'UAE',
    rating: 5.0,
    purchases: 56,
    seller: 'Desert Capital',
    sellerVerified: true
  },
  {
    id: 'p4',
    title: 'Precision Lab Glassware Set',
    description: 'Specialized boron-silicate glassware for organic chemistry labs.',
    price: 850,
    crypto_price: '0.27',
    category: 'Commodities',
    region: 'South Asia',
    regionId: 'sas',
    country: 'India',
    rating: 4.7,
    purchases: 312,
    seller: 'Mumbai Science Supply',
    sellerVerified: true
  },
];

export const MARKET_TICKER = [
  { pair: 'BTC', price: '62,450', change: '1.8%', pos: true },
  { pair: 'ETH', price: '3,180', change: '4.2%', pos: true },
  { pair: 'SOL', price: '198', change: '2.1%', pos: false },
  { pair: 'USDT', price: '1.00', change: '0.0%', pos: true },
];

export const LIVE_ACTIVITY_MOCK = {
  events: [
    { id: 'ev1', type: 'purchase', text: 'New high-grade lithium order from Chile node', time: '2m ago' },
    { id: 'ev2', type: 'session', text: 'Priya Sharma started a live chemistry broadcast', time: '5m ago' },
    { id: 'ev3', type: 'seller', text: 'New merchant "EuroThreads" joined Europe node', time: '12m ago' },
    { id: 'ev4', type: 'product', text: 'Industrial copper cathodes added to South Asia market', time: '18m ago' },
    { id: 'ev5', type: 'purchase', text: 'VIP ticket assistance requested in MENA region', time: '24m ago' },
  ],
  transactions: [
    { id: 'tx1', product: 'Lithium Concentrate', price: '15,000 USDT', region: 'LATAM', code: 'DIRECT', time: 'Just now' },
    { id: 'tx2', product: 'Textile Guide', price: '450 USDT', region: 'Europe', code: 'MU10', time: '3m ago' },
    { id: 'tx3', product: 'Copper Cathodes', price: '2,400 USDT', region: 'South Asia', code: 'SECRET70', time: '8m ago' },
    { id: 'tx4', product: 'Dubai Penthouse', price: '1,200 USDT', region: 'MENA', code: 'DIRECT', time: '12m ago' },
    { id: 'tx5', product: 'Sourcing Intel', price: '800 USDT', region: 'East Asia', code: 'MU10', time: '15m ago' },
  ],
  activeSessions: [
    { id: 's1', teacherName: 'Priya Sharma', region: 'South Asia', regionId: 'sas', country: 'India', title: 'Advanced Organic Synthesis', viewers: 124, duration: '42:10', product: 'Lab Protocol v4' },
    { id: 's2', teacherName: 'Yuki Tanaka', region: 'East Asia', regionId: 'eap', country: 'Japan', title: 'Calculus for HFT Protocols', viewers: 89, duration: '15:45', product: 'Math Intel Pack' },
    { id: 's3', teacherName: 'Marcus Aurelius', region: 'Europe', regionId: 'eca', country: 'Italy', title: 'Philosophy of Market Trade', viewers: 210, duration: '05:12', product: 'Digital Stoic' },
  ]
};

export const STATS = {
  revenueData: [
    { name: 'Mon', value: 2400 },
    { name: 'Tue', value: 1398 },
    { name: 'Wed', value: 9800 },
    { name: 'Thu', value: 3908 },
    { name: 'Fri', value: 4800 },
    { name: 'Sat', value: 3800 },
    { name: 'Sun', value: 4300 },
  ]
};
