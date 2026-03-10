export const REGIONS = [
  { id: 'na', name: 'North America', color: '#22c55e', countries: ['USA', 'Canada', 'Mexico', 'Panama'] },
  { id: 'eu', name: 'Europe', color: '#22d3ee', countries: ['Germany', 'France', 'UK', 'Netherlands'] },
  { id: 'as', name: 'Asia', color: '#f97316', countries: ['Japan', 'China', 'Singapore', 'Thailand'] },
  { id: 'sa', name: 'South America', color: '#e11d48', countries: ['Brazil', 'Argentina', 'Chile', 'Colombia'] },
  { id: 'af', name: 'Africa', color: '#ef4444', countries: ['Nigeria', 'Egypt', 'South Africa', 'Kenya'] },
  { id: 'oc', name: 'Oceania', color: '#22c55e', countries: ['Australia', 'New Zealand', 'Fiji'] },
  { id: 'me', name: 'Middle East', color: '#22d3ee', countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Israel'] },
];

export const TEACHERS = Array.from({ length: 343 }).map((_, i) => {
  const region = REGIONS[i % 7];
  const country = region.countries[i % region.countries.length];
  return {
    id: `teacher-${i}`,
    name: `Operator_${i}`,
    region: region.name,
    country: country,
    subject: ['Cryptographic Defense', 'Zero-Day Research', 'Protocol Auditing', 'Deep Learning Ops', 'Network Exploitation'][i % 5],
    price_crypto: (Math.random() * 0.5 + 0.05).toFixed(3),
    currency: ['BTC', 'ETH', 'SOL'][i % 3],
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    students_count: Math.floor(Math.random() * 5000 + 100),
    avatar_url: `https://picsum.photos/seed/operator-${i}/200/200`,
    bio: "Specialized in sub-grid communication and high-frequency trade protocol security.",
    is_live: Math.random() > 0.85
  };
});

export const PRODUCTS = Array.from({ length: 100 }).map((_, i) => ({
  id: `product-${i}`,
  name: `Nexus ${['Encryption Core', 'Encrypted Payload', 'Satellite Uplink', 'Node Access Token', 'Cold Storage V9'][i % 5]}`,
  category: ['Software', 'Hardware', 'Bandwidth', 'Access', 'Security'][i % 5],
  price: (Math.random() * 1000 + 50).toFixed(2),
  crypto_price: (Math.random() * 0.1 + 0.005).toFixed(4),
  image_url: `https://picsum.photos/seed/intel-${i}/600/400`,
  rating: (Math.random() * 2 + 3).toFixed(1)
}));

export const FORUM_POSTS = Array.from({ length: 50 }).map((_, i) => ({
  id: `post-${i}`,
  title: `Protocol Analysis: ${['Quantum Threat', 'Node Rebalancing', 'Privacy Layers', 'Global Arbitrage'][i % 4]} in ${REGIONS[i % 7].name}`,
  author: `Ghost_User_${i}`,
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