// Tier configurations
export const TIERS = {
  cloud: {
    id: 'cloud',
    name: 'Cloud',
    price: 99,
    color: 'blue',
    features: [
      'Basic Dashboard',
      'Order Management',
      'Menu Management',
      'WhatsApp Orders',
      'ONDC Integration',
      'Profit Dashboard',
      'Offline Mode',
      'GST Compliance'
    ]
  },
  tiffin: {
    id: 'tiffin',
    name: 'Tiffin Pro',
    price: 499,
    color: 'green',
    features: [
      'All Cloud features',
      'Subscription Management',
      'Recurring Orders',
      'Customer Retention Tools',
      'Subscription Analytics',
      'Tiffin Analytics',
      'Advanced Offline Mode',
      'Priority Support'
    ]
  },
  pro: {
    id: 'pro',
    name: 'Cloud Pro',
    price: 599,
    color: 'amber',
    features: [
      'All Tiffin Pro features',
      'Multi-Channel Orders',
      'Advanced Analytics',
      'Inventory Management',
      'Recipe Management',
      'Delivery Integration',
      'Customer Insights',
      'API Access'
    ]
  },
  enterprise: {
    id: 'enterprise',
    name: 'Cloud Enterprise',
    price: 1499,
    color: 'purple',
    features: [
      'All Cloud Pro features',
      'Payout Auditor',
      'Dispute Tracking',
      'Order Lifecycle Visibility',
      'Advanced Reconciliation',
      'Bluetooth KOT Printing',
      'Staff Performance',
      'Loyalty Program',
      'Party Mode',
      'Multi-Location'
    ]
  }
}

// Sample orders for demo
export const SAMPLE_ORDERS = {
  cloud: [
    { id: 'ORD-001', platform: 'Zomato', customer: 'Rahul S.', items: ['Butter Chicken', 'Naan'], amount: 285, status: 'delivered', time: '2 min ago' },
    { id: 'ORD-002', platform: 'Swiggy', customer: 'Priya M.', items: ['Biryani'], amount: 180, status: 'preparing', time: '5 min ago' },
    { id: 'ORD-003', platform: 'Direct', customer: 'Amit K.', items: ['Paneer Tikka', 'Roti'], amount: 220, status: 'pending', time: '8 min ago' },
  ],
  tiffin: [
    { id: 'ORD-101', platform: 'Subscription', customer: 'Corporate Office A', items: ['Daily Thali x 50'], amount: 2500, status: 'delivered', time: '1 hour ago' },
    { id: 'ORD-102', platform: 'Subscription', customer: 'Tech Park B', items: ['Breakfast Combo x 30'], amount: 1200, status: 'preparing', time: '2 hours ago' },
    { id: 'ORD-103', platform: 'WhatsApp', customer: 'Mrs. Sharma', items: ['Monthly Thali'], amount: 4500, status: 'confirmed', time: '3 hours ago' },
  ],
  pro: [
    { id: 'ORD-201', platform: 'Zomato', customer: 'Multiple Orders', items: ['Mixed Orders x 25'], amount: 5500, status: 'delivered', time: '30 min ago' },
    { id: 'ORD-202', platform: 'Swiggy', customer: 'Office Complex', items: ['Bulk Order x 100'], amount: 12000, status: 'preparing', time: '1 hour ago' },
    { id: 'ORD-203', platform: 'ONDC', customer: 'Government Office', items: ['Conference Lunch x 200'], amount: 40000, status: 'pending', time: '2 hours ago' },
  ],
  enterprise: [
    { id: 'ORD-301', platform: 'Multi-Brand', customer: 'Mall Food Court', items: ['Brand A + B + C'], amount: 85000, status: 'delivered', time: '15 min ago' },
    { id: 'ORD-302', platform: 'Zomato', customer: 'Premium Customers', items: ['High-Value Orders x 50'], amount: 45000, status: 'preparing', time: '45 min ago' },
    { id: 'ORD-303', platform: 'Swiggy', customer: 'Corporate Events', items: ['Party Order x 500'], amount: 150000, status: 'preparing', time: '2 hours ago' },
    { id: 'ORD-304', platform: 'Payout Issue', customer: 'Customer Complaint', items: ['Refund Processing'], amount: -2500, status: 'dispute', time: '3 hours ago' },
  ]
}

// Sample payouts for demo
export const SAMPLE_PAYOUTS = {
  cloud: [
    { id: 'PAY-001', platform: 'Zomato', amount: 15420, date: '2026-02-06', status: 'credited', orders: 45 },
    { id: 'PAY-002', platform: 'Swiggy', amount: 12850, date: '2026-02-05', status: 'credited', orders: 38 },
    { id: 'PAY-003', platform: 'Direct', amount: 5200, date: '2026-02-06', status: 'pending', orders: 15 },
  ],
  tiffin: [
    { id: 'PAY-101', platform: 'Subscriptions', amount: 45000, date: '2026-02-01', status: 'credited', customers: 120 },
    { id: 'PAY-102', platform: 'Zomato', amount: 28000, date: '2026-02-06', status: 'credited', orders: 85 },
  ],
  pro: [
    { id: 'PAY-201', platform: 'Zomato', amount: 125000, date: '2026-02-06', status: 'credited', orders: 420 },
    { id: 'PAY-202', platform: 'Swiggy', amount: 98000, date: '2026-02-06', status: 'credited', orders: 380 },
    { id: 'PAY-203', platform: 'ONDC', amount: 45000, date: '2026-02-05', status: 'pending', orders: 180 },
  ],
  enterprise: [
    { id: 'PAY-301', platform: 'Zomato', amount: 450000, date: '2026-02-06', status: 'credited', orders: 1500 },
    { id: 'PAY-302', platform: 'Swiggy', amount: 380000, date: '2026-02-06', status: 'credited', orders: 1200 },
    { id: 'PAY-303', platform: 'ONDC', amount: 180000, date: '2026-02-05', status: 'pending', orders: 600 },
    { id: 'PAY-304', platform: 'Multi-Brand', amount: 650000, date: '2026-02-06', status: 'dispute', orders: 800 },
  ]
}

