# Cloud Kitchen OS - Demo Prototype

A professional demo prototype for the Cloud Kitchen Operating System, built to showcase all 4 tiers of service for investor pitches and co-founder recruitment.

## 🌟 Features Demo

### 4-Tier System
- **₹99 Cloud** - Entry-level for new cloud kitchens
- **₹499 Tiffin Pro** - Subscription/recurring meal management
- **₹599 Cloud Pro** - Growing operations (20+ orders/day)
- **₹1,499 Cloud Enterprise** - Restaurant-scale operations

### Interactive Demo
- Click any tier to see features change in real-time
- Dashboard adapts to selected tier
- Enterprise features (Payout Auditor, Dispute Tracking) unlock for ₹1,499 tier

### Demo Pages
- 📊 **Dashboard** - Real-time stats, charts, order overview
- 🛒 **Orders** - Order management from all platforms
- 🍽️ **Menu** - Menu item management
- 💰 **Payouts** - Payout Auditor (Enterprise feature)
- ⚠️ **Disputes** - Dispute Tracking (Enterprise feature)
- 👥 **Customers** - Coming soon
- 📈 **Analytics** - Coming soon

## 🚀 Quick Start

### Option 1: Run Locally (VS Code)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open http://localhost:3000 in your browser.

### Option 2: Deploy to Replit (Recommended for Demo)

1. Go to https://replit.com
2. Sign in with your GitHub account
3. Click "Create" → "Import from GitHub"
4. Select this repository
5. Replit will automatically detect and install dependencies
6. Click "Run" to start the app
7. Share the Replit URL with investors/co-founders

### Option 3: Deploy to GitHub Pages

```bash
# Build the production version
cd frontend
npm run build

# The build folder can be deployed to any static host
```

## 🎯 Demo Flow

### For Investors
1. Open the app
2. Select "Cloud Enterprise" (₹1,499) tier
3. Show the Payout Auditor - "This is our MOAT feature"
4. Show Dispute Tracking - "No competitor has this"
5. Switch to ₹99 tier - "We have the lowest entry point"
6. Switch to Tiffin Pro - "Subscription-specific tools"

### For Co-founders
1. Show the complete feature matrix across all tiers
2. Explain the pricing strategy
3. Show the WhatsApp-first approach (Indian market specific)
4. Highlight ONDC integration (FREE - government platform)
5. Show the Quick Order feature (Deep Links for Blinkit/Zepto)

## 📁 Project Structure

```
prototype/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DashboardStats.jsx    # Stats cards
│   │   │   ├── OrdersTable.jsx       # Orders management
│   │   │   ├── WeeklyTrendChart.jsx  # Charts
│   │   │   ├── TierSelector.jsx      # Tier selection UI
│   │   │   ├── PayoutAuditor.jsx     # Enterprise feature
│   │   │   ├── DisputeTracking.jsx   # Enterprise feature
│   │   │   ├── MenuManager.jsx       # Menu CRUD
│   │   │   ├── Sidebar.jsx           # Navigation
│   │   │   ├── Card.jsx              # UI component
│   │   │   ├── Button.jsx            # UI component
│   │   │   ├── Badge.jsx             # UI component
│   │   │   └── ProgressBar.jsx       # UI component
│   │   ├── data/
│   │   │   └── tierData.js           # All dummy data
│   │   ├── utils/
│   │   │   └── helpers.js            # Helper functions
│   │   ├── App.jsx                   # Main app component
│   │   ├── main.jsx                  # Entry point
│   │   └── index.css                 # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Build Tool:** Vite

All free and open source!

## 📝 Notes

This is a **prototype/demo only**:
- No real backend (dummy data)
- No real payment processing
- No real WhatsApp integration
- No real database connections

**Purpose:** Demo for investors and co-founders to understand the vision.

## 🔐 Key Differentiators (Our MOAT)

1. **Payout Auditor** - NO competitor has this
2. **Dispute Tracking** - NO competitor has this
3. **₹99 Entry Tier** - Lowest price in market
4. **WhatsApp-First Design** - Indian market specific
5. **ONDC Integration** - FREE government platform
6. **Platform Reconciliation** - #1 pain point from research

## 📞 Support

Built for Uzair's Cloud Kitchen OS project.
Contact: uzair@example.com

---

**Built with ❤️ by UZKay - Technical Co-founder**
