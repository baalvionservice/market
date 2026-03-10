export interface Region {
  id: string;
  name: string;
  color: string;
  countries: string[];
}

export interface Teacher {
  id: string;
  name: string;
  region: string;
  country: string;
  subject: string;
  price_crypto: string;
  currency: string;
  rating: string;
  students_count: number;
  avatar_url: string;
  bio: string;
  is_live: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  crypto_price: string;
  image_url: string;
  rating: string;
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