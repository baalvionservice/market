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
