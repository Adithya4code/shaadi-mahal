# Shaadi Mahal — Production Blueprint

> "Where love becomes a legend."

## Quick Start

```bash
npm install
cp .env.local.template .env.local   # fill in your keys
npm run dev                          # → localhost:3000
```

## Deploy to Vercel

```bash
npm i -g vercel && vercel
```

Set these env vars in the Vercel dashboard:
- `RESEND_API_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (e.g. 919876543210)
- `RESEND_FROM_EMAIL`
- `RESEND_TO_EMAIL`

## Pre-Launch Checklist

- [ ] Real Resend API key + verified sender domain
- [ ] Real WhatsApp number
- [ ] Replace Unsplash images with actual wedding photos in `lib/images.ts`
- [ ] Update `SITE` config in `lib/constants.ts`
- [ ] Add `public/og-image.jpg` (1200×630)
- [ ] Add `public/favicon.ico`
- [ ] Update Google Maps embed in `app/contact/page.tsx`
- [ ] `npm run build` passes with zero errors

## Pages

| Route | File |
|-------|------|
| / | app/page.tsx |
| /services | app/services/page.tsx |
| /gallery | app/gallery/page.tsx |
| /packages | app/packages/page.tsx |
| /about | app/about/page.tsx |
| /contact | app/contact/page.tsx |
| /api/enquiry | app/api/enquiry/route.ts |
