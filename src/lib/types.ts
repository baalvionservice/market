export type UserRole = 'SUPER_ADMIN' | 'TEACHER' | 'SELLER' | 'STUDENT';

export interface Region {
  id: string;
  name: string;
  icon: string;
  teachers: number;
  sessions: number;
  color: string;
  countries: string[];
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  region: string;
  regionId: string;
  country: string;
  countryCode: string;
  students: number;
  sessions: number;
  sales: string;
  rating: number;
  avatar: string;
  isLive: boolean;
  bio?: string;
  tags?: string[];
  status?: 'active' | 'suspended' | 'pending';
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  crypto_price: string;
  category: string;
  region: string;
  regionId: string;
  country: string;
  rating: number;
  purchases: number;
  seller: string;
  sellerVerified: boolean;
  stock?: number;
  discount?: string;
  originalPrice?: string;
  status?: 'approved' | 'pending' | 'removed';
  // Specialized fields
  location?: string;
  quantity?: string;
  brand?: string;
  condition?: string;
  metadata?: Record<string, any>;
  // YouTube Specific
  type?: 'service' | 'asset' | 'investment';
  creator_name?: string;
  youtube_channel_link?: string;
  investment_amount?: number;
  expected_revenue?: number;
  platform_fee?: number;
  investor_share?: number;
  is_live?: boolean;
  stream_link?: string;
  stream_start_time?: string;
  revenue_generated?: number;
}

export interface MarketplaceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  itemCount: number;
  path: string;
  color: string;
  slug: string;
  status: string;
  countryId: string;
}

export interface CountryMarketplace {
  country: string;
  countryCode: string;
  status: 'OPERATIONAL' | 'OFFLINE' | 'MAINTENANCE';
  categories: string[]; // List of active category IDs
  payoutKey: string;
}

export interface Session {
  id: string;
  title: string;
  teacherName: string;
  region: string;
  regionId: string;
  country: string;
  viewers: number;
  isLive: boolean;
  duration?: string;
  promotedProduct?: string;
  startTime: string;
}

export interface UserIdentity {
  ip: string;
  country: string;
  countryCode: string;
  region: string;
  regionId: string;
  city: string;
  language: string;
  timezone: string;
  detectedAt: string;
}

export interface SimulationStats {
  totalUsers: number;
  onlineUsers: number;
  activeTeachers: number;
  activeSellers: number;
  totalListings: number;
  activeSessions: number;
  dailyOrders: number;
  totalVolumeEth: string;
  totalRevenueUsdt: string;
  avgOrderValue: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  region: string;
  regionId: string;
  country: string;
  avatar: string;
  joinedDate: string;
  status: 'active' | 'suspended';
}

export interface MarketplaceOrder {
  id: string;
  buyer_id: string;
  seller_id: string;
  listing_id: string;
  item: string;
  category: string;
  store: string;
  date: string;
  amount: string;
  status: 'Preparing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
}

export interface ListingReview {
  id: string;
  listing_id: string;
  buyer_name: string;
  rating: number;
  text: string;
  date: string;
}