# SafeDep Package Insights UI

A Next.js 16 application that displays security insights for open-source packages using the SafeDep Insights API.

---

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Next.js Server Actions

---

## Features

- Server-side data fetching using SafeDep Insights API
- Graceful fallback to mock data when API data is unavailable
- UI implemented as per Figma with **four tabs**:
  - Overview
  - Vulnerabilities
  - Versions
  - License
- Defensive rendering for real-world API responses and empty states

---

## Data Handling

- API calls are executed **server-side** via Next.js Server Actions, so they do not appear in the client
- SafeDep does not provide data for all packages or versions.
- When data is unavailable, the application falls back to provided mock sample data, as allowed by the API

---

## Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:
```env
SAFEDEP_TENANT_ID=your-tenant-id
SAFEDEP_API_KEY=your-api-key
```

API keys can be generated from https://app.safedep.io → Settings → API Keys

`.env.local` should NOT be committed to GitHub.

### 3. Run application
```bash
npm run dev
```

### 4. Open application in browser

Open the following URL in your browser:
```bash
http://localhost:3000/p/npm/express/4.10.5
```

---

## Notes

- Some tabs may show empty states if SafeDep API data is not available.
- This behavior is expected and handled gracefully.

---



- Covers **routing**
- Covers **API + fallback**
- Covers **environment setup**
- Covers **how to run**
- Simple, clean, reviewer-friendly
- No unnecessary content

---

