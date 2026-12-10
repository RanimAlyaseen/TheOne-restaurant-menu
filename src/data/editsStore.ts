import { EMPTY_EDITS, type MenuEdits } from '../domain/edits';
import { parseEdits } from '../lib/edits';
import { onlineConfig } from './onlineConfig';
import { SupabaseEditsStore } from './supabaseEditsStore';

/**
 * Where admin changes are kept (ADR-023). The menu and the admin panel only
 * know this interface, so the demo store below can be swapped for an online
 * one (Supabase) without touching the UI.
 */
export interface EditsStore {
  /** `demo`: changes stay in this browser only. `online`: shared with every guest. */
  readonly mode: 'demo' | 'online';
  load(): Promise<MenuEdits>;
  save(edits: MenuEdits): Promise<void>;
  /** Calls back when the edits change (another tab, or the admin saving). */
  subscribe(listener: (edits: MenuEdits) => void): () => void;
  signIn(email: string, password: string): Promise<boolean>;
  signOut(): Promise<void>;
  isSignedIn(): Promise<boolean>;
  /** Online only: stores a photo from the upload and returns its public address. */
  uploadPhoto?(dataUrl: string): Promise<string>;
}

const EDITS_KEY = 'bm-admin-edits-v1';
const SESSION_KEY = 'bm-admin-demo-session';
/** Demo only: shown on the sign-in screen. It protects nothing (see ADR-023). */
export const DEMO_PASSWORD = 'demo';

function storage(kind: 'local' | 'session'): Storage | null {
  try {
    return typeof window === 'undefined'
      ? null
      : kind === 'local'
        ? window.localStorage
        : window.sessionStorage;
  } catch {
    return null;
  }
}

function read(): MenuEdits {
  const raw = storage('local')?.getItem(EDITS_KEY);
  if (!raw) return EMPTY_EDITS;
  try {
    return parseEdits(JSON.parse(raw));
  } catch {
    return EMPTY_EDITS;
  }
}

/** Keeps edits in this browser's localStorage. For showing the panel, not for real use. */
export class LocalEditsStore implements EditsStore {
  readonly mode = 'demo' as const;
  private listeners = new Set<(edits: MenuEdits) => void>();

  load(): Promise<MenuEdits> {
    return Promise.resolve(read());
  }

  save(edits: MenuEdits): Promise<void> {
    const local = storage('local');
    if (!local) return Promise.reject(new Error('Storage unavailable'));
    try {
      local.setItem(EDITS_KEY, JSON.stringify(edits));
    } catch (error) {
      // Usually the browser's storage quota (large photos).
      return Promise.reject(error instanceof Error ? error : new Error(String(error)));
    }
    for (const l of this.listeners) l(edits);
    return Promise.resolve();
  }

  subscribe(listener: (edits: MenuEdits) => void): () => void {
    this.listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === EDITS_KEY) listener(read());
    };
    if (typeof window !== 'undefined') window.addEventListener('storage', onStorage);
    return () => {
      this.listeners.delete(listener);
      if (typeof window !== 'undefined') window.removeEventListener('storage', onStorage);
    };
  }

  signIn(_email: string, password: string): Promise<boolean> {
    const ok = password === DEMO_PASSWORD;
    if (ok) storage('session')?.setItem(SESSION_KEY, '1');
    return Promise.resolve(ok);
  }

  signOut(): Promise<void> {
    storage('session')?.removeItem(SESSION_KEY);
    return Promise.resolve();
  }

  isSignedIn(): Promise<boolean> {
    return Promise.resolve(storage('session')?.getItem(SESSION_KEY) === '1');
  }
}

export const defaultEditsStore: EditsStore = onlineConfig
  ? new SupabaseEditsStore(onlineConfig)
  : new LocalEditsStore();
