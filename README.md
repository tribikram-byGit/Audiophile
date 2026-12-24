# Audiophile

Audiophile is a Next.js web app for discovering and streaming live radio stations from around the world.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` - Start the local development server
- `npm run build` - Create a production build
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run preview` - Build and preview the Cloudflare Worker locally
- `npm run deploy` - Build and deploy to Cloudflare

## Deploy to Cloudflare

This project includes an OpenNext Cloudflare setup (`wrangler.jsonc` + `open-next.config.ts`).

1. Install dependencies:
   ```bash
   npm install
   ```
2. Authenticate with Cloudflare (first time only):
   ```bash
   npx wrangler login
   ```
3. Deploy:
   ```bash
   npm run deploy
   ```
