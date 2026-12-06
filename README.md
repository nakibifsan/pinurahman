# Pinu Rahman — Photography Portfolio & Editorial Monograph

Static HTML, Tailwind CSS, and vanilla JavaScript portfolio for Bangladeshi documentary and lifestyle photographer **Pinu Rahman**.

## Structure

- `index.html` — Homepage (editorial hero, featured plates, biography preview, awards index, media preview)
- `about.html` — Long-form biography & factual dossier
- `gallery.html` — 73-photograph masonry archive across 11 series with category filters & touch-swipe lightbox
- `media.html` — Print media, electronic media interviews, and publications with zoom lightbox
- `achievements.html` — Chronological awards (2013–2025), exhibitions, contributor, jury, and memberships
- `contact.html` — Direct contact details and inquiry form
- `admin.html` — Studio Admin CMS (localStorage by default; Supabase-ready)
- `js/store.js` — Shared state store (`localStorage` + optional Supabase REST sync)
- `js/supabase-config.js` — Supabase connection settings
- `js/main.js` — Mobile drawer, site detail sync, and keyboard/touch-swipe lightbox
- `js/tailwind-config.js` — Shared Tailwind editorial design tokens
- `assets/` — Extracted media images

## Hosting on GitHub Pages

1. Push this repository to GitHub (all paths are relative, so it works on both custom domains and `username.github.io/repo-name/`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` (or your default branch) and `/ (root)`, then click **Save**.

## Connecting Supabase for Live Studio Admin

By default, `admin.html` saves changes to browser `localStorage`. To sync `admin.html` live across all visitors via Supabase:

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in Supabase and run:

```sql
create table if not exists public.portfolio_state (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

alter table public.portfolio_state enable row level security;

-- Public read access for all visitors
create policy "Public read portfolio_state"
  on public.portfolio_state for select
  using (true);

-- Allow authenticated admin writes (or use Supabase Auth in admin.html)
create policy "Authenticated write portfolio_state"
  on public.portfolio_state for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
```

3. Open `js/supabase-config.js` and paste your **Project URL** and **anon public key** from **Project Settings → API**:

```js
window.PINU_SUPABASE_CONFIG = {
  url: 'https://your-project-id.supabase.co',
  anonKey: 'your-anon-public-key',
  table: 'portfolio_state',
  rowId: 'main'
};
```

> **Note:** Before enabling public admin writes in production, add Supabase Auth login to `admin.html` so only you can write to `portfolio_state`.
