// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

// Format time ago
export const timeAgo = (timeString) => {
  // For demo purposes, just return the string
  return timeString
}

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    delivered: 'bg-green-100 text-green-800',
    preparing: 'bg-yellow-100 text-yellow-800',
    pending: 'bg-gray-100 text-gray-800',
    confirmed: 'bg-blue-100 text-blue-800',
    dispute: 'bg-red-100 text-red-800',
    credited: 'bg-green-100 text-green-800',
    under_review: 'bg-yellow-100 text-yellow-800',
    open: 'bg-red-100 text-red-800',
    resolved: 'bg-green-100 text-green-800',
    available: 'bg-green-100 text-green-800',
    unavailable: 'bg-red-100 text-red-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

// Calculate profit margin
export const calculateMargin = (revenue, cost) => {
  if (cost === 0) return 100
  return ((revenue - cost) / revenue * 100).toFixed(1)
}

// Get tier badge class
export const getTierBadgeClass = (tier) => {
  const classes = {
    cloud: 'bg-blue-100 text-blue-800',
    tiffin: 'bg-green-100 text-green-800',
    pro: 'bg-amber-100 text-amber-800',
    enterprise: 'bg-purple-100 text-purple-800'
  }
  return classes[tier] || classes.cloud
}

// Truncate text
export const truncate = (text, maxLength = 50) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// Generate random trend data
export const generateTrendData = (baseValue, variance = 0.2) => {
  const data = []
  for (let i = 6; i >= 0; i--) {
    const factor = 1 + (Math.random() - 0.5) * variance
    data.push(Math.round(baseValue * factor))
  }
  return data
}

// Platform icons (simple text mapping)
export const getPlatformIcon = (platform) => {
  const icons = {
    'Zomato': '🔴',
    'Swiggy': '🟠',
    'Direct': '💚',
    'WhatsApp': '💬',
    'Subscription': '📅',
    'ONDC': '🇮🇳',
    'Multi-Brand': '🏢',
    'Dunzo': '🛵'
  }
  return icons[platform] || '📦'
}
