# Podcasts

Web application to upload, store and play audio with intuitive UI and authentication

## Features

- Store audio in database
- Play podcasts audio
- Player controls for online playing
- Login system
- Accessibility features

## Build

```bash
git clone https://github.com/TheBrosProj/podcasts.git
cd podcasts
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build
npm run deploy
```

`npm run build` builds the static SPA and `npm run deploy` deploys Worker `podcasts` to Cloudflare Workers at [pod.nandanvarma.com](https://pod.nandanvarma.com).

Firebase client config is read at build time from `VITE_FIREBASE_*` (see `.env.example`).

## Built with

- [Vite](https://vite.dev) + [React Router](https://reactrouter.com)
- [Chakra UI](https://chakra-ui.com)
- [Firebase](https://firebase.google.com) — Authentication
- [Tailwind CSS](https://tailwindcss.com)
- [Cloudflare Workers](https://workers.cloudflare.com) (static assets)
