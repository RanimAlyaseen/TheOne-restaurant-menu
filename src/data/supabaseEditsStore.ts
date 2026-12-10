import { EMPTY_EDITS, type MenuEdits } from '../domain/edits';
import { parseEdits } from '../lib/edits';
import type { EditsStore } from './editsStore';
import { PHOTO_BUCKET } from './onlineConfig';

interface Session {
  accessToken: string;
  refreshToken: string;
  /** Epoch ms. */
  expiresAt: number;
}

const SESSION_KEY = 'bm-admin-session';
const ROW_ID = 'demo';

/**
 * Admin changes kept in Supabase (ADR-024), over its plain HTTP APIs so the
 * guest menu ships no extra library. Guests read one row; only signed-in
 * admins listed in `public.admins` may change it (row-level security,
 * deploy/supabase/setup.sql). Sign-in is Supabase email + password.
 */
export class SupabaseEditsStore implements EditsStore {
  readonly mode = 'online' as const;
  private listeners = new Set<(edits: MenuEdits) => void>();

  constructor(
    private readonly config: { url: string; anonKey: string },
    private readonly fetcher: typeof fetch = (...args) => fetch(...args),
  ) {}

  private headers(token = this.config.anonKey): Record<string, string> {
    return { apikey: this.config.anonKey, Authorization: `Bearer ${token}` };
  }

  async load(): Promise<MenuEdits> {
    const res = await this.fetcher(
      `${this.config.url}/rest/v1/menu_edits?id=eq.${ROW_ID}&select=data`,
      { headers: this.headers(), cache: 'no-store' },
    );
    if (!res.ok) throw new Error(`Menu changes could not be loaded (${res.status})`);
    const rows = (await res.json()) as { data: unknown }[];
    return rows[0] ? parseEdits(rows[0].data) : EMPTY_EDITS;
  }

  async save(edits: MenuEdits): Promise<void> {
    const token = await this.token();
    const res = await this.fetcher(`${this.config.url}/rest/v1/menu_edits?id=eq.${ROW_ID}`, {
      method: 'PATCH',
      headers: {
        ...this.headers(token),
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({ data: edits }),
    });
    // Row-level security answers a refused update with an empty list, not an error.
    const rows = res.ok ? ((await res.json()) as unknown[]) : [];
    if (rows.length !== 1) throw new Error(`Menu changes could not be saved (${res.status})`);
    for (const l of this.listeners) l(edits);
  }

  subscribe(listener: (edits: MenuEdits) => void): () => void {
    this.listeners.add(listener);
    // Pick up changes when a guest comes back to an open menu tab.
    const onVisible = () => {
      if (document.visibilityState === 'visible') this.load().then(listener, () => undefined);
    };
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisible);
    return () => {
      this.listeners.delete(listener);
      if (typeof document !== 'undefined')
        document.removeEventListener('visibilitychange', onVisible);
    };
  }

  async signIn(email: string, password: string): Promise<boolean> {
    const res = await this.fetcher(`${this.config.url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: this.config.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return false;
    this.keep(await res.json());
    return true;
  }

  async signOut(): Promise<void> {
    const session = this.read();
    sessionStorage.removeItem(SESSION_KEY);
    if (session) {
      await this.fetcher(`${this.config.url}/auth/v1/logout`, {
        method: 'POST',
        headers: this.headers(session.accessToken),
      }).catch(() => undefined);
    }
  }

  async isSignedIn(): Promise<boolean> {
    try {
      await this.token();
      return true;
    } catch {
      return false;
    }
  }

  async uploadPhoto(dataUrl: string): Promise<string> {
    const match = /^data:(image\/(webp|jpeg));base64,(.+)$/.exec(dataUrl);
    if (!match) throw new Error('Not an uploaded photo');
    const [, type, sub, b64] = match as unknown as [string, string, string, string];
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const name = `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}.${
      sub === 'jpeg' ? 'jpg' : 'webp'
    }`;
    const res = await this.fetcher(`${this.config.url}/storage/v1/object/${PHOTO_BUCKET}/${name}`, {
      method: 'POST',
      headers: { ...this.headers(await this.token()), 'Content-Type': type },
      body: bytes,
    });
    if (!res.ok) throw new Error(`Photo could not be uploaded (${res.status})`);
    return `${this.config.url}/storage/v1/object/public/${PHOTO_BUCKET}/${name}`;
  }

  private read(): Session | null {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  }

  private keep(body: { access_token: string; refresh_token: string; expires_in: number }) {
    const session: Session = {
      accessToken: body.access_token,
      refreshToken: body.refresh_token,
      expiresAt: Date.now() + body.expires_in * 1000,
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  /** A valid access token, refreshed when it is about to expire. */
  private async token(): Promise<string> {
    const session = this.read();
    if (!session) throw new Error('Not signed in');
    if (session.expiresAt - Date.now() > 60_000) return session.accessToken;
    const res = await this.fetcher(`${this.config.url}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: { apikey: this.config.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: session.refreshToken }),
    });
    if (!res.ok) {
      sessionStorage.removeItem(SESSION_KEY);
      throw new Error('Session expired');
    }
    const body = (await res.json()) as {
      access_token: string;
      refresh_token: string;
      expires_in: number;
    };
    this.keep(body);
    return body.access_token;
  }
}
