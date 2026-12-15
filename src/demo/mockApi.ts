// Мок-API: перехватывает все запросы axios и отвечает локальными данными.
// Бэкенд и база данных для демонстрации фронтенда не нужны.
import axios from 'axios';
import { getStore, saveStore, loadStore, BOTS, ChatMsg, now, RECENT_MATCHES, TOP_HEROES } from './mockData';

loadStore();

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

function respond(config: any, data: any, status = 200) {
  return { data, status, statusText: 'OK', headers: {}, config, request: {} };
}

function parseBody(config: any) {
  if (!config || !config.data) return {};
  if (typeof config.data === 'string') {
    try {
      return JSON.parse(config.data);
    } catch {
      return {};
    }
  }
  return config.data;
}

function param(config: any, url: string, name: string) {
  if (config.params && config.params[name] !== undefined) return config.params[name];
  const m = url.match(new RegExp('[?&]' + name + '=([^&]+)'));
  return m ? decodeURIComponent(m[1]) : undefined;
}

const botBy = (id?: string) => (id ? BOTS.find((b) => b.steamId === id) : undefined);

export const mockAdapter = async (config: any) => {
  const url: string = config.url || '';
  const method = (config.method || 'get').toLowerCase();
  const store = getStore();
  await delay(220); // небольшая задержка, чтобы выглядело как настоящий запрос

  // Текущий пользователь
  if (url.includes('/api/players/me') && method === 'get') {
    return respond(config, store.me);
  }

  // Смена роли
  if (url.includes('/api/players/update-role') && method === 'put') {
    const role = param(config, url, 'role') || 'carry';
    store.me = { ...store.me, role };
    saveStore();
    return respond(config, store.me);
  }

  // Редактирование профиля (форма регистрации/изменения ника)
  if (url.includes('/api/players/update-profile') && (method === 'put' || method === 'post')) {
    const body = parseBody(config);
    store.me = { ...store.me, ...body };
    saveStore();
    return respond(config, store.me);
  }

  // Имитация синхронизации статистики с OpenDota
  if (url.includes('/api/players/update-opendota') && method === 'post') {
    store.me = { ...store.me, lastStatsUpdate: now() };
    saveStore();
    return respond(config, store.me);
  }

  // Последние игры игрока
  if (url.includes('/api/players/recent-matches') && method === 'get') {
    return respond(config, RECENT_MATCHES);
  }

  // Любимые герои (топ по количеству игр)
  if (url.includes('/api/players/top-heroes') && method === 'get') {
    return respond(config, TOP_HEROES);
  }

  // Выход
  if (url.includes('/api/players/logout')) {
    return respond(config, { ok: true });
  }

  // Следующий игрок для свайпа
  if (url.includes('/api/swipe/next') && method === 'get') {
    const minMmr = Number(param(config, url, 'minMmr') ?? 0);
    const maxMmr = Number(param(config, url, 'maxMmr') ?? 10000);
    const role = param(config, url, 'role');
    const minWinrate = Number(param(config, url, 'minWinrate') ?? 0);

    const pool = BOTS.filter(
      (b) =>
        !store.swiped.includes(b.steamId) &&
        b.mmr >= minMmr &&
        b.mmr <= maxMmr &&
        (!role || b.role === role) &&
        b.winrate >= minWinrate
    );
    if (pool.length === 0) return respond(config, { hasMore: false, player: null });
    return respond(config, { hasMore: true, player: pool[0] });
  }

  // Действие свайпа
  if (url.includes('/api/swipe/action') && method === 'post') {
    const body = parseBody(config);
    const id = body.targetSteamId;
    if (id && !store.swiped.includes(id)) store.swiped.push(id);
    const bot = botBy(id);
    const isMatch = !!(body.isLike && bot && bot.likesYou);
    if (isMatch && id && !store.matches.includes(id)) store.matches.push(id);
    saveStore();
    return respond(config, { isMatch, match: isMatch ? bot : null });
  }

  // Список мэтчей
  if (url.includes('/api/swipe/matches') && method === 'get') {
    const list = store.matches.map((id) => botBy(id)).filter(Boolean);
    return respond(config, list);
  }

  // История приватного чата
  if (url.includes('/api/chat/history') && method === 'get') {
    const partnerId = String(param(config, url, 'partnerId') || '');
    return respond(config, store.partnerChats[partnerId] || []);
  }

  // Общий чат
  if (url.includes('/api/chat/public-history') && method === 'get') {
    return respond(config, store.publicChat);
  }

  // Всё остальное — пустой успешный ответ, чтобы демо не падало
  return respond(config, {});
};

// Запоминаем отправленные в демо-чате сообщения, чтобы они не пропадали при переоткрытии
export function pushPartnerMessage(partnerId: string, msg: ChatMsg) {
  const s = getStore();
  if (!s.partnerChats[partnerId]) s.partnerChats[partnerId] = [];
  s.partnerChats[partnerId].push(msg);
  saveStore();
}

export function pushPublicMessage(msg: ChatMsg) {
  const s = getStore();
  s.publicChat.push(msg);
  saveStore();
}

export function installMockApi() {
  axios.defaults.adapter = mockAdapter as any;
}
