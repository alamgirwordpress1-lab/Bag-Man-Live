# The Bulk Bag Man — Next.js

Migrated from the supplied Lovable/TanStack Start project to Next.js App Router.

## Run

Node.js 20.9+ is required.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Migration

- TanStack Start routing -> Next.js App Router
- `src/routes/index.tsx` -> `src/app/page.tsx`
- TanStack/Vite framework files removed
- Tailwind CSS v4 configured through PostCSS
- Existing assets, UI components, hooks and styles preserved
- SEO metadata and LocalBusiness JSON-LD moved to `src/app/layout.tsx`

## WordPress API

Add `.env.local`:

```env
WORDPRESS_API_URL=https://your-site.com/wp-json/wp/v2
```

Next.js 60-second server revalidation:

```ts
const res = await fetch(`${process.env.WORDPRESS_API_URL}/posts?_embed&per_page=12`, {
  next: { revalidate: 60 },
});
```
