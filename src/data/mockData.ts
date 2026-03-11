
import { Region, Teacher, Product, UserProfile, MarketplaceCategory, CountryMarketplace, CreatorProfile, InvestmentListing } from '@/lib/types';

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
  { id: 'cat_creator', name: 'Creator Equity', slug: 'creators', description: 'Invest in creators and share their revenue yield.', icon: '💎', status: 'active', countryId: 'india', itemCount: 412, path: 'creators', color: 'from-blue-400 to-indigo-600' },
  { id: 'cat_electronics', name: 'Electronics Node', slug: 'electronics', description: 'Advanced hardware and localized gadget nodes.', icon: '💻', status: 'active', countryId: 'india', itemCount: 1240, path: 'electronics', color: 'from-purple-500 to-violet-600' },
  { id: 'cat_commodities', name: 'Commodities', slug: 'commodities', description: 'Raw materials and bulk agriculture settlement.', icon: '🏗️', status: 'active', countryId: 'india', itemCount: 320, path: 'commodities', color: 'from-orange-500 to-amber-600' },
  { id: 'cat_hotels', name: 'Luxury Hotels', slug: 'hotels', description: 'Verified 5-star node bookings with MU concierge.', icon: '🏨', status: 'active', countryId: 'india', itemCount: 560, path: 'hotels', color: 'from-pink-500 to-rose-600' },
  { id: 'cat_flights', name: 'Aviation Node', slug: 'flights', description: 'Global flight protocols and class upgrades.', icon: '✈️', status: 'active', countryId: 'india', itemCount: 842, path: 'flights', color: 'from-blue-500 to-cyan-600' },
  { id: 'cat_events', name: 'Events & Intel', slug: 'events', description: 'Conferences and exclusive meetup protocols.', icon: '🎫', status: 'active', countryId: 'india', itemCount: 150, path: 'events', color: 'from-red-500 to-orange-600' },
  { id: 'cat_digital', name: 'Digital Assets', slug: 'digital-assets', description: 'Trading YouTube channels, apps and domains.', icon: '🎬', status: 'active', countryId: 'india', itemCount: 210, path: 'digital-assets', color: 'from-cyan-500 to-blue-600' },
  { id: 'cat_realestate', name: 'Real Estate', slug: 'realestate', description: 'Commercial property nodes and yield assets.', icon: '🏢', status: 'active', countryId: 'india', itemCount: 120, path: 'realestate', color: 'from-emerald-500 to-teal-600' },
  { id: 'cat_vehicles', name: 'Vehicle Node', slug: 'vehicles', description: 'Luxury and performance vehicle logistics.', icon: '🏎️', status: 'active', countryId: 'india', itemCount: 85, path: 'vehicles', color: 'from-amber-500 to-orange-600' },
  { id: 'cat_freelance', name: 'Freelance Intel', slug: 'freelance', description: 'High-precision professional services.', icon: '⚡', status: 'active', countryId: 'india', itemCount: 1840, path: 'freelance', color: 'from-indigo-500 to-purple-600' },
];

export const COUNTRY_MARKETPLACE_CONFIGS: Record<string, CountryMarketplace> = {
  'india': {
    country: 'India',
    countryCode: 'IN',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-IND-847',
    categories: ['cat_creator', 'cat_electronics', 'cat_commodities', 'cat_hotels', 'cat_flights', 'cat_events', 'cat_digital', 'cat_realestate', 'cat_vehicles', 'cat_freelance']
  },
  'usa': {
    country: 'United States',
    countryCode: 'US',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-USA-112',
    categories: ['cat_creator', 'cat_electronics', 'cat_digital', 'cat_realestate', 'cat_vehicles']
  },
  'uae': {
    country: 'UAE',
    countryCode: 'AE',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-UAE-991',
    categories: ['cat_hotels', 'cat_realestate', 'cat_vehicles', 'cat_events']
  }
};

export const CREATORS: CreatorProfile[] = [
  {
    id: 'c1',
    name: 'Gaming Master Alpha',
    platforms: ['YouTube', 'LiveStreaming'],
    followers: 1200000,
    bio: 'Leading gaming creator specializing in high-stakes esports and live commentary.',
    avatar: 'https://picsum.photos/seed/creator1/200/200',
    rating: 4.9,
    verified: true,
    totalEarningsGenerated: 450000,
    regionId: 'sas',
    country: 'India'
  },
  {
    id: 'c2',
    name: 'Tech Insights Weekly',
    platforms: ['YouTube', 'Podcast'],
    followers: 850000,
    bio: 'Deep-dive technology reviews and infrastructure analysis.',
    avatar: 'https://picsum.photos/seed/creator2/200/200',
    rating: 4.8,
    verified: true,
    totalEarningsGenerated: 280000,
    regionId: 'nam',
    country: 'USA'
  }
];

export const CREATOR_INVESTMENTS: InvestmentListing[] = [
  {
    id: 'inv_1',
    creatorId: 'c1',
    creatorName: 'Gaming Master Alpha',
    title: 'Q2 Live Stream Super Chat Yield',
    platform: 'YouTube',
    category: 'RevenueShare',
    investmentRequired: 50000,
    expectedRevenue: 120000,
    investorShare: 70,
    platformFee: 30,
    description: 'Share in the revenue generated from Super Chats and Donations during the upcoming Global Esports Tournament broadcasts.',
    isLive: true,
    streamSchedule: 'Mon, Wed, Fri 18:00 UTC',
    creatorPlatformLink: 'https://youtube.com/alpha_gaming',
    status: 'active',
    createdAt: new Date().toISOString(),
    images: ['https://picsum.photos/seed/inv1/800/400']
  }
];

export const MARKETPLACE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'iPhone 16 Pro Max — Node UAE',
    description: 'Unlocked global version. Sealed. Verified node source.',
    price: 1200,
    crypto_price: '0.42',
    category: 'Electronics Node',
    region: 'Middle East',
    regionId: 'mena',
    country: 'UAE',
    rating: 5.0,
    purchases: 42,
    seller: 'GadgetHub_Dubai',
    sellerVerified: true,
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
