/**
 * @fileOverview Centralized mock data repository for Market Underworld.
 */

export const REGIONS = [
  { id: 'sas', name: 'South Asia', flag: '🌿', teachers: 22, students: 128 },
  { id: 'eap', name: 'East Asia', flag: '🌏', teachers: 82, students: 942 },
  { id: 'eca', name: 'Europe', flag: '🌍', teachers: 104, students: 1120 },
  { id: 'nam', name: 'North America', flag: '🗽', teachers: 58, students: 680 },
];

export const TOP_TEACHERS = [
  { id: '1', name: 'Priya Sharma', subject: 'Chemistry', rate: '12 USDT', rating: '4.9', avatar: 'https://picsum.photos/seed/p1/100/100', country: 'IN' },
  { id: '2', name: 'Yuki Tanaka', subject: 'Calculus', rate: '0.02 ETH', rating: '4.9', avatar: 'https://picsum.photos/seed/p2/100/100', country: 'JP' },
  { id: '3', name: 'James Wright', subject: 'Physics', rate: '35 USDT', rating: '4.8', avatar: 'https://picsum.photos/seed/p3/100/100', country: 'ZA' },
  { id: '4', name: 'Emily Chen', subject: 'Coding', rate: '0.015 ETH', rating: '4.7', avatar: 'https://picsum.photos/seed/p4/100/100', country: 'SG' },
];

export const MARKET_TICKER = [
  { pair: 'BTC', price: '62,450', change: '+1.8%', pos: true },
  { pair: 'ETH', price: '3,180', change: '+4.2%', pos: true },
  { pair: 'SOL', price: '198', change: '-2.1%', pos: false },
];

export const TERMINAL_LINES = [
  "> platform.status()",
  "✓ All systems operational",
  "> market.stats()",
  "Students online:    247",
  "Classes live:        12",
  "Orders processing:    8",
  "ETH processed:  847.32",
  "> top.teachers()",
  "#1  Priya Sharma    ⭐ 4.9",
  "#2  Yuki Tanaka     ⭐ 4.9",
  "#3  James Wright    ⭐ 4.8",
  "> _"
];
