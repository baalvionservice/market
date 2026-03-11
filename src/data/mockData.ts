import { Region, Teacher, Product } from '@/lib/types';

export const REGIONS: Region[] = [
  { id: 'sas', name: 'South Asia', icon: '🌿', teachers: 42, sessions: 12, color: '#39FF14' },
  { id: 'eap', name: 'East Asia', icon: '🌏', teachers: 82, sessions: 24, color: '#3B82F6' },
  { id: 'eca', name: 'Europe', icon: '🌍', teachers: 104, sessions: 31, color: '#A855F7' },
  { id: 'nam', name: 'North America', icon: '🗽', teachers: 58, sessions: 18, color: '#00E676' },
  { id: 'mena', name: 'Middle East', icon: '🕌', teachers: 32, sessions: 9, color: '#F59E0B' },
  { id: 'lac', name: 'Latin America', icon: '🌎', teachers: 45, sessions: 14, color: '#EF4444' },
  { id: 'ssa', name: 'Sub-Saharan Africa', icon: '🌍', teachers: 12, sessions: 4, color: '#F7931A' },
];

export const TEACHERS: Teacher[] = [
  { 
    id: 't1', 
    name: 'Priya Sharma', 
    subject: 'Chemistry', 
    region: 'South Asia', 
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
    region: 'East Asia', 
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
    rating: 4.9,
    purchases: 142,
    seller: 'Andes Mining Group'
  },
  {
    id: 'p2',
    title: 'European Textile Sourcing Guide',
    description: 'Verified directory of 50+ manufacturers in Portugal and Italy.',
    price: 450,
    crypto_price: '450',
    category: 'Clothing',
    region: 'Europe',
    rating: 4.8,
    purchases: 842,
    seller: 'EuroThreads'
  },
  {
    id: 'p3',
    title: 'VIP Dubai Penthouse Access',
    description: 'Exclusive 40% discount access for 5-star properties.',
    price: 1200,
    crypto_price: '0.38',
    category: 'Hotel Booking',
    region: 'Middle East',
    rating: 5.0,
    purchases: 56,
    seller: 'Desert Capital'
  },
];

export const STATS = {
  totalRegions: 7,
  totalTeachers: 343,
  activeSessions: 247,
  totalSales: '847.32 ETH',
  revenueData: [
    { name: 'Mon', value: 42 },
    { name: 'Tue', value: 38 },
    { name: 'Wed', value: 65 },
    { name: 'Thu', value: 78 },
    { name: 'Fri', value: 58 },
    { name: 'Sat', value: 84 },
    { name: 'Sun', value: 72 },
  ]
};

export const MARKET_TICKER = [
  { pair: 'BTC', price: '62,450', change: '1.8%', pos: true },
  { pair: 'ETH', price: '3,180', change: '4.2%', pos: true },
  { pair: 'SOL', price: '198', change: '2.1%', pos: false },
  { pair: 'USDT', price: '1.00', change: '0.0%', pos: true },
];

export const LIVE_ACTIVITY_MOCK = {
  activeSessions: [
    { id: 's1', teacher: 'Priya Sharma', region: 'South Asia', title: 'Advanced Organic Synthesis', viewers: 142, duration: '45:12', product: 'Lab Grade Solvents' },
    { id: 's2', teacher: 'Yuki Tanaka', region: 'East Asia', title: 'Calculus III: Vector Fields', viewers: 89, duration: '12:04', product: 'Graphing Pro v4' },
    { id: 's3', teacher: 'Emily Chen', region: 'North America', title: 'Python for Data Science', viewers: 203, duration: '08:45', product: 'DS Toolkit Guide' },
  ],
  transactions: [
    { id: 'tx1', product: 'Lithium Concentrate', region: 'Latin America', price: '15,000 USDT', code: 'MINING70', time: 'Just now' },
    { id: 'tx2', product: 'Textile Guide', region: 'Europe', price: '450 USDT', code: 'FASHION10', time: '2m ago' },
    { id: 'tx3', product: 'Hotel VIP Access', region: 'MENA', price: '1,200 USDT', code: 'TRAVEL20', time: '5m ago' },
    { id: 'tx4', product: 'Industrial Copper', region: 'South Asia', price: '8,400 USDT', code: 'METAL50', time: '8m ago' },
  ],
  events: [
    { id: 'e1', type: 'purchase', text: 'New purchase: Industrial Copper (South Asia)', time: 'now' },
    { id: 'e2', type: 'session', text: 'Priya Sharma started a live session', time: '2m ago' },
    { id: 'e3', type: 'seller', text: 'Seller "EuroThreads" joined the platform', time: '5m ago' },
    { id: 'e4', type: 'product', text: 'New listing: Rare Earth Magnets (East Asia)', time: '12m ago' },
  ]
};
