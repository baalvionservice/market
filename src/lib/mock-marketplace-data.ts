import { Product, Restaurant, Flight, Event } from "./types";

export const MARKETPLACE_PRODUCTS: Product[] = Array.from({ length: 100 }).map((_, i) => {
  const departments = ['Electronics', 'Books', 'Home & Kitchen', 'Sports & Fitness', 'Beauty & Health', 'Gaming'];
  const cat = departments[i % departments.length];
  const brands = ['Apple', 'Sony', 'Samsung', 'Logitech', 'NEXUS Store', 'Nike', 'Adidas', 'Ninja', 'Dyson'];
  const brand = brands[i % brands.length];
  
  const price = (20 + (i * 12.5) % 1500).toFixed(2);
  const crypto = (Number(price) / 2900).toFixed(4);
  const discount = i % 5 === 0 ? 'DEAL 🔥' : i % 8 === 0 ? 'BESTSELLER' : undefined;
  
  return {
    id: `m-prod-${i}`,
    name: `${brand} ${['Pro', 'Ultra', 'Elite', 'Max', 'Prime'][i % 5]} ${['Smartphone', 'Headphones', 'Laptop', 'Watch', 'Camera', 'Console'][i % 6]} — Edition ${2024 + (i % 3)}`,
    category: cat,
    brand: brand,
    price: price,
    crypto_price: crypto,
    image_url: `https://picsum.photos/seed/comm-${i}/600/600`,
    rating: (4.5 + (i * 0.01) % 0.5).toFixed(1),
    reviews: 10 + (i * 23) % 1000,
    stockStatus: i % 10 === 0 ? 'Low Stock' : 'In Stock',
    originalPrice: discount ? (Number(price) * 1.4).toFixed(2) : undefined,
    discount: discount,
    colorOptions: ['#000000', '#3b82f6', '#6C63FF'],
    sizeOptions: ['S', 'M', 'L', 'XL']
  };
});

export const FLASH_DEALS = MARKETPLACE_PRODUCTS.filter(p => p.discount === 'DEAL 🔥').slice(0, 8);

export const RESTAURANTS: Restaurant[] = [
  { id: 'res-1', name: 'BurgerNation', banner: 'https://picsum.photos/seed/burger/600/300', logo: '🍔', cuisine: ['Burger', 'American', 'Fast Food'], rating: 4.8, deliveryTime: '20-30 min', minOrder: '8 USDT', offer: '20% OFF first order' },
  { id: 'res-2', name: 'PizzaWorld', banner: 'https://picsum.photos/seed/pizza/600/300', logo: '🍕', cuisine: ['Pizza', 'Italian'], rating: 4.6, deliveryTime: '25-40 min', minOrder: '10 USDT' },
  { id: 'res-3', name: 'SushiMaster', banner: 'https://picsum.photos/seed/sushi/600/300', logo: '🍣', cuisine: ['Sushi', 'Asian'], rating: 4.9, deliveryTime: '30-45 min', minOrder: '15 USDT' },
  { id: 'res-4', name: 'HealthBowl', banner: 'https://picsum.photos/seed/salad/600/300', logo: '🥗', cuisine: ['Healthy', 'Salad'], rating: 4.7, deliveryTime: '15-25 min', minOrder: '12 USDT' },
  { id: 'res-5', name: 'TacoFiesta', banner: 'https://picsum.photos/seed/taco/600/300', logo: '🌮', cuisine: ['Mexican', 'Street Food'], rating: 4.5, deliveryTime: '20-35 min', minOrder: '8 USDT' },
  { id: 'res-6', name: 'CurryHouse', banner: 'https://picsum.photos/seed/curry/600/300', logo: '🍛', cuisine: ['Indian', 'Spicy'], rating: 4.8, deliveryTime: '25-40 min', minOrder: '10 USDT' },
];

export const POPULAR_ROUTES: Flight[] = [
  { id: 'fli-1', from: 'Mumbai 🇮🇳', to: 'Dubai 🇦🇪', airline: 'NEXUS Air', date: 'Mar 15', duration: '3h 20min', price: '180', crypto: '0.062', seatsLeft: 12 },
  { id: 'fli-2', from: 'Delhi 🇮🇳', to: 'Singapore 🇸🇬', airline: 'Global Jet', date: 'Mar 18', duration: '5h 45min', price: '220', crypto: '0.076', seatsLeft: 8 },
  { id: 'fli-3', from: 'Lagos 🇳🇬', to: 'London 🇬🇧', airline: 'SkyConnect', date: 'Mar 20', duration: '6h 30min', price: '450', crypto: '0.155', seatsLeft: 5 },
  { id: 'fli-4', from: 'Mexico City 🇲🇽', to: 'NYC 🇺🇸', airline: 'PanAmer', date: 'Mar 22', duration: '4h 10min', price: '280', crypto: '0.096', seatsLeft: 15 },
];

export const UPCOMING_EVENTS: Event[] = [
  { id: 'evt-1', name: 'Crypto Summit 2026', type: 'Tech', date: 'Mar 20 • 10:00 AM', location: 'Dubai, UAE', vipPrice: '100', generalPrice: '40', remaining: 142 },
  { id: 'evt-2', name: 'Global EdTech Conference', type: 'Workshop', date: 'Mar 25 • 2:00 PM', location: 'Online (Global)', vipPrice: '50', generalPrice: '20', remaining: 89 },
  { id: 'evt-3', name: 'NEXUS Music Festival', type: 'Concert', date: 'Apr 5 • 7:00 PM', location: 'Mumbai, India', vipPrice: '80', generalPrice: '30', remaining: 34 },
];
