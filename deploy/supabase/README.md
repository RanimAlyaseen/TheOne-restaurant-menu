# Admin panel: Supabase setup (ADR-024)

The admin panel lives at `/tr/admin` (also `/en/admin`, `/ar/admin`). Without the
settings below it runs in **demo mode**: password `demo`, and changes stay in
that one browser.

## One-time setup (about 10 minutes)

1. Create a free account at supabase.com and a new project (region: Frankfurt
   or another EU region). Keep the database password somewhere safe.
2. **SQL Editor → New query**: paste all of `setup.sql`, press **Run**.
3. **Authentication → Sign In / Providers → Email**: turn **off** "Allow new users
   to sign up", so nobody can make their own account.
4. **Authentication → Users → Add user → Create new user**: the admin's email and a
   strong password (tick "Auto Confirm User").
5. Make that user an admin. In the SQL Editor, run (with the real email):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'owner@example.com';
   ```
6. **Project Settings → API**: copy the **Project URL** and the **anon public** key.
   These two are safe to share with the developer; the `service_role` key is not,
   never send it.

## Connect the site

Set these where the site is built (Vercel: Project → Settings → Environment
Variables), then rebuild:

```
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon public key>
```

Add the project URL to the Content-Security-Policy in `public/_headers` and
`vercel.json`, in both `img-src` and `connect-src`, for example:
`img-src 'self' data: https://<project>.supabase.co; connect-src 'self' https://<project>.supabase.co`.

## What is protected, and how

- Guests can only **read** the one row of changes and the public photos.
- Only signed-in users listed in `public.admins` can change the row or upload
  photos (row-level security). The anon key alone cannot change anything.
- Every save records who made it and when (`updated_by`, `updated_at`).
- The site checks every record before showing it (`parseEdits`): bad prices,
  unknown photo addresses and malformed items are dropped.