// Sample disputes for enterprise
export const SAMPLE_DISPUTES = [
  { id: 'DSP-001', orderId: 'ORD-304', customer: 'Mall Food Court', issue: 'Wrong item delivered', amount: 2500, status: 'open', date: '2026-02-06' },
  { id: 'DSP-002', orderId: 'ORD-298', customer: 'Premium Customer', issue: 'Delayed delivery - refund requested', amount: 850, status: 'resolved', date: '2026-02-05' },
  { id: 'DSP-003', orderId: 'ORD-312', customer: 'Corporate Event', issue: 'Quantity mismatch', amount: 5000, status: 'under_review', date: '2026-02-07' },
]

// Dashboard stats
export const DASHBOARD_STATS = {
  cloud: {
    todayOrders: 28,
    todayRevenue: 6850,
    pendingOrders: 3,
    avgOrderValue: 245,
    platforms: ['Zomato', 'Swiggy', 'Direct'],
    weeklyTrend: [22, 25, 18, 30, 28, 24, 28]
  },
  tiffin: {
    todayOrders: 85,
    todayRevenue: 42500,
    pendingOrders: 12,
    avgOrderValue: 500,
    platforms: ['Subscriptions', 'WhatsApp', 'Corporate'],
    weeklyTrend: [80, 90, 85, 95, 88, 82, 85]
  },
  pro: {
    todayOrders: 150,
    todayRevenue: 125000,
    pendingOrders: 25,
    avgOrderValue: 833,
    platforms: ['Zomato', 'Swiggy', 'ONDC', 'Direct'],
    weeklyTrend: [140, 155, 145, 160, 150, 148, 150]
  },
  enterprise: {
    todayOrders: 500,
    todayRevenue: 450000,
    pendingOrders: 85,
    avgOrderValue: 900,
    platforms: ['Multi-Brand', 'Zomato', 'Swiggy', 'ONDC', 'Dunzo'],
    weeklyTrend: [480, 520, 490, 550, 510, 495, 500],
    disputes: 3,
    payoutReconciliation: 12
  }
}

// Menu items
export const MENU_ITEMS = {
  cloud: [
    { id: 1, name: 'Butter Chicken', price: 250, category: 'Main Course', available: true, orders: 45 },
    { id: 2, name: 'Chicken Biryani', price: 220, category: 'Rice', available: true, orders: 38 },
    { id: 3, name: 'Paneer Tikka', price: 180, category: 'Starter', available: true, orders: 25 },
    { id: 4, name: 'Naan', price: 30, category: 'Bread', available: true, orders: 120 },
    { id: 5, name: 'Dal Makhani', price: 150, category: 'Main Course', available: false, orders: 20 },
  ],
  tiffin: [
    { id: 1, name: 'Standard Thali', price: 120, category: 'Thali', available: true, orders: 500 },
    { id: 2, name: 'Premium Thali', price: 180, category: 'Thali', available: true, orders: 350 },
    { id: 3, name: 'Jain Thali', price: 200, category: 'Thali', available: true, orders: 80 },
    { id: 4, name: 'South Indian Thali', price: 150, category: 'Thali', available: true, orders: 200 },
  ],
  pro: [
    { id: 1, name: 'Executive Thali', price: 250, category: 'Premium', available: true, orders: 300 },
    { id: 2, name: 'Chef Special Biryani', price: 350, category: 'Rice', available: true, orders: 180 },
    { id: 3, name: 'Healthy Bowl', price: 200, category: 'Health', available: true, orders: 150 },
    { id: 4, name: 'Party Pack (50 pax)', price: 8000, category: 'Bulk', available: true, orders: 25 },
  ],
  enterprise: [
    { id: 1, name: 'Brand A: Premium Indian', price: 300, category: 'Brand A', available: true, orders: 500 },
    { id: 2, name: 'Brand B: Asian Fusion', price: 280, category: 'Brand B', available: true, orders: 450 },
    { id: 3, name: 'Brand C: Quick Bites', price: 150, category: 'Brand C', available: true, orders: 800 },
    { id: 4, name: 'Brand D: Healthy', price: 250, category: 'Brand D', available: true, orders: 300 },
  ]
}

// Tier-specific UI configurations
export const TIER_CONFIG = {
  cloud: {
    primaryColor: '#3b82f6',
    secondaryColor: '#1d4ed8',
    accentColor: '#60a5fa',
    bgGradient: 'from-blue-500 to-blue-700',
    cardBg: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  tiffin: {
    primaryColor: '#22c55e',
    secondaryColor: '#16a34a',
    accentColor: '#4ade80',
    bgGradient: 'from-green-500 to-green-700',
    cardBg: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  pro: {
    primaryColor: '#f59e0b',
    secondaryColor: '#d97706',
    accentColor: '#fbbf24',
    bgGradient: 'from-amber-500 to-amber-700',
    cardBg: 'bg-amber-50',
    iconColor: 'text-amber-600'
  },
  enterprise: {
    primaryColor: '#a855f7',
    secondaryColor: '#9333ea',
    accentColor: '#c084fc',
    bgGradient: 'from-purple-500 to-purple-700',
    cardBg: 'bg-purple-50',
    iconColor: 'text-purple-600'
  }
}
