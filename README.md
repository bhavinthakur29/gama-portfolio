# GAMA – Ganesha Academy of Martial Arts

Parent organisation website for **Ganesha Academy of Martial Arts (GAMA)**, Jammu.
Branch academies (e.g. **KAMA – Kishtwar**) live in their own projects and are hosted on subdomains.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (Radix)
- [Framer Motion](https://www.framer.com/motion/) for animations
- [lucide-react](https://lucide.dev) for icons

## Getting started

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev
```

Open http://localhost:3000.

## Editing content

All text, numbers, phone numbers, hours, programs, branches, FAQs and testimonials are in
[`src/lib/site.ts`](src/lib/site.ts). Photos go in `public/gallery/`, then set the `src`
for each item in the `gallery` array.

## Project structure

```
src/
├─ app/                 # layout, page, global styles
├─ components/
│  ├─ ui/               # shadcn components
│  ├─ motion/           # Reveal, Counter
│  └─ sections/         # Hero, Programs, Branches, Gallery, ...
└─ lib/site.ts          # all site content
```

## Branches and subdomains

| Site            | Repo       | Domain                |
| --------------- | ---------- | --------------------- |
| Parent (this)   | `gama-web` | `gama.yourdomain.com` |
| KAMA (Kishtwar) | `kama-web` | `kama.yourdomain.com` |

Each branch is a separate Next.js project deployed to its own subdomain. To list a new branch on the parent site,
add it to the `branches` array in `src/lib/site.ts` and set its URL via an environment variable.

## Deploying (Vercel)

1. Push this repo to GitHub and import it in Vercel.
2. Add the variables from `.env.example` in **Project → Settings → Environment Variables**.
3. Add your domain in **Project → Settings → Domains**, and point a `CNAME` record at Vercel.

## Scripts

| Command         | Description          |
| --------------- | -------------------- |
| `npm run dev`   | Start dev server     |
| `npm run build` | Production build     |
| `npm run start` | Run production build |
| `npm run lint`  | Lint                 |
