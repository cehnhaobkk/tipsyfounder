# Tipsyfounder

Coming soon website + lead collection for Tipsyfounder Bangkok.

## Stack

- React + Vite
- Plain CSS modules
- Supabase (lead storage)
- Deployed on Netlify or Vercel

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-schema.sql`
3. Copy your project URL and anon key from **Settings → API**

### 3. Configure environment

```bash
cp .env.example .env.local
```

Fill in your values:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

### 4. Add the logo

Copy `资源_2.svg` to `src/assets/logo.svg`

### 5. Run locally

```bash
npm run dev
```

---

## Deploy to Netlify

```bash
npm run build
```

Drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

Or connect your GitHub repo for auto-deploys.

**Set env variables in Netlify:**
Site settings → Environment variables → Add:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

---

## File structure

```
src/
  assets/
    logo.svg              ← your wordmark SVG
  components/
    Button.jsx
    Badge.jsx
  sections/
    Nav.jsx
    Marquee.jsx
    Hero.jsx
    Stats.jsx
    About.jsx
    WhoSection.jsx
    Rules.jsx
    BigQuote.jsx
    Signup.jsx            ← form + Supabase insert
    Footer.jsx
  lib/
    supabase.js           ← client init
  App.jsx                 ← assembles all sections
  App.css                 ← design tokens + base reset
  main.jsx
```

---

## Cursor prompts to build remaining sections

Once the project is open in Cursor, use these prompts:

**Nav:**
> Build the Nav section. Sticky top nav, dark bg, logo SVG from assets at 170px wide in cream, Bangkok · Coming Soon pill badge on the right in amber.

**Marquee:**
> Build the Marquee section. Amber background, auto-scrolling text strip. Items: "Founders welcome", "No pitch decks", "Craft beer included", "Bangkok afternoons", "20 people max", "Real talk only", "Best ideas come from tipsy", "Bi-weekly sessions". Separator between items is " /". Outfit font, 11px, uppercase, letter-spacing 0.14em, dark text.

**Hero:**
> Build the Hero section. Two-column grid: left has eyebrow tag, large display headline "Where ideas / pour freely." (pour freely in amber), description text, two CTAs (primary amber pill button + ghost link), and a counter badge showing live count prop. Right has the founder SVG illustration with amber sticker badge rotated 10deg. Outfit 300 weight for headline at clamp(48px, 8.5vw, 96px).

**Stats:**
> Build the Stats bar. Four equal columns with a border grid. Each shows a large amber Outfit 300 number (2×, ~20, 2hrs, 1) and two lines of muted body text below.

**About:**
> Build the About section. Two equal columns divided by a border. Left: eyebrow, h2, two body paragraphs, a pull-quote with amber left border, one more body paragraph. Right: eyebrow, h2, a four-item numbered list (01–04) showing how the event works.

**WhoSection:**
> Build the WhoSection. Full-width section with eyebrow, h2, then a 4-column card grid with 1px gap (background color of gap is --border). Cards: The founder, The idea person, The builder, The connector. Each has a small amber number label, title in Outfit 500, description in DM Sans muted.

**Rules:**
> Build the Rules section. Two equal columns. Left: "The do list" with YES items in amber. Right: "Leave this at home" with NO items in muted gray. 5 items each. Row list style with top/bottom borders.

**BigQuote:**
> Build the BigQuote section. Centered, full-width. Large italic Outfit 300 headline: "Best ideas come from tipsy." — "tipsy." in amber. Small uppercase attribution below in muted.

**Footer:**
> Build the Footer. Single row: logo SVG at 130px in cream on the left, italic tagline "Where ideas pour freely" in center, "Bangkok · 2025" muted text on right.

---

## Leads export

To export your leads from Supabase:
Dashboard → Table Editor → leads → Download CSV

Or query directly:
```sql
select name, email, what_building, referral_source, created_at
from leads
order by created_at desc;
```
