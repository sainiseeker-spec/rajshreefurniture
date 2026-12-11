# Rajshree Furniture website

Next.js (App Router) + TypeScript + Tailwind CSS. Hero uses your looping video
(`public/videos/hero.mp4` + `hero.webm`, poster `public/images/hero-poster.jpg`).

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production check
```

## What to edit (no component changes needed)
| File | What it controls |
|---|---|
| `data/site.ts` | Name, phone, WhatsApp, address, hours, about text, social links |
| `data/categories.ts` | The 6 category cards (add `image: "/images/categories/x.jpg"`) |
| `data/products.ts` | Bestsellers grid (SAMPLE items, replace them) |
| `data/testimonials.ts` | Add REAL reviews; section stays hidden on the live site until you do |
| `components/About.tsx` | Gallery photos (`src` per tile) |

Photos go in `public/images/...`. Anywhere without a photo shows a labelled placeholder.

## Environment variables (optional)
- `NEXT_PUBLIC_SITE_URL`: your live address (SEO, sitemap, social preview)
- `NEXT_PUBLIC_FORMSPREE_ID`: send enquiries to your email via Formspree. If empty, the form opens WhatsApp with the message pre-filled.

## Deploy: GitHub → Vercel
1. Create an empty repo on github.com (e.g. `rajshree-furniture`).
2. In this folder:
   ```bash
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<you>/rajshree-furniture.git
   git push -u origin main
   ```
3. On vercel.com: Add New → Project → Import the repo. Framework preset: Next.js (auto). Add the env vars above, then Deploy.
4. Custom domain: Project → Settings → Domains → add your domain and set the DNS records Vercel shows. Then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
