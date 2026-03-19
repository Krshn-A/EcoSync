# EcoSync 🌿

**Earn Green. Live Smart.**

EcoSync is a sustainability tracking and rewards platform built for UAE residents. It helps users monitor their electricity and water consumption in real-time, earn Eco Credits for staying under personalized limits, and redeem those credits for real-world rewards.

## Features

- **Real-time Consumption Tracking** — Monitor electricity (kWh) and water (liters) usage against dynamic personalized limits with live progress indicators.
- **Eco Credits System** — Earn credits daily by consuming less than your limits. Credits accumulate and can be redeemed for rewards.
- **Rewards Marketplace** — Redeem credits for Dubai Metro rides, electricity bill discounts, Museum of the Future tickets, mall vouchers, and more across Utilities, Lifestyle, Transport, and Health categories.
- **Analytics & Insights** — View daily, weekly, and monthly consumption trends, performance metrics, and smart tips to improve sustainability.
- **Leaderboards** — Compete on Community, City (district-level), and Workplace leaderboards. Unlock achievement badges like "Eco Hero" and "Water Saver."
- **Profile & Integrations** — UAE Pass authentication, linked DEWA and DIWA services, household configuration, and notification preferences.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with features overview and call-to-action |
| `/dashboard` | Consumption overview, credits balance, weekly usage |
| `/rewards` | Browse and redeem rewards |
| `/insights` | Analytics, performance metrics, smart tips |
| `/leaderboard` | Rankings and achievement badges |
| `/profile` | User settings, household info, linked services |

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — Build tool
- **Tailwind CSS** — Styling
- **shadcn/ui** + **Radix UI** — Component library
- **Recharts** — Data visualizations
- **React Router v6** — Routing
- **React Query** — Server state management
- **React Hook Form** + **Zod** — Form handling and validation

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/krishdevs/EcoSync.git
cd EcoSync

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build

```bash
npm run build
```

## License

This project is open source and available under the [MIT License](LICENSE).
