import React from 'react'
import { 
  LayoutDashboard, 
  ShoppingCart, 
  DollarSign, 
  Utensils, 
  Users, 
  Settings, 
  BarChart3,
  Bell,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Crown,
  Zap,
  Rocket,
  Star
} from 'lucide-react'

const Sidebar = ({ currentPage, setCurrentPage, tier, isCollapsed, setIsCollapsed }) => {
  const TIERS_CONFIG = {
    cloud: { name: 'Cloud', icon: Rocket, color: 'blue' },
    tiffin: { name: 'Tiffin Pro', icon: Zap, color: 'green' },
    pro: { name: 'Cloud Pro', icon: Star, color: 'amber' },
    enterprise: { name: 'Enterprise', icon: Crown, color: 'purple' }
  }
  
  const currentTier = TIERS_CONFIG[tier]
  const TierIcon = currentTier.icon
  
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'orders', icon: ShoppingCart, label: 'Orders' },
    { id: 'menu', icon: Utensils, label: 'Menu' },
    { id: 'payouts', icon: DollarSign, label: 'Payouts', enterprise: true },
    { id: 'disputes', icon: AlertIcon, label: 'Disputes', enterprise: true },
    { id: 'customers', icon: Users, label: 'Customers' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  ]
  
  // Alert icon component inline
  function AlertIcon(props) {
    return (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    )
  }
  
  return (
    <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${
                tier === 'cloud' ? 'from-blue-500 to-blue-600' :
                tier === 'tiffin' ? 'from-green-500 to-green-600' :
                tier === 'pro' ? 'from-amber-500 to-amber-600' :
                'from-purple-500 to-purple-600'
              } flex items-center justify-center text-white`}>
                <TierIcon className="w-6 h-6" />
              </div>
              <div className="ml-3">
                <h2 className="font-bold text-gray-900">CloudKitchen</h2>
                <p className="text-xs text-gray-500">{currentTier.name}</p>
              </div>
            </div>
          )}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          const isEnterpriseOnly = item.enterprise
          
          // Hide enterprise features for non-enterprise tiers
          if (isEnterpriseOnly && tier !== 'enterprise') return null
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`
                w-full flex items-center px-3 py-2.5 rounded-lg transition-colors
                ${isActive 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
              {!isCollapsed && (
                <>
                  <span className="ml-3 font-medium">{item.label}</span>
                  {item.enterprise && tier === 'enterprise' && (
                    <span className="ml-auto px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                      PRO
                    </span>
                  )}
                </>
              )}
            </button>
          )
        })}
      </nav>
      
      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200 space-y-1">
        <button className="w-full flex items-center px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-gray-400" />
          {!isCollapsed && <span className="ml-3">Notifications</span>}
        </button>
        <button className="w-full flex items-center px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-gray-400" />
          {!isCollapsed && <span className="ml-3">Settings</span>}
        </button>
        <button className="w-full flex items-center px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <HelpCircle className="w-5 h-5 text-gray-400" />
          {!isCollapsed && <span className="ml-3">Help</span>}
        </button>
      </div>
    </div>
  )
}

export default Sidebar
