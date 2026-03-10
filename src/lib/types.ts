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
  brand?: string;
  reviews?: number;
  stockStatus?: 'In Stock' | 'Low Stock' | 'Out of Stock';
  originalPrice?: string;
  discount?: string;
  colorOptions?: string[];
  sizeOptions?: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  banner: string;
  logo: string;
  cuisine: string[];
  rating: number;
  deliveryTime: string;
  minOrder: string;
  offer?: string;
}

export interface Flight {
  id: string;
  from: string;
  to: string;
  airline: string;
  date: string;
  duration: string;
  price: string;
  crypto: string;
  seatsLeft: number;
}

export interface Event {
  id: string;
  name: string;
  type: 'Concert' | 'Tech' | 'Workshop' | 'Meetup';
  date: string;
  location: string;
  vipPrice: string;
  generalPrice: string;
  remaining: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  region: string;
  regionId: string;
  country: string;
  countryCode: string;
  walletBalance: {
    eth: string;
    usd: string;
    btc: string;
    usdt: string;
  };
  stats: {
    classesCompleted: number;
    hoursLearned: number;
    streak: number;
  };
}

export interface ClassSession {
  id: string;
  subject: string;
  teacherId: string;
  teacherName: string;
  teacherAvatar: string;
  startTime: string;
  duration: number;
  type: 'private' | 'group';
  status: 'confirmed' | 'pending' | 'rescheduled';
  paidAmount: string;
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'payment';
  description: string;
  amount: string;
  currency: string;
  usdValue: string;
  timestamp: string;
  status: 'confirmed' | 'pending';
  hash: string;
}

export interface MarketplaceOrder {
  id: string;
  category: string;
  item: string;
  store: string;
  date: string;
  amount: string;
  status: string;
}

export interface ForumThread {
  id: string;
  title: string;
  preview: string;
  author: {
    name: string;
    avatar: string;
    role: 'Student' | 'Teacher' | 'Moderator' | 'Admin';
    region: string;
    country: string;
  };
  category: string;
  regionId: string;
  views: number;
  replies: number;
  likes: number;
  timestamp: string;
  isPinned?: boolean;
  isVip?: boolean;
  isSolved?: boolean;
  isHot?: boolean;
  tags: string[];
}

export interface ForumReply {
  id: string;
  threadId: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: 'Student' | 'Teacher' | 'Moderator' | 'Admin';
    region: string;
    country: string;
    postsCount: number;
    memberSince: string;
  };
  likes: number;
  timestamp: string;
  isBestAnswer?: boolean;
  quote?: {
    author: string;
    text: string;
  };
}
