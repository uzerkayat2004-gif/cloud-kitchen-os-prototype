import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import DashboardStats from './components/DashboardStats'
import OrdersTable from './components/OrdersTable'
import WeeklyTrendChart from './components/WeeklyTrendChart'
import TierSelector from './components/TierSelector'
import PayoutAuditor from './components/PayoutAuditor'
import DisputeTracking from './components/DisputeTracking'
import MenuManager from './components/MenuManager'
import { TIERS, SAMPLE_ORDERS, SAMPLE_PAYOUTS, SAMPLE_DISPUTES, MENU_ITEMS, DASHBOARD_STATS } from './data/tierData'
import { Bell, Search, User, ChevronDown, LogOut, Settings, HelpCircle } from 'lucide-react'

function App() {
  const [selectedTier, setSelectedTier] = useState('enterprise')
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  
  const tier = TIERS[selectedTier]
  const stats = DASHBOARD_STATS[selectedTier]
  const orders = SAMPLE_ORDERS[selectedTier]
  const payouts = SAMPLE_PAYOUTS[selectedTier]
  const disputes = SAMPLE_DISPUTES
  const menuItems = MENU_ITEMS[selectedTier]
  
  // Demo mode banner
  const DemoBanner = () => (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 text-center text-sm">
      <span className="font-medium">🚀 Demo Mode</span> - This is a prototype demonstration. 
      Switch tiers to see different features. 
      <span className="ml-2 opacity-75">v1.0.0</span>
    </div>
  )
  
  // Header component
  const Header = () => (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders, customers, menus..."
              className="pl-10 pr-4 py-2 bg-gray-100 border border-transparent rounded-lg focus:bg-white focus:border-gray-300 focus:outline-none w-80"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-medium">
                U
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm font-medium text-gray-900">Uzair Kitchen</p>
                <p className="text-xs text-gray-500">{tier.name}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                <a href="#" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50">
                  <User className="w-4 h-4 mr-3" />
                  Profile
                </a>
                <a href="#" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-50">
                  <Settings className="w-4 h-4 mr-3" />
                  Settings
                </a>
                <hr className="my-2 border-gray-100" />
                <a href="#" className="flex items-center px-4 py-2 text-red-600 hover:bg-red-50">
                  <LogOut className="w-4 h-4 mr-3" />
                  Sign Out
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
  
  // Page content renderer
  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <DashboardStats stats={stats} tier={selectedTier} />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <WeeklyTrendChart tier={selectedTier} />
              </div>
              
              {/* Platform breakdown */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Performance</h3>
                <div className="space-y-4">
                  {stats.platforms.map((platform, index) => (
                    <div key={platform} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-lg mr-3">
                          {platform === 'Zomato' ? '🔴' : 
                           platform === 'Swiggy' ? '🟠' : 
                           platform === 'Direct' ? '💚' : 
                           platform === 'WhatsApp' ? '💬' :
                           platform === 'ONDC' ? '🇮🇳' :
                           platform === 'Multi-Brand' ? '🏢' :
                           platform === 'Dunzo' ? '🛵' :
                           platform === 'Subscription' ? '📅' : '📦'}
                        </div>
                        <span className="font-medium text-gray-900">{platform}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          {formatCurrency(stats.todayRevenue * (0.3 + Math.random() * 0.4))}
                        </p>
                        <p className="text-sm text-gray-500">
                          {Math.round(50 + Math.random() * 100)} orders
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <OrdersTable orders={orders} tier={selectedTier} />
          </div>
        )
        
      case 'orders':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Orders Management</h2>
                <p className="text-gray-500">Track and manage all your orders</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Export Orders
              </button>
            </div>
            <OrdersTable orders={orders} tier={selectedTier} />
          </div>
        )
        
      case 'menu':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Menu Management</h2>
                <p className="text-gray-500">Manage your menu items and pricing</p>
              </div>
            </div>
            <MenuManager menuItems={menuItems} tier={selectedTier} />
          </div>
        )
        
      case 'payouts':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Payout Auditor</h2>
                <p className="text-gray-500">Track and reconcile all platform payouts</p>
              </div>
            </div>
            <PayoutAuditor payouts={payouts} />
          </div>
        )
        
      case 'disputes':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Dispute Tracking</h2>
                <p className="text-gray-500">Manage customer disputes and resolutions</p>
              </div>
            </div>
            <DisputeTracking disputes={disputes} />
          </div>
        )
        
      case 'customers':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Customer Management</h3>
              <p className="text-gray-500">Customer insights and analytics coming soon</p>
            </div>
          </div>
        )
        
      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Analytics</h3>
              <p className="text-gray-500">Detailed analytics and reporting coming soon</p>
            </div>
          </div>
        )
        
      default:
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Page Coming Soon</h3>
            <p className="text-gray-500">This feature is under development</p>
          </div>
        )
    }
  }
  
  // Helper function
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <DemoBanner />
      
      <div className="flex">
        <Sidebar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          tier={selectedTier}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
        />
        
        <div className="flex-1 flex flex-col min-h-screen">
          <Header />
          
          <main className="flex-1 p-6 overflow-auto">
            {/* Tier Selector */}
            <TierSelector selectedTier={selectedTier} onSelect={setSelectedTier} />
            
            {/* Page Content */}
            {renderPage()}
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
