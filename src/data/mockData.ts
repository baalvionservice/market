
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
  { id: 'cat_1', name: 'Electronics', slug: 'electronics', description: 'Advanced hardware and localized gadget nodes.', icon: '💻', status: 'active', countryId: 'india', itemCount: 1240, path: 'electronics', color: 'from-purple-500/20 to-violet-600/20' },
  { id: 'cat_2', name: 'YouTube Marketplace', slug: 'youtube', description: 'Monetized channels and digital promotion assets.', icon: '🎬', status: 'active', countryId: 'india', itemCount: 842, path: 'youtube', color: 'from-red-500/20 to-rose-600/20' },
  { id: 'cat_3', name: 'Instagram Marketplace', slug: 'instagram', description: 'High-engagement social nodes and account trade.', icon: '📸', status: 'active', countryId: 'india', itemCount: 560, path: 'instagram', color: 'from-pink-500/20 to-orange-600/20' },
  { id: 'cat_4', name: 'Commodities', slug: 'commodities', description: 'Raw materials and bulk agriculture settlement.', icon: '🏗️', status: 'active', countryId: 'india', itemCount: 320, path: 'commodities', color: 'from-orange-500/20 to-amber-600/20' },
  { id: 'cat_5', name: 'Real Estate', slug: 'realestate', description: 'Commercial property nodes and yield-bearing assets.', icon: '🏢', status: 'active', countryId: 'india', itemCount: 150, path: 'realestate', color: 'from-blue-500/20 to-cyan-600/20' },
  { id: 'cat_creator', name: 'Creator Investments', slug: 'creators', description: 'Invest in creators and share their revenue yield.', icon: '💎', status: 'active', countryId: 'india', itemCount: 412, path: 'creators', color: 'from-blue-400/20 to-indigo-600/20' },
];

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
  },
  {
    id: 'inv_2',
    creatorId: 'c2',
    creatorName: 'Tech Insights Weekly',
    title: 'AI Series Brand Sponsorship Stake',
    platform: 'Podcast',
    category: 'BrandPromotion',
    investmentRequired: 75000,
    expectedRevenue: 180000,
    investorShare: 60,
    platformFee: 20,
    description: 'Direct investment into the production of the 12-part AI Revolution podcast series. Includes share of all sponsorship revenue.',
    isLive: false,
    creatorPlatformLink: 'https://podcasts.tech/weekly',
    status: 'active',
    createdAt: new Date().toISOString(),
    images: ['https://picsum.photos/seed/inv2/800/400']
  }
];

export const COUNTRY_MARKETPLACE_CONFIGS: Record<string, CountryMarketplace> = {
  'india': {
    country: 'India',
    countryCode: 'IN',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-IND-847',
    categories: ['cat_1', 'cat_2', 'cat_3', 'cat_4', 'cat_5', 'cat_creator']
  },
  'germany': {
    country: 'Germany',
    countryCode: 'DE',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-DEU-912',
    categories: ['cat_1', 'cat_creator']
  },
  'usa': {
    country: 'United States',
    countryCode: 'US',
    status: 'OPERATIONAL',
    payoutKey: 'PROTO-SEC-USA-112',
    categories: ['cat_1', 'cat_creator']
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
