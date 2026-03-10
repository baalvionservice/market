export interface Region {
  id: string;
  name: string;
  color: string;
  icon: string;
  desc?: string;
}

export interface Teacher {
  id: string;
  name: string;
  region: string;
  regionId: string;
  country: string;
  countryCode: string;
  subject: string;
  price_crypto: string;
  price_usd: string;
  currency: string;
  rating: string;
  reviewCount: number;
  students_count: number;
  avatar_url: string;
  bio: string;
  is_live: boolean;
  tags: string[];
  // Storefront specific fields
  longBio?: string;
  memberSince?: string;
  classesGiven?: number;
  hoursTaught?: number;
  totalEarned?: string;
  skills?: { name: string; level: number }[];
  languages?: string[];
  education?: { year: string; degree: string; institution: string }[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  crypto_price: string;
  image_url: string;
  rating: string;
  description?: string;
  pages?: number;
  hours?: number;
  downloads?: number;
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  region: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface TickerItem {
  pair: string;
  price: string;
  change: string;
}
