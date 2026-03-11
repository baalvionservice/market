import { Region, Teacher, Product, UserProfile } from '@/lib/types';

export const REGIONS: Region[] = [
  { 
    id: 'sas', 
    name: 'South Asia', 
    icon: '🌿', 
    teachers: 1240, 
    sessions: 42, 
    color: '#39FF14',
    countries: ['India', 'Pakistan', 'Bangladesh', 'Nepal', 'Sri Lanka']
  },
  { 
    id: 'eap', 
    name: 'East Asia & Pacific', 
    icon: '🌏', 
    teachers: 1820, 
    sessions: 64, 
    color: '#3B82F6',
    countries: ['Japan', 'China', 'South Korea', 'Australia', 'Vietnam']
  },
  { 
    id: 'eca', 
    name: 'Europe & Central Asia', 
    icon: '🌍', 
    teachers: 2104, 
    sessions: 81, 
    color: '#A855F7',
    countries: ['Germany', 'France', 'Poland', 'Turkey', 'United Kingdom']
  },
  { 
    id: 'nam', 
    name: 'North America', 
    icon: '🗽', 
    teachers: 1558, 
    sessions: 38, 
    color: '#00E676',
    countries: ['United States', 'Canada']
  },
  { 
    id: 'mena', 
    name: 'Middle East & North Africa', 
    icon: '🕌', 
    teachers: 832, 
    sessions: 19, 
    color: '#F59E0B',
    countries: ['Saudi Arabia', 'UAE', 'Egypt', 'Qatar', 'Morocco']
  },
  { 
    id: 'lac', 
    name: 'Latin America & Caribbean', 
    icon: '🌎', 
    teachers: 945, 
    sessions: 24, 
    color: '#EF4444',
    countries: ['Brazil', 'Mexico', 'Argentina', 'Chile', 'Colombia']
  },
  { 
    id: 'ssa', 
    name: 'Sub-Saharan Africa', 
    icon: '🌍', 
    teachers: 412, 
    sessions: 14, 
    color: '#F7931A',
    countries: ['Nigeria', 'South Africa', 'Kenya', 'Ghana', 'Ethiopia']
  },
];

export const TEACHERS: Teacher[] = [
  { 
    id: 't1', 
    name: 'Priya Sharma', 
    subject: 'Organic Chemistry', 
    region: 'South Asia', 
    regionId: 'sas',
    country: 'India',
    countryCode: 'IN',
    students: 1240, 
    sessions: 247, 
    sales: '12.4 ETH', 
    rating: 4.9, 
    avatar: 'https://picsum.photos/seed/p1/200/200',
    isLive: true,
    tags: ['Chemistry', 'NEET', 'JEE'],
    status: 'active'
  },
  { 
    id: 't2', 
    name: 'Yuki Tanaka', 
    subject: 'High-Level Calculus', 
    region: 'East Asia & Pacific', 
    regionId: 'eap',
    country: 'Japan',
    countryCode: 'JP',
    students: 890, 
    sessions: 184, 
    sales: '8.2 ETH', 
    rating: 4.9, 
    avatar: 'https://picsum.photos/seed/p2/200/200',
    isLive: true,
    tags: ['Math', 'Analysis', 'Engineering'],
    status: 'active'
  },
  { 
    id: 't3', 
    name: 'James Wright', 
    subject: 'Mechanical Physics', 
    region: 'North America', 
    regionId: 'nam',
    country: 'United States',
    countryCode: 'US',
    students: 2100, 
    sessions: 432, 
    sales: '24.5 ETH', 
    rating: 4.8, 
    avatar: 'https://picsum.photos/seed/p3/200/200',
    isLive: false,
    tags: ['Physics', 'Mechanics', 'NASA'],
    status: 'active'
  },
];

