
export interface Region {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  region: string;
  category: 'Product' | 'Service' | 'Trade' | 'Collaboration';
  userType: 'Professional' | 'Developer' | 'Researcher' | 'Teacher';
  price?: string;
  timestamp: string;
}

export interface Thread {
  id: string;
  title: string;
  authorRole: string;
  replies: number;
  views: number;
  timestamp: string;
  country: string;
  regionId: string;
}

export interface PremiumPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}
