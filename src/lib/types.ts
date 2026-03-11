export type UserRole = 'SUPER_ADMIN' | 'TEACHER' | 'SELLER' | 'STUDENT';

export interface Region {
  id: string;
  name: string;
  icon: string;
  teachers: number;
  sessions: number;
  color: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  region: string;
  students: number;
  sessions: number;
  sales: string;
  rating: number;
  avatar: string;
  isLive: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  region: string;
  rating: number;
  purchases: number;
  seller: string;
  image?: string;
  discount?: string;
  originalPrice?: string;
  crypto_price?: string;
}

export interface Session {
  id: string;
  title: string;
  teacherName: string;
  region: string;
  viewers: number;
  isLive: boolean;
}