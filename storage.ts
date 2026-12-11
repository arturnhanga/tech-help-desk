import type { FeedbackVote, HistoryEntry, UserPreferences } from './types';

const KEYS = {
  favorites: 'techhelp_favorites_v1',
  history: 'techhelp_history_v1',
  feedback: 'techhelp_feedback_v1',
  preferences: 'techhelp_preferences_v1',
  vip: 'techhelp_vip_local_auth_v1',
} as const;

// Hash SHA-256 com prefixo de domínio para validação local de demonstração sem expor credenciais em texto simples.
const VIP_ACCESS_DIGEST =
  'de028a2abcdb9aea9cb507e48b61449aa469714cefdb866fd9a7f169f08af9ce';
const VIP_DOMAIN_SALT = 'techhelp-vip-v1';

const memoryFallback = new Map<string, string>();

export function isLocalStorageAvailable(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    const probeKey = '__techhelp_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

function readRaw(key: string): string | null {
  try {
    if (isLocalStorageAvailable()) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Fallback para memória quando o acesso ao localStorage está restrito.
  }
  return memoryFallback.get(key) ?? null;
}

function writeRaw(key: string, value: string): boolean {
  memoryFallback.set(key, value);
  try {
    if (isLocalStorageAvailable()) {
      window.localStorage.setItem(key, value);
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function removeRaw(key: string): void {
  memoryFallback.delete(key);
  try {
    if (isLocalStorageAvailable()) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignorar falha quando o armazenamento local não está disponível.
  }
}

function readJson<T>(key: string, fallback: T): T {
  const raw = readRaw(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// Favoritos
export function getFavorites(): string[] {
  const data = readJson<unknown>(KEYS.favorites, []);
  return Array.isArray(data) ? data.filter((id): id is string => typeof id === 'string') : [];
}

export function isFavorite(problemId: string): boolean {
  return getFavorites().includes(problemId);
}

export function toggleFavorite(problemId: string): string[] {
  const current = getFavorites();
  const next = current.includes(problemId)
    ? current.filter((id) => id !== problemId)
    : [problemId, ...current];
  writeRaw(KEYS.favorites, JSON.stringify(next));
  return next;
}

export function clearFavorites(): void {
  writeRaw(KEYS.favorites, JSON.stringify([]));
}

// Histórico de consultas
export function getHistory(): HistoryEntry[] {
  const data = readJson<unknown>(KEYS.history, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item): item is HistoryEntry =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as HistoryEntry).problemId === 'string' &&
      typeof (item as HistoryEntry).viewedAt === 'string'
  );
}

export function recordHistory(problemId: string): HistoryEntry[] {
  const existing = getHistory().filter((entry) => entry.problemId !== problemId);
  const next: HistoryEntry[] = [
    { problemId, viewedAt: new Date().toISOString() },
    ...existing,
  ].slice(0, 30);
  writeRaw(KEYS.history, JSON.stringify(next));
  return next;
}

export function clearHistory(): void {
  writeRaw(KEYS.history, JSON.stringify([]));
}

// Avaliações ("Sim, ajudou" / "Não resolveu")
export function getAllFeedback(): Record<string, FeedbackVote> {
  const data = readJson<unknown>(KEYS.feedback, {});
  if (typeof data !== 'object' || data === null) return {};
  return data as Record<string, FeedbackVote>;
}

export function getProblemFeedback(problemId: string): FeedbackVote | null {
  const all = getAllFeedback();
  const vote = all[problemId];
  return vote === 'helpful' || vote === 'not_helpful' ? vote : null;
}

export function setProblemFeedback(problemId: string, vote: FeedbackVote): void {
  const all = getAllFeedback();
  all[problemId] = vote;
  writeRaw(KEYS.feedback, JSON.stringify(all));
}

// Preferências locais
export function getPreferences(): UserPreferences {
  const data = readJson<Partial<UserPreferences>>(KEYS.preferences, {});
  return {
    textSize: data.textSize === 'large' ? 'large' : 'normal',
  };
}

export function savePreferences(prefs: UserPreferences): void {
  writeRaw(KEYS.preferences, JSON.stringify(prefs));
  applyPreferencesToDocument(prefs);
}

export function applyPreferencesToDocument(prefs: UserPreferences): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (prefs.textSize === 'large') {
    root.classList.add('text-scale-large');
  } else {
    root.classList.remove('text-scale-large');
  }
}

// Acesso VIP local (sem armazenar palavras-passe ou dados sensíveis)
export interface VipLocalState {
  unlocked: boolean;
  authorizedAt: string;
}

export function getVipAccess(): VipLocalState | null {
  const data = readJson<Partial<VipLocalState> | null>(KEYS.vip, null);
  if (data && data.unlocked === true && typeof data.authorizedAt === 'string') {
    return {
      unlocked: true,
      authorizedAt: data.authorizedAt,
    };
  }
  return null;
}

async function computeSha256Hex(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return '';
}

export async function verifyAndUnlockVip(
  username: string,
  password: string
): Promise<boolean> {
  const cleanUser = username.trim();
  if (!cleanUser || !password) return false;

  const candidate = `${VIP_DOMAIN_SALT}:${cleanUser}:${password}`;
  const digest = await computeSha256Hex(candidate);

  if (digest === VIP_ACCESS_DIGEST) {
    const state: VipLocalState = {
      unlocked: true,
      authorizedAt: new Date().toISOString(),
    };
    writeRaw(KEYS.vip, JSON.stringify(state));
    return true;
  }

  return false;
}

export function revokeVipAccess(): void {
  removeRaw(KEYS.vip);
}
