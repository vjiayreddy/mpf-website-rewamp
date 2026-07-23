# My Perfect Fit (mpf-web)

New frontend for [My Perfect Fit](https://www.myperfectfit.in).

## Stack

- **Next.js** (App Router) + TypeScript
- **Tailwind CSS** v4
- **Apollo Client** + `@apollo/client-integration-nextjs`
- **Better Auth** (auth + route guard via `src/proxy.ts`)
- **shadcn/ui** (Button seeded; add more with `npx shadcn@latest add …`)

## Getting started

```bash
cd mpf-web
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project layout

```
src/
  app/                 # routes + API (Better Auth handler)
  components/ui/       # shadcn components
  lib/apollo/          # GraphQL client provider
  lib/auth/            # Better Auth server + client
  proxy.ts             # auth route guard
```

## Design system

Source of truth: [`DESIGN-nike.md`](./DESIGN-nike.md)

| Layer | Where |
|-------|--------|
| CSS / Tailwind tokens | `src/app/globals.css` |
| TS token constants | `src/lib/design-tokens.ts` |
| Fonts | Inter (UI) + Bebas Neue (campaign display) |
| Buttons | `src/components/ui/button.tsx` — pill primary / secondary / on-image / chip |

Use classes like `bg-ink`, `text-mute`, `bg-soft-cloud`, `text-sale`, `rounded-lg`, `p-section`, `text-display-campaign`, `text-heading-xl`.

## Notes

- GraphQL default URI: `https://api3.myperfectfit.co.in:5679/graphql`
- Better Auth uses an in-memory adapter for local scaffold — swap to Postgres/MySQL before production
