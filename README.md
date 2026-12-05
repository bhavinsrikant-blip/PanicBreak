# PanicBreak — Pause. Verify. Protect.

**PanicBreak** is an AI-powered scam intervention and prevention Progressive Web App (PWA) designed specifically for the **HOOK stage** of modern social-engineering scams—the critical moment when a victim is under intense emotional pressure, fear, urgency, or secrecy demands before money or credentials are lost.

## Problem Statement

Modern scams—including fake CBI/police "digital arrest" calls, AI-assisted family emergency impersonation, bank KYC/OTP phishing, fake courier threats, and advance-fee recruitment fraud—succeed by triggering panic and isolating the target from trusted advisors. Victims need an immediate, calm, accessible intervention tool that helps them pause, identify manipulation tactics, and take concrete protective steps.

## Key Features

- **Home Dashboard & 60-Second Safety Checklist**: Explains the tool immediately, surfaces an urgent emergency trigger above the fold, and provides quick access to conversation analysis and sample drills.
- **Offline-Ready Emergency Mode**: Provides a calm, 7-step immediate protective checklist (`Do not transfer money`, `Never share OTPs or screen access`, `Break secrecy`, `Call 1930` / `cybercrime.gov.in`, `Call 112`) cached directly in the PWA shell so it works even when offline.
- **Gemini AI Conversation Analyser**: Analyses pasted call transcripts, SMS, WhatsApp chats, emails, or video-call notes via a secure server-side endpoint (`/api/analyze`) using structured JSON output (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`, `INCONCLUSIVE`).
- **Actionable Results Dashboard**: Displays risk classification, plain-English summary, quoted transcript evidence for every red flag, psychological manipulation tactics, immediate protective steps, independent verification instructions, model limitations, and one-click copy of safety instructions.
- **Trusted Verification Centre**: Plain-English guidance on independent callbacks, why caller ID and video calls cannot be trusted alone, and official reporting links (`cybercrime.gov.in`, `1930`, `112`).
- **Interactive Scam Simulator**: Includes realistic sample scenarios (fake CBI digital arrest, family emergency impersonation, bank KYC OTP phishing, fake recruiter fee, plus a benign appointment reminder baseline) that run live through the Gemini API.

## Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React
- **AI Engine**: Google Gen AI SDK (`@google/genai`), `gemini-4-hydrogen` (configurable via `GEMINI_MODEL`)
- **Backend / API**: Express (`server.ts`) for local/container hosting + Vercel Serverless Functions (`/api/analyze.ts`, `/api/health.ts`)
- **PWA**: `vite-plugin-pwa` (Workbox service worker, Web App Manifest, offline static shell & emergency guidance, in-app install prompt)

## Application Architecture

```text
Browser (React + Vite PWA)
  ├── Offline Service Worker (caches app shell & emergency steps ONLY; never caches /api/*)
  └── POST /api/analyze  ──▶  Express (server.ts) or Vercel Function (api/analyze.ts)
                                 └── server/analyzeHandler.ts
                                       ├── Input length & schema validation
                                       ├── Sliding-window IP rate limiter
                                       ├── Untrusted-transcript delimiter isolation
                                       └── Google Gen AI SDK (@google/genai) + strict JSON validation
```

## Local Setup Instructions

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY="your_actual_gemini_api_key"
   GEMINI_MODEL="gemini-4-hydrogen"
   ```
3. **Run the full-stack development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## Gemini API Configuration & Security

- `GEMINI_API_KEY` is read **strictly on the server** via `process.env.GEMINI_API_KEY` and is never exposed to client bundles.
- `GEMINI_MODEL` is optional and defaults to `gemini-4-hydrogen`.
- User-submitted transcripts are treated as untrusted data inside delimited tags, capped at 12,000 characters, rate-limited per IP, and never stored by default.

## Vercel Deployment Instructions

1. Push this repository to GitHub.
2. Import the repository in **Vercel** (`Build Command: npm run build`, `Output Directory: dist`).
3. Add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) under **Project Settings → Environment Variables**.
4. Deploy. `vercel.json` routes `/api/analyze` and `/api/health` to serverless functions while preserving SPA fallback and PWA assets (`/manifest.webmanifest`, `/sw.js`, icons).

## Installing PanicBreak as a PWA

- **Desktop (Chrome / Edge)**: Click the **Install PanicBreak App** button in the home dashboard or browser address bar.
- **Android (Chrome)**: Tap **Install PanicBreak App** or **Add to Home Screen** in the browser menu.
- **iOS (Safari)**: Tap **Install on iPhone** in the app (or Safari's **Share** button) and choose **Add to Home Screen**.

## Limitations

- Text-based AI analysis cannot verify the real-world identity of a caller or sender.
- Text analysis cannot detect AI-cloned voices or video deepfakes.
- AI results provide protective safety guidance only—not guaranteed fraud detection or legal advice.
- AI conversation analysis requires an active internet connection; emergency steps and checklists remain available offline.
