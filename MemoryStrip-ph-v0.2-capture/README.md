# MemoryStrip.ph

The first working foundation for a cozy, iPad-friendly digital photobooth.

## Included now

- Welcome screen and branded flow
- Memory/event selection
- 3- and 4-photo strip selection
- Theme selection
- Reusable UI components
- Camera-permission and live-preview scaffolding
- Structure ready for a countdown, photo strip renderer, QR delivery, printing, themes, and operator dashboard

## Run locally

Install Node.js 20+ first. Then, from this folder:

```bash
npm install
npm run dev
```

Open the local address Vite gives you. Camera access requires `localhost` during development or HTTPS when deployed—this is especially important on iPad.

## Next build steps

1. Countdown and multi-photo capture
2. Canvas photo-strip generator
3. Download and QR sharing
4. Operator dashboard and event settings

