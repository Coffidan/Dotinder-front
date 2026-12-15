// Демо-данные для показа фронтенда без бэкенда и базы данных.
// Аккаунт владельца взят из его профиля, боты придуманы для примера свайпов.

export interface Profile {
  steamId: string;
  nickname: string;
  avatarUrl: string;
  mmr: number;
  winrate: number;
  rankTier: number;
  leaderboardRank?: number | null;
  role?: string;
  lastLogin?: string;
  lastStatsUpdate?: string;
  firstName?: string;
  lastName?: string;
  age?: number | null;
  lookingFor?: string;
  description?: string;
}

export interface Bot {
  steamId: string;
  nickname: string;
  mmr: number;
  winrate: number;
  rankTier: number;
  leaderboardRank?: number | null;
  role: string;
  avatarUrl: string;
  likesYou: boolean;
  description?: string;
}

export interface ChatMsg {
  senderId: string;
  sender?: string;
  senderNickname?: string;
  recipientId?: string;
  recipient?: string;
  content: string;
  timestamp: string;
}

// Аккаунт владельца (данные из его профиля в базе)
export const ME: Profile = {
  steamId: '76561199170587267',
  nickname: 'Diolent',
  avatarUrl: 'https://avatars.akamai.steamstatic.com/fdb7735813ec357bbc9561488a5c5d3edb067895_full.jpg',
  mmr: 4001,
  winrate: 49.88,
  rankTier: 62,
  leaderboardRank: null,
  role: '',
  lastLogin: '2026-11-26T11:24:23',
  lastStatsUpdate: '2026-11-22T15:09:46',
  firstName: '',
  lastName: '',
  age: null,
  lookingFor: '',
  description: '',
};

// Боты для свайпов
export const BOTS: Bot[] = [
  {
    steamId: '76561198010000001',
    nickname: 'Nix',
    mmr: 3180,
    winrate: 52.4,
    rankTier: 55,
    role: 'mid',
    avatarUrl: '/avatars/nix.jpg',
    likesYou: true,
    description: 'Ищу тиммейта для рейтинга вечерами, спокойный микрофон.',
  },
  {
    steamId: '76561198010000002',
    nickname: 'Shadow',
    mmr: 4620,
    winrate: 55.1,
    rankTier: 71,
    role: 'carry',
    avatarUrl: '/avatars/shadow.jpg',
    likesYou: true,
    description: 'Играю на керри, беру темп. Ищу саппорта для фана и побед.',
  },
  {
    steamId: '76561198010000003',
    nickname: 'Bulat',
    mmr: 2560,
    winrate: 50.2,
    rankTier: 44,
    role: 'offlane',
    avatarUrl: '/avatars/bulat.jpg',
    likesYou: false,
    description: 'Оффлейн-танк, люблю инициацию. Без токсичности.',
  },
  {
    steamId: '76561198010000004',
    nickname: 'Mira',
    mmr: 1980,
    winrate: 51.8,
    rankTier: 33,
    role: 'support',
    avatarUrl: '/avatars/mira.jpg',
    likesYou: true,
    description: 'Саппорт, варды и хил. Ищу для фана и душевных каток.',
  },
  {
    steamId: '76561198010000005',
    nickname: 'Kratos',
    mmr: 5210,
    winrate: 58.3,
    rankTier: 81,
    leaderboardRank: 1842,
    role: 'hard_support',
    avatarUrl: '/avatars/kratos.jpg',
    likesYou: true,
    description: 'Хард саппорт, играю дисциплинированно. Нужен керри в пару.',
  },
  {
    steamId: '76561198010000006',
    nickname: 'Frost',
    mmr: 3890,
    winrate: 48.9,
    rankTier: 62,
    role: 'mid',
    avatarUrl: '/avatars/frost.jpg',
    likesYou: false,
    description: 'Мид-роумер, ищу компанию на вечерние катки.',
  },
];

export interface RecentMatch {
  matchId: number;
  hero: string;
  result: 'win' | 'loss';
  durationSec: number;
  kills: number;
  deaths: number;
  assists: number;
}

export interface HeroStat {
  hero: string;
  games: number;
  winrate: number;
}

// Последние игры (демо-данные; в боевой версии приходят из OpenDota)
export const RECENT_MATCHES: RecentMatch[] = [
  { matchId: 9102892830, hero: 'Outworld Destroyer', result: 'loss', durationSec: 1994, kills: 8, deaths: 10, assists: 6 },
  { matchId: 9101515524, hero: 'Shadow Fiend', result: 'win', durationSec: 2386, kills: 9, deaths: 13, assists: 18 },
  { matchId: 9101463112, hero: 'Shadow Fiend', result: 'loss', durationSec: 1604, kills: 10, deaths: 5, assists: 8 },
  { matchId: 9100120455, hero: 'Juggernaut', result: 'win', durationSec: 1830, kills: 14, deaths: 4, assists: 9 },
  { matchId: 9099841207, hero: 'Invoker', result: 'win', durationSec: 2210, kills: 11, deaths: 6, assists: 15 },
];

// Любимые герои — топ-3 по количеству игр (демо-данные)
export const TOP_HEROES: HeroStat[] = [
  { hero: 'Shadow Fiend', games: 418, winrate: 53.1 },
  { hero: 'Invoker', games: 276, winrate: 51.4 },
  { hero: 'Juggernaut', games: 189, winrate: 55.2 },
];

export const now = () => new Date().toISOString();
const minsAgo = (m: number) => new Date(Date.now() - m * 60000).toISOString();

interface Store {
  me: Profile;
  swiped: string[];
  matches: string[];
  partnerChats: Record<string, ChatMsg[]>;
  publicChat: ChatMsg[];
}

const KEY = 'dotinder_demo_v2';

const seed = (): Store => ({
  me: { ...ME },
  swiped: [],
  // Два готовых мэтча, чтобы раздел «Мэтчи» не был пустым
  matches: ['76561198010000001', '76561198010000002'],
  partnerChats: {
    '76561198010000001': [
      { senderId: '76561198010000001', content: 'Привет! Видел твой профиль, го пару каток?', timestamp: minsAgo(42) },
      { senderId: ME.steamId, content: 'Привет, давай вечером после 20:00', timestamp: minsAgo(38) },
      { senderId: '76561198010000001', content: 'Отлично, договорились', timestamp: minsAgo(35) },
    ],
    '76561198010000002': [
      { senderId: '76561198010000002', content: 'Го на керри, я темп возьму', timestamp: minsAgo(20) },
    ],
  },
  publicChat: [
    { senderId: '76561198010000004', senderNickname: 'Mira', content: 'Всем привет! Кто собирает пати на вечер?', timestamp: minsAgo(120) },
    { senderId: '76561198010000005', senderNickname: 'Kratos', content: 'Нужен мид, есть место в пати', timestamp: minsAgo(85) },
    { senderId: '76561198010000002', senderNickname: 'Shadow', content: 'Керри 4.6к, ищу саппорта', timestamp: minsAgo(60) },
  ],
});

let store: Store = seed();

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) store = { ...seed(), ...JSON.parse(raw) };
  } catch {
    store = seed();
  }
  return store;
}

export function saveStore() {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* демо-режим: если localStorage недоступен, просто держим данные в памяти */
  }
}

export function getStore(): Store {
  return store;
}

export function resetStore() {
  store = seed();
  saveStore();
}
