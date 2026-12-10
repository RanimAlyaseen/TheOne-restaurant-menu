import { describe, expect, it, vi } from 'vitest';
import { EMPTY_EDITS } from '../domain/edits';
import { isUploadedPhotoUrl } from './onlineConfig';
import { SupabaseEditsStore } from './supabaseEditsStore';

const config = { url: 'https://abc.supabase.co', anonKey: 'anon' };
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const token = { access_token: 'tok', refresh_token: 'ref', expires_in: 3600 };

describe('SupabaseEditsStore', () => {
  it('loads the one row of changes with the public key and cleans it', async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue(
        json([{ data: { items: { a: { price: 5 }, b: { price: -1 } }, added: [] } }]),
      );
    const store = new SupabaseEditsStore(config, fetcher);
    const edits = await store.load();
    expect(edits.items).toEqual({ a: { price: 5 } });
    const [url, init] = fetcher.mock.calls[0]!;
    expect(url).toBe('https://abc.supabase.co/rest/v1/menu_edits?id=eq.demo&select=data');
    expect(init.headers).toMatchObject({ apikey: 'anon', Authorization: 'Bearer anon' });
  });

  it('signs in, saves with the admin token and reports a refused save', async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(json(token))
      .mockResolvedValueOnce(json([{ id: 'demo' }]))
      .mockResolvedValueOnce(json([]));
    const store = new SupabaseEditsStore(config, fetcher);
    expect(await store.signIn('a@b.c', 'pw')).toBe(true);
    expect(await store.isSignedIn()).toBe(true);
    await store.save(EMPTY_EDITS);
    expect(fetcher.mock.calls[1]![1]).toMatchObject({
      method: 'PATCH',
      headers: { Authorization: 'Bearer tok' },
    });
    // Row-level security refuses with an empty list.
    await expect(store.save(EMPTY_EDITS)).rejects.toThrow();
  });

  it('wrong password: not signed in', async () => {
    const store = new SupabaseEditsStore(config, vi.fn().mockResolvedValue(json({}, 400)));
    expect(await store.signIn('a@b.c', 'bad')).toBe(false);
    expect(await store.isSignedIn()).toBe(false);
  });

  it('uploads a photo and returns its public address', async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(json(token)).mockResolvedValueOnce(json({}));
    const store = new SupabaseEditsStore(config, fetcher);
    await store.signIn('a@b.c', 'pw');
    const src = await store.uploadPhoto('data:image/webp;base64,AAAA');
    const prefix = 'https://abc.supabase.co/storage/v1/object/public/menu-photos/';
    expect(src.startsWith(prefix)).toBe(true);
    expect(isUploadedPhotoUrl(src, prefix)).toBe(true);
    expect(isUploadedPhotoUrl('https://evil.example/x.webp', prefix)).toBe(false);
  });
});
