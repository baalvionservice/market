
export const REGIONS = [
  { id: 'na', name: 'North America', color: '#6C63FF', countries: ['USA', 'Canada', 'Mexico', 'Cuba', 'Jamaica', 'Panama', 'Bahamas'] },
  { id: 'eu', name: 'Europe', color: '#00D4FF', countries: ['Germany', 'France', 'UK', 'Italy', 'Spain', 'Netherlands', 'Sweden'] },
  { id: 'as', name: 'Asia', color: '#00E676', countries: ['Japan', 'China', 'South Korea', 'India', 'Thailand', 'Vietnam', 'Singapore'] },
  { id: 'sa', name: 'South America', color: '#FFD600', countries: ['Brazil', 'Argentina', 'Chile', 'Colombia', 'Peru', 'Ecuador', 'Uruguay'] },
  { id: 'af', name: 'Africa', color: '#FF6584', countries: ['Nigeria', 'Egypt', 'South Africa', 'Kenya', 'Morocco', 'Ghana', 'Ethiopia'] },
  { id: 'oc', name: 'Oceania', color: '#FF3D57', countries: ['Australia', 'New Zealand', 'Fiji', 'Papua New Guinea', 'Samoa', 'Tonga', 'Vanuatu'] },
  { id: 'me', name: 'Middle East', color: '#A0A0B8', countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Israel', 'Jordan', 'Kuwait', 'Oman'] },
];

export const TEACHERS = Array.from({ length: 343 }).map((_, i) => {
  const region = REGIONS[i % 7];
  const country = region.countries[i % 7];
  return {
    id: `teacher-${i}`,
    name: `Master ${['Satoshi', 'Ada', 'Vitalik', 'Grace', 'Alan', 'Linus'][i % 6]} ${i}`,
    region: region.name,
    country: country,
    subject: ['Blockchain Engineering', 'Quantum Computing', 'Global Markets', 'Deep Learning', 'Biotech Ethics'][i % 5],
    price_crypto: (Math.random() * 0.5 + 0.01).toFixed(3),
    currency: ['BTC', 'ETH', 'USDT'][i % 3],
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    students_count: Math.floor(Math.random() * 5000 + 100),
    avatar_url: `https://picsum.photos/seed/teacher-${i}/200/200`,
    bio: "Global thought leader in emerging technologies and decentralized systems.",
    is_live: Math.random() > 0.8
  };
});

export const PRODUCTS = Array.from({ length: 100 }).map((_, i) => ({
  id: `product-${i}`,
  name: `Nexus ${['Elite Hoodie', 'Cyber Grains', 'Orbital Flight', 'Gala Token', 'Pure Gold'][i % 5]}`,
  category: ['Clothing', 'Food', 'Travel', 'Events', 'Commodities'][i % 5],
  price: (Math.random() * 1000 + 10).toFixed(2),
  crypto_price: (Math.random() * 0.1 + 0.001).toFixed(4),
  image_url: `https://picsum.photos/seed/product-${i}/600/400`,
  rating: (Math.random() * 2 + 3).toFixed(1)
}));

export const FORUM_POSTS = Array.from({ length: 50 }).map((_, i) => ({
  id: `post-${i}`,
  title: `The future of ${['Trade', 'Education', 'Privacy', 'Economy'][i % 4]} in ${REGIONS[i % 7].name}`,
  author: `User_${i}`,
  region: REGIONS[i % 7].name,
  likes: Math.floor(Math.random() * 1000),
  comments: Math.floor(Math.random() * 200),
  timestamp: new Date().toISOString()
}));

export const TICKER_DATA = [
  { pair: 'BTC/USDT', price: '94,231.42', change: '+2.4%' },
  { pair: 'ETH/USDT', price: '3,124.89', change: '-0.8%' },
  { pair: 'SOL/USDT', price: '198.45', change: '+5.1%' },
  { pair: 'BNB/USDT', price: '642.12', change: '+1.2%' },
  { pair: 'AVAX/USDT', price: '45.78', change: '+0.5%' },
  { pair: 'LINK/USDT', price: '18.90', change: '-2.1%' },
];
