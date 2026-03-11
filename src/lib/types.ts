
export type RegionId = 'eap' | 'eca' | 'lac' | 'men' | 'nam' | 'sas' | 'ssa' | 'global';

export interface Region {
  id: RegionId;
  name: string;
  icon: string;
  description: string;
  color?: string;
  desc?: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  region: string;
  category: 'Commodities' | 'Clothing' | 'Hotel Booking' | 'Event Booking' | 'Bank Transfer' | 'Food Items' | 'Gift Cards';
  userType: 'Professional' | 'Developer' | 'Researcher' | 'Teacher' | 'Seller';
  price: string;
  cryptoPrice: string;
  currency: string;
  timestamp: string;
  deliveryType: 'Digital' | 'Physical' | 'Service';
  seller: {
    id: string;
    name: string;
    rating: number;
    reputation: number;
    isVerified: boolean;
  };
  location: {
    country: string;
    city?: string;
  };
  image?: string;
}

export interface MarketplaceCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
  itemCount: number;
  type: 'Physical' | 'Digital' | 'Service';
}

export interface Transaction {
  id: string;
  type: 'payment' | 'received' | 'escrow';
  description: string;
  amount: string;
  currency: string;
  usdValue: string;
  timestamp: string;
  status: 'pending' | 'confirmed' | 'escrow_held' | 'released' | 'disputed';
  hash: string;
}

export interface PremiumPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  region: string;
  regionId: RegionId;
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
  longBio?: string;
  memberSince?: string;
  classesGiven?: number;
  hoursTaught?: number;
  totalEarned?: string;
  is_live: boolean;
  tags: string[];
  skills?: { name: string; level: number }[];
  education?: { year: string; degree: string; institution: string }[];
}
