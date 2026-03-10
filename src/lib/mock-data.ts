export const REGIONS = [
  { id: 'na', name: 'North America', color: '#3b82f6', countries: ['USA', 'Canada', 'Mexico', 'Panama'] },
  { id: 'eu', name: 'Europe', color: '#6366f1', countries: ['Germany', 'France', 'UK', 'Netherlands'] },
  { id: 'as', name: 'Asia', color: '#10b981', countries: ['Japan', 'China', 'Singapore', 'Thailand'] },
  { id: 'sa', name: 'South America', color: '#f59e0b', countries: ['Brazil', 'Argentina', 'Chile', 'Colombia'] },
  { id: 'af', name: 'Africa', color: '#ef4444', countries: ['Nigeria', 'Egypt', 'South Africa', 'Kenya'] },
  { id: 'oc', name: 'Oceania', color: '#14b8a6', countries: ['Australia', 'New Zealand', 'Fiji'] },
  { id: 'me', name: 'Middle East', color: '#8b5cf6', countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Israel'] },
];

export const TEACHERS = Array.from({ length: 343 }).map((_, i) => {
  const region = REGIONS[i % 7];
  const country = region.countries[i % region.countries.length];
  
  // Deterministic values based on index to prevent hydration mismatch
  const ratingVal = (3.8 + (i * 0.13) % 1.2).toFixed(1);
  const studentsVal = 100 + (i * 47) % 15000;
  const priceVal = (0.05 + (i * 0.007) % 0.5).toFixed(3);
  
  return {
    id: `teacher-${i}`,
    name: `Operator_${1000 + i}`,
    region: region.name,
    country: country,
    subject: ['Cryptographic Defense', 'Zero-Day Research', 'Protocol Auditing', 'Deep Learning Ops', 'Network Exploitation'][i % 5],
    price_crypto: priceVal,
    currency: ['BTC', 'ETH', 'SOL'][i % 3],
    rating: ratingVal,
    students_count: studentsVal,
    avatar_url: `https://picsum.photos/seed/operator-${i}/200/200`,
    bio: "Specialized in sub-grid communication and high-frequency trade protocol security.",
    is_live: i % 12 === 0
  };
});

export const PRODUCTS = Array.from({ length: 100 }).map((_, i) => {
  // Deterministic values
  const priceVal = (120 + (i * 15.5) % 2500).toFixed(2);
  const cryptoVal = (0.005 + (i * 0.0013) % 0.15).toFixed(4);
  const ratingVal = (4.0 + (i * 0.09) % 1.0).toFixed(1);

  return {
    id: `product-${i}`,
    name: `Nexus ${['Encryption Core', 'Encrypted Payload', 'Satellite Uplink', 'Node Access Token', 'Cold Storage V9'][i % 5]}`,
    category: ['Software', 'Hardware', 'Bandwidth', 'Access', 'Security'][i % 5],
    price: priceVal,
    crypto_price: cryptoVal,
    image_url: `https://picsum.photos/seed/intel-${i}/600/400`,
    rating: ratingVal
  };
});

// Fixed base timestamp for deterministic dates (Jan 1, 2024)
const BASE_TIMESTAMP = 1704067200000;

export const FORUM_POSTS = Array.from({ length: 50 }).map((_, i) => ({
  id: `post-${i}`,
  title: `Protocol Analysis: ${['Quantum Threat', 'Node Rebalancing', 'Privacy Layers', 'Global Arbitrage'][i % 4]} in ${REGIONS[i % 7].name}`,
  author: `Ghost_User_${100 + i}`,
  region: REGIONS[i % 7].name,
  likes: (i * 85) % 1200,
  comments: (i * 12) % 350,
  timestamp: new Date(BASE_TIMESTAMP - i * 86400000).toISOString()
}));

export const TICKER_DATA = [
  { pair: 'BTC/USDT', price: '94,231.42', change: '+2.4%' },
  { pair: 'ETH/USDT', price: '3,124.89', change: '-0.8%' },
  { pair: 'SOL/USDT', price: '198.45', change: '+5.1%' },
  { pair: 'BNB/USDT', price: '642.12', change: '+1.2%' },
  { pair: 'AVAX/USDT', price: '45.78', change: '+0.5%' },
  { pair: 'LINK/USDT', price: '18.90', change: '-2.1%' },
];