export const MARKETPLACE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'High-Grade Lithium Concentrate',
    description: 'Bulk supply of high-purity lithium for battery manufacturing. 99.9% purity verified.',
    price: 15000,
    crypto_price: '4.82',
    category: 'Commodities',
    region: 'Latin America & Caribbean',
    regionId: 'lac',
    country: 'Chile',
    rating: 4.9,
    purchases: 142,
    seller: 'Andes Mining Group',
    sellerVerified: true,
    stock: 500,
    discount: '5%',
    status: 'approved'
  },
  {
    id: 'p2',
    title: 'European Textile Sourcing Guide',
    description: 'Verified directory of 50+ manufacturers in Portugal and Italy for high-end fashion.',
    price: 450,
    crypto_price: '450',
    category: 'Clothing',
    region: 'Europe & Central Asia',
    regionId: 'eca',
    country: 'Portugal',
    rating: 4.8,
    purchases: 842,
    seller: 'EuroThreads',
    sellerVerified: true,
    stock: 1000,
    status: 'approved'
  },
  {
    id: 'p3',
    title: 'VIP Dubai Penthouse Booking',
    description: 'Exclusive 40% discount access for 5-star properties. Managed concierge service.',
    price: 1200,
    crypto_price: '0.38',
    category: 'Hotel Booking',
    region: 'Middle East & North Africa',
    regionId: 'mena',
    country: 'UAE',
    rating: 5.0,
    purchases: 56,
    seller: 'Desert Capital',
    sellerVerified: true,
    stock: 12,
    status: 'approved'
  },
];

export const MARKET_TICKER = [
  { pair: 'BTC', price: '94,231', change: '1.8%', pos: true },
  { pair: 'ETH', price: '3,124', change: '4.2%', pos: true },
  { pair: 'SOL', price: '198', change: '2.1%', pos: false },
  { pair: 'USDT', price: '1.00', change: '0.0%', pos: true },
];

export const LIVE_ACTIVITY_MOCK = {
  events: [
    { id: 'ev1', type: 'purchase', text: 'New lithium order from Chile node', time: '2m ago' },
    { id: 'ev2', type: 'session', text: 'Priya Sharma started a live broadcast', time: '5m ago' },
    { id: 'ev3', type: 'seller', text: 'New merchant "EuroThreads" joined Europe node', time: '12m ago' },
  ],
  transactions: [
    { id: 'tx1', product: 'Lithium Concentrate', price: '15,000 USDT', region: 'LATAM', code: 'DIRECT', time: 'Just now' },
    { id: 'tx2', product: 'Textile Guide', price: '450 USDT', region: 'Europe', code: 'MU10', time: '3m ago' },
  ],
  activeSessions: [
    { id: 's1', teacherName: 'Priya Sharma', region: 'South Asia', regionId: 'sas', country: 'India', title: 'Advanced Organic Synthesis', viewers: 124, duration: '42:10', teacher: 'Priya Sharma', product: 'Lab Protocol v4', isLive: true, startTime: new Date().toISOString() },
    { id: 's2', teacherName: 'Yuki Tanaka', region: 'East Asia & Pacific', regionId: 'eap', country: 'Japan', title: 'Calculus for HFT', viewers: 89, duration: '15:45', teacher: 'Yuki Tanaka', product: 'Math Intel', isLive: true, startTime: new Date().toISOString() },
  ]
};

export const STATS = {
  revenueData: [
    { name: 'Mon', value: 2400 },
    { name: 'Tue', value: 3398 },
    { name: 'Wed', value: 9800 },
    { name: 'Thu', value: 3908 },
    { name: 'Fri', value: 4800 },
    { name: 'Sat', value: 3800 },
    { name: 'Sun', value: 4300 },
  ]
};

export const MOCK_USERS: UserProfile[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `USR-${1000 + i}`,
  name: i % 4 === 0 ? "Yuki Tanaka" : i % 4 === 1 ? "Aryan Mehta" : i % 4 === 2 ? "Marcus Wright" : "Elena K.",
  email: `user${i}@marketunderworld.com`,
  role: i % 4 === 0 ? 'TEACHER' : i % 4 === 1 ? 'STUDENT' : i % 4 === 2 ? 'SELLER' : 'STUDENT',
  region: i % 2 === 0 ? "East Asia & Pacific" : "South Asia",
  regionId: i % 2 === 0 ? "eap" : "sas",
  country: i % 2 === 0 ? "Japan" : "India",
  avatar: `https://picsum.photos/seed/user${i}/100/100`,
  joinedDate: "Jan 2024",
  status: "active"
}));
