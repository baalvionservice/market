import { Region, Teacher, Product, UserProfile, MarketplaceCategory, CountryMarketplace } from '@/lib/types';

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
    icon: '🇲🇦', 
    teachers: 832, 
    sessions: 19, 
    color: '#F59E0B',
    countries: ['Saudi Arabia', 'UAE', 'Egypt', 'Qatar', 'Morocco']
  },
];

export const ALL_CATEGORIES: MarketplaceCategory[] = [
  { id: 'commodities', name: 'Commodities Marketplace', description: 'Raw materials, bulk agriculture, and minerals.', icon: '🏗️', itemCount: 842, path: 'commodities', color: 'from-orange-500/20 to-amber-600/20' },
  { id: 'electronics', name: 'Electronics Marketplace', description: 'Advanced hardware and tech equipment.', icon: '💻', itemCount: 890, path: 'electronics', color: 'from-purple-500/20 to-violet-600/20' },
  { id: 'hotels', name: 'Hotel Booking', description: 'Elite accommodations and service nodes.', icon: '🏨', itemCount: 1240, path: 'hotels', color: 'from-blue-500/20 to-indigo-600/20' },
  { id: 'flights', name: 'Flight Booking', description: 'Global air travel routes and logistics.', icon: '✈️', itemCount: 560, path: 'flights', color: 'from-cyan-500/20 to-blue-600/20' },
  { id: 'events', name: 'Event Booking', description: 'Concerts, summits, and live sessions.', icon: '🎫', itemCount: 320, path: 'events', color: 'from-pink-500/20 to-rose-600/20' },
  { id: 'meetups', name: 'Offline Meetups', description: 'Localized professional networking nodes.', icon: '🤝', itemCount: 150, path: 'meetups', color: 'from-emerald-500/20 to-teal-600/20' },
  { id: 'giftcards', name: 'Gift Cards', description: 'Digital assets and credit vouchers.', icon: '🎁', itemCount: 2100, path: 'giftcards', color: 'from-amber-400/20 to-yellow-600/20' },
  { id: 'realestate', name: 'Real Estate', description: 'Commercial nodes and high-yield properties.', icon: '🏢', itemCount: 120, path: 'realestate', color: 'from-red-500/20 to-orange-600/20' },
  { id: 'vehicles', name: 'Vehicle Marketplace', description: 'Logistics fleets and specialized transport.', icon: '🏎️', itemCount: 45, path: 'vehicles', color: 'from-slate-500/20 to-slate-700/20' },
  { id: 'services', name: 'Services Marketplace', description: 'Professional consulting and expert aid.', icon: '🛠️', itemCount: 412, path: 'services', color: 'from-teal-500/20 to-cyan-600/20' },
];

export const COUNTRY_MARKETPLACE_CONFIGS: Record<string, CountryMarketplace> = {
  'india': {
    country: 'India',
    countryCode: 'IN',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-IND-847',
    categories: ['commodities', 'electronics', 'hotels', 'flights', 'events', 'meetups', 'giftcards']
  },
  'germany': {
    country: 'Germany',
    countryCode: 'DE',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-DEU-912',
    categories: ['hotels', 'flights', 'events', 'electronics']
  },
  'usa': {
    country: 'United States',
    countryCode: 'US',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-USA-112',
    categories: ['electronics', 'vehicles', 'events', 'giftcards', 'services']
  },
  'uae': {
    country: 'UAE',
    countryCode: 'AE',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-UAE-445',
    categories: ['hotels', 'realestate', 'vehicles', 'events', 'services']
  }
};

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
    status: 'approved'
  }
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
    { id: 's1', teacherName: 'Priya Sharma', region: 'South Asia', regionId: 'sas', country: 'India', title: 'Advanced Organic Synthesis', viewers: 124, duration: '42:10', product: 'Lab Protocol v4', isLive: true, startTime: new Date().toISOString() },
    { id: 's2', teacherName: 'Yuki Tanaka', region: 'East Asia & Pacific', regionId: 'eap', country: 'Japan', title: 'Calculus for HFT', viewers: 89, duration: '15:45', product: 'Math Intel', isLive: true, startTime: new Date().toISOString() },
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
