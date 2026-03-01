# CryptoTrack Pro 🚀

A full-featured, real-time cryptocurrency dashboard built with React, Firebase, and the CoinGecko API.

---

## Features

- **Google Login** — Firebase Authentication with Google OAuth
- **Live Market Data** — Top 50 coins from CoinGecko, auto-refreshes every 60s
- **Coin Detail + Charts** — Click any coin for full price history (1D / 1W / 1M / 3M / 1Y)
- **Watchlist** — Star coins, persisted to localStorage
- **Compare** — Side-by-side chart + stats for any two assets
- **Price Alerts** — Set email alerts via EmailJS when prices cross targets
- **Search** — Live filter across all coins

---

## Project Structure

```
src/
├── App.js                    # Root layout, routing, providers
├── index.js                  # React entry point
│
├── config/
│   └── firebase.config.js    # Firebase init
│
├── context/
│   ├── AuthContext.js        # Google auth state
│   ├── CryptoContext.js      # Coins, watchlist, alerts, search
│   └── ToastContext.js       # Global toast notifications
│
├── hooks/
│   ├── useCoinDetail.js      # Coin detail + chart data
│   └── useCompareCoins.js    # Dual coin chart data
│
├── pages/
│   ├── LoginPage.jsx         # Google sign-in screen
│   ├── MarketPage.jsx        # Main coin list table
│   ├── CoinDetailPage.jsx    # Individual coin + chart
│   ├── WatchlistPage.jsx     # Starred coins grid
│   ├── ComparePage.jsx       # Dual asset comparison
│   └── AlertsPage.jsx        # Price alert management
│
├── components/
│   ├── Sidebar.jsx           # Navigation sidebar
│   ├── Header.jsx            # Top search/user bar
│   ├── CoinRow.jsx           # Single row in market table
│   ├── Sparkline.jsx         # Mini 7D SVG chart
│   ├── StatCard.jsx          # Metric card
│   ├── ChartTooltip.jsx      # Recharts custom tooltip
│   ├── AlertForm.jsx         # Create alert form
│   └── AlertItem.jsx         # Single alert list item
│
└── utils/
    ├── constants.js          # COLORS, NAV_ITEMS, CHART_RANGES
    ├── formatters.js         # formatPrice, formatPct, formatNumber
    ├── api.js                # All CoinGecko API calls
    └── emailService.js       # EmailJS integration
```

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication → Google** sign-in provider
4. Go to Project Settings → Your Apps → Add Web App
5. Copy the config values

### 3. Configure EmailJS (for price alert emails)

1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Add your email service (Gmail recommended)
3. Create a template with these variables:
   - `{{to_email}}` — recipient
   - `{{coin_name}}` — e.g. Bitcoin
   - `{{coin_symbol}}` — e.g. BTC
   - `{{condition}}` — "above" or "below"
   - `{{target_price}}` — formatted target
   - `{{current_price}}` — live price when triggered
   - `{{user_name}}` — signed-in user's name
4. Copy your Service ID, Template ID, and Public Key

### 4. Set environment variables

Copy `.env.example` to `.env` and fill in your values:

```env
REACT_APP_FIREBASE_API_KEY=...
REACT_APP_FIREBASE_AUTH_DOMAIN=...
REACT_APP_FIREBASE_PROJECT_ID=...
REACT_APP_FIREBASE_STORAGE_BUCKET=...
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
REACT_APP_FIREBASE_APP_ID=...

REACT_APP_COINGECKO_BASE_URL=https://api.coingecko.com/api/v3

REACT_APP_EMAILJS_SERVICE_ID=...
REACT_APP_EMAILJS_TEMPLATE_ID=...
REACT_APP_EMAILJS_PUBLIC_KEY=...
```

### 5. Run the app

```bash
npm start
```

---

## Tech Stack

| Tech             | Purpose                        |
|------------------|--------------------------------|
| React 18         | UI framework                   |
| React Router v6  | Client-side routing            |
| Firebase Auth    | Google OAuth login             |
| CoinGecko API    | Live crypto market data        |
| Recharts         | Charts (AreaChart, LineChart)  |
| EmailJS          | Price alert emails             |

---

## API Notes

CoinGecko free tier has a **rate limit of ~10–30 calls/minute**. The app is designed to minimize calls:
- Coin list refreshes every 60 seconds
- Charts only load when you navigate to a coin
- Compare charts only load when coins are selected

If you hit rate limits, consider using a [CoinGecko API key](https://www.coingecko.com/en/api).
