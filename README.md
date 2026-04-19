# InvestIQ 🌱
### Your AI-powered investment guide for first-time Indian investors
---
Link - https://investiq-ejon.vercel.app/
---

## What it does
- **AI Tutor** — Ask anything about investing, get plain simple answers with Indian examples
- **Risk Quiz** — 7 questions that build your personalized investor profile *(coming soon)*
- **SIP Simulator** — See how your money grows with compounding charts *(coming soon)*
- **Glossary** — 50+ investing terms in plain English *(coming soon)*

---

## Getting started (do this once)

### Step 1 — Get your free Gemini API key
1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key

### Step 2 — Set up the project
Open your terminal and run:

```bash
# Clone or download this project, then:
cd investiq

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

Now open the `.env` file and paste your Gemini API key:
```
VITE_GEMINI_API_KEY=paste_your_key_here
```

### Step 3 — Run it
```bash
npm run dev
```

Open http://localhost:5173 in your browser. That's it!

---

## Project structure
```
src/
  components/
    Chat/         ← AI tutor chat (Chat.tsx + Chat.module.css)
    Layout/       ← Sidebar navigation (Layout.tsx)
  hooks/
    useChat.ts    ← All chat state management lives here
  lib/
    gemini.ts     ← Gemini API integration + system prompt
  App.tsx         ← Router setup
  main.tsx        ← Entry point
```

---

## How to build the next screens

### SIP Simulator (build this next)
- Create `src/components/Simulator/Simulator.tsx`
- Use the formula: `FV = P × [((1 + r)^n - 1) / r] × (1 + r)`
  - P = monthly SIP, r = monthly rate, n = total months
- Use Recharts for the bar chart: `npm install recharts`
- Replace the placeholder in App.tsx

### Risk Quiz (build after simulator)
- Create `src/components/Quiz/Quiz.tsx`
- 7 static questions with 4 options each
- Score answers, pass score to Gemini to generate personalized profile
- Look at `useChat.ts` for how to call Gemini

### Glossary
- Create `src/components/Glossary/Glossary.tsx`
- Static data file with 50 terms
- Simple search filter with useState

---

## Deploying to Vercel (free)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add your environment variable in Vercel dashboard:
# Settings → Environment Variables → VITE_GEMINI_API_KEY
```

---

## Tech stack
- **React 18** + **TypeScript** — component framework
- **Vite** — fast dev server and build tool
- **React Router v6** — page navigation
- **Google Gemini 1.5 Flash** — AI (free tier, generous quota)
- **CSS Modules** — scoped styling, no extra library needed

---

Built as a portfolio project. Not financial advice. More tweaks incoming soon!
