
import { Listing, MarketplaceCategory } from "./types";
import { Package, Shirt, Hotel, Ticket, Landmark, UtensilsCrossed, CreditCard } from "lucide-react";

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = [
  { id: 'commodities', name: 'Commodities', type: 'Physical', icon: Package, itemCount: 842, description: 'Raw materials, minerals, and physical trade goods.' },
  { id: 'clothing', name: 'Clothing', type: 'Digital', icon: Shirt, itemCount: 1240, description: 'Sourcing guides and textile manufacturer access.' },
  { id: 'hotels', name: 'Hotel Booking', type: 'Service', icon: Hotel, itemCount: 560, description: 'Discounted booking access and regional service nodes.' },
  { id: 'events', name: 'Event Booking', type: 'Service', icon: Ticket, itemCount: 320, description: 'Regional ticket access and booking assistance.' },
  { id: 'banking', name: 'Bank Transfer', type: 'Service', icon: Landmark, itemCount: 150, description: 'Cross-border payment guidance and legal aid.' },
  { id: 'food', name: 'Food Items', type: 'Digital', icon: UtensilsCrossed, itemCount: 890, description: 'Regional supplier intel and distribution guides.' },
  { id: 'gift-cards', name: 'Gift Cards', type: 'Digital', icon: CreditCard, itemCount: 2100, description: 'Country-specific digital cards and vouchers.' },
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: 'L-8472',
    title: 'High-Grade Lithium Concentrate',
    description: 'Bulk supply of high-purity lithium for battery manufacturing. Direct from mine source in South America.',
    region: 'Latin America & Caribbean',
    category: 'Commodities',
    userType: 'Professional',
    price: '15,000',
    cryptoPrice: '4.82',
    currency: 'ETH',
    timestamp: '2h ago',
    deliveryType: 'Physical',
    location: { country: 'Chile', city: 'Antofagasta' },
    seller: { id: 'S-1', name: 'Andes Mining Group', rating: 4.9, reputation: 1240, isVerified: true }
  },
  {
    id: 'L-9102',
    title: 'European Textile Sourcing Guide',
    description: 'Complete directory of 50+ verified eco-friendly garment manufacturers in Portugal and Italy. Includes direct contact logic.',
    region: 'Europe & Central Asia',
    category: 'Clothing',
    userType: 'Seller',
    price: '450',
    cryptoPrice: '450',
    currency: 'USDT',
    timestamp: '5h ago',
    deliveryType: 'Digital',
    location: { country: 'Portugal' },
    seller: { id: 'S-2', name: 'EuroThreads', rating: 4.8, reputation: 842, isVerified: true }
  },
  {
    id: 'L-1123',
    title: 'VIP Tokyo Luxury Suite Access',
    description: 'Exclusive 40% discount access for 5-star properties in Shinjuku and Ginza. Service booking handled by MU concierge.',
    region: 'East Asia & Pacific',
    category: 'Hotel Booking',
    userType: 'Professional',
    price: '1,200',
    cryptoPrice: '0.38',
    currency: 'ETH',
    timestamp: '1d ago',
    deliveryType: 'Service',
    location: { country: 'Japan', city: 'Tokyo' },
    seller: { id: 'S-3', name: 'Nippon Travel Nodes', rating: 5.0, reputation: 2100, isVerified: true }
  },
  {
    id: 'L-4456',
    title: 'MENA Payment Rail Intelligence',
    description: 'Consultation on legal cross-border crypto-to-fiat payment corridors in Dubai and Riyadh. Zero-delay protocols.',
    region: 'Middle East & North Africa',
    category: 'Bank Transfer',
    userType: 'Professional',
    price: '2,500',
    cryptoPrice: '2,500',
    currency: 'USDT',
    timestamp: '3h ago',
    deliveryType: 'Service',
    location: { country: 'UAE', city: 'Dubai' },
    seller: { id: 'S-4', name: 'Desert Capital', rating: 4.7, reputation: 560, isVerified: true }
  }
];
