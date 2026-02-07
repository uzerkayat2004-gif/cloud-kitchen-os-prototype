import React from 'react'
import { 
  ShoppingCart, 
  DollarSign, 
  Clock, 
  TrendingUp,
  AlertCircle
} from 'lucide-react'
import Card from './Card'
import Badge from './Badge'
import { formatCurrency, getPlatformIcon } from '../utils/helpers'

const StatCard = ({ icon: Icon, title, value, subtitle, color, trend }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    purple: 'bg-purple-50 text-purple-600'
  }
  
  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center mt-2 text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span className="text-sm font-medium">{trend}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  )
}

const DashboardStats = ({ stats, tier }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard 
        icon={ShoppingCart}
        title="Today's Orders"
        value={stats.todayOrders}
        subtitle="Orders received"
        color="blue"
        trend="+12% vs yesterday"
      />
      
      <StatCard 
        icon={DollarSign}
        title="Today's Revenue"
        value={formatCurrency(stats.todayRevenue)}
        subtitle="Gross revenue"
        color="green"
        trend="+8% vs yesterday"
      />
      
      <StatCard 
        icon={Clock}
        title="Pending Orders"
        value={stats.pendingOrders}
        subtitle="Awaiting preparation"
        color="yellow"
      />
      
      <StatCard 
        icon={AlertCircle}
        title="Avg Order Value"
        value={formatCurrency(stats.avgOrderValue)}
        subtitle="Per order"
        color="purple"
        trend="+5% vs yesterday"
      />
    </div>
  )
}

export default DashboardStats
