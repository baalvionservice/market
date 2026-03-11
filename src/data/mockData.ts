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
  { id: 'cat_1', name: 'Electronics', slug: 'electronics', description: 'Advanced hardware and localized gadget nodes.', icon: '💻', status: 'active', countryId: 'india', itemCount: 1240, path: 'electronics', color: 'from-purple-500/20 to-violet-600/20' },
  { id: 'cat_2', name: 'YouTube Marketplace', slug: 'youtube', description: 'Monetized channels and digital promotion assets.', icon: '🎬', status: 'active', countryId: 'india', itemCount: 842, path: 'youtube', color: 'from-red-500/20 to-rose-600/20' },
  { id: 'cat_3', name: 'Instagram Marketplace', slug: 'instagram', description: 'High-engagement social nodes and account trade.', icon: '📸', status: 'active', countryId: 'india', itemCount: 560, path: 'instagram', color: 'from-pink-500/20 to-orange-600/20' },
  { id: 'cat_4', name: 'Commodities', slug: 'commodities', description: 'Raw materials and bulk agriculture settlement.', icon: '🏗️', status: 'active', countryId: 'india', itemCount: 320, path: 'commodities', color: 'from-orange-500/20 to-amber-600/20' },
  { id: 'cat_5', name: 'Real Estate', slug: 'realestate', description: 'Commercial property nodes and yield-bearing assets.', icon: '🏢', status: 'active', countryId: 'india', itemCount: 150, path: 'realestate', color: 'from-blue-500/20 to-cyan-600/20' },
  { id: 'cat_6', name: 'Hotels', slug: 'hotels', description: 'Elite accommodations and regional travel service.', icon: '🏨', status: 'active', countryId: 'germany', itemCount: 890, path: 'hotels', color: 'from-blue-500/20 to-indigo-600/20' },
  { id: 'cat_7', name: 'Vehicles', slug: 'vehicles', description: 'Specialized logistics and transport fleets.', icon: '🏎️', status: 'active', countryId: 'usa', itemCount: 412, path: 'vehicles', color: 'from-slate-500/20 to-slate-700/20' },
];

export const COUNTRY_MARKETPLACE_CONFIGS: Record<string, CountryMarketplace> = {
  'india': {
    country: 'India',
    countryCode: 'IN',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-IND-847',
    categories: ['cat_1', 'cat_2', 'cat_3', 'cat_4', 'cat_5']
  },
  'germany': {
    country: 'Germany',
    countryCode: 'DE',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-DEU-912',
    categories: ['cat_6', 'cat_1']
  },
  'usa': {
    country: 'United States',
    countryCode: 'US',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-USA-112',
    categories: ['cat_1', 'cat_7', 'cat_3']
  }
};

export const MARKETPLACE_PRODUCTS: Product[] = [
  {
    id: 'yt_1',
    title: 'Gaming Live Stream Super Chat Investment',
    description: 'Invest in upcoming high-volume live stream. Revenue shared from Super Chats and Donations.',
    price: 50000,
    crypto_price: '0.62',
    category: 'YouTube Marketplace',
    type: 'investment',
    region: 'South Asia',
    regionId: 'sas',
    country: 'India',
    rating: 4.9,
    purchases: 124,
    seller: 'GamingNode_Alpha',
    sellerVerified: true,
    investment_amount: 50000,
    expected_revenue: 100000,
    platform_fee: 30,
    investor_share: 70,
    is_live: true,
    creator_name: 'Gaming Creator',
    youtube_channel_link: 'https://youtube.com/gaming_alpha',
    status: 'approved'
  },
  {
    id: 'yt_2',
    title: 'Monetized Finance Channel (100k Subs)',
    description: 'Educational finance channel with high CPM and clean history. Monthly revenue: $4,000.',
    price: 350000,
    crypto_price: '4.5',
    category: 'YouTube Marketplace',
    type: 'asset',
    region: 'South Asia',
    regionId: 'sas',
    country: 'India',
    rating: 5.0,
    purchases: 1,
    seller: 'AssetBroker_IN',
    sellerVerified: true,
    status: 'approved'
  },
  {
    id: 'l_1',
    title: 'Monetized Gaming Channel (50k Subs)',
    description: 'High engagement YouTube channel in the gaming niche. 100% organic traffic.',
    price: 4500,
    crypto_price: '1.45',
    category: 'YouTube Marketplace',
    region: 'South Asia',
    regionId: 'sas',
    country: 'India',
    rating: 4.9,
    purchases: 12,
    seller: 'DigitalAssetNode',
    sellerVerified: true,
    stock: 1,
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
    { id: 'ev1', type: 'purchase', text: 'New YouTube node order from Mumbai', time: '2m ago' },
    { id: 'ev2', type: 'category', text: 'Admin created new category: Instagram Hub', time: '5m ago' },
    { id: 'ev3', type: 'seller', text: 'Verified merchant "SocialBroker" joined', time: '12m ago' },
  ],
  activeSessions: [
    { id: 's1', teacherName: 'Priya Sharma', region: 'South Asia', regionId: 'sas', country: 'India', title: 'Advanced Organic Synthesis', viewers: 124, duration: '42:10', product: 'Lab Protocol v4', isLive: true, startTime: new Date().toISOString() },
  ]
};

export const MOCK_USERS: UserProfile[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `USR-${1000 + i}`,
  name: i % 2 === 0 ? "Aryan Mehta" : "Elena K.",
  email: `user${i}@marketunderworld.com`,
  role: i % 4 === 0 ? 'TEACHER' : i % 4 === 1 ? 'STUDENT' : i % 4 === 2 ? 'SELLER' : 'STUDENT',
  region: "South Asia",
  regionId: "sas",
  country: "India",
  avatar: `https://picsum.photos/seed/user${i}/100/100`,
  joinedDate: "Jan 2024",
  status: "active"
}));

export const STATS = {
  revenueData: [
    { name: 'Mon', value: 4200 },
    { name: 'Tue', value: 3800 },
    { name: 'Wed', value: 6500 },
    { name: 'Thu', value: 7800 },
    { name: 'Fri', value: 5800 },
    { name: 'Sat', value: 8400 },
    { name: 'Sun', value: 7200 },
  ]
};
