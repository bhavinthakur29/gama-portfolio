# GAMA – Ganesha Academy of Martial Arts

Website for GAMA, Jammu, and its branches: https://gama.tekbiz.dev

## Run it

```bash
bun install
bun run dev
```

Set `NEXT_PUBLIC_SITE_URL` to the live address before building for production.

## Edit content

Text, phone numbers, hours, branches and testimonials are in `src/data/`.
Gallery photos are in `public/gallery/` and listed in `src/data/gallery.json`.

To add a branch, add it to `src/data/branches.json` with `"url": "/<slug>"`.
