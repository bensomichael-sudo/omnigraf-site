# OmniGraf ($GRAF) — Website Source

Static website for [omnigrafx.com](https://omnigrafx.com).

## Stack
- Plain HTML / CSS / JS — no frameworks, no build step
- Currently hosted on Cloudflare Pages (omnigraf-v2.pages.dev)
- Compatible with Vercel, Netlify, or any static host

## Pages
- `index.html` — Landing page with hero, countdown, whitelist form, trust bar
- `tokenomics.html` — Token distribution, vesting, burn mechanics
- `how-it-works.html` — Carbon credits + graphene explained
- `science.html` — Research and technology details
- `presale.html` — Presale information
- `faq.html` — Frequently asked questions
- `legal.html` — Terms, privacy, disclaimers

## What's NOT included (needs Web3 integration)
- WalletConnect / RainbowKit
- Token purchase contract interaction
- Wallet-aware UI states (connected/disconnected)
- On-chain transaction flow

## Deploy
Drop the entire folder to any static host. No build required.

For Vercel: `vercel deploy --prod`
For Cloudflare: `npx wrangler pages deploy . --project-name omnigraf-v2`
