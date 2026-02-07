import React, { useState } from 'react'
import Card from './Card'
import Badge from './Badge'
import { formatCurrency } from '../utils/helpers'
import { Plus, Edit2, Trash2, Search, Filter } from 'lucide-react'

const MenuManager = ({ menuItems, tier }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  
  const categories = [...new Set(menuItems.map(item => item.category))]
  
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })
  
  const stats = {
    total: menuItems.length,
    available: menuItems.filter(i => i.available).length,
    unavailable: menuItems.filter(i => !i.available).length,
    totalOrders: menuItems.reduce((sum, i) => sum + i.orders, 0)
  }
  
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-sm text-gray-500">Total Items</p>
        </Card>
        <Card className="text-center bg-green-50 border-green-100">
          <p className="text-2xl font-bold text-green-600">{stats.available}</p>
          <p className="text-sm text-gray-500">Available</p>
        </Card>
        <Card className="text-center bg-red-50 border-red-100">
          <p className="text-2xl font-bold text-red-600">{stats.unavailable}</p>
          <p className="text-sm text-gray-500">Unavailable</p>
        </Card>
        <Card className="text-center bg-blue-50 border-blue-100">
          <p className="text-2xl font-bold text-blue-600">{stats.totalOrders}</p>
          <p className="text-sm text-gray-500">Total Orders</p>
        </Card>
      </div>
      
      {/* Actions Bar */}
      <Card className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex-1 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search menu items..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          
          <button 
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Item
          </button>
        </div>
      </Card>
      
      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <Card key={item.id} hover={true}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{item.name}</h4>
                <Badge variant={item.available ? 'success' : 'danger'} size="sm">
                  {item.available ? 'Available' : 'Unavailable'}
                </Badge>
              </div>
              <span className="text-lg font-bold text-green-600">
                {formatCurrency(item.price)}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
              <span>{item.category}</span>
              <span>{item.orders} orders</span>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <Edit2 className="w-4 h-4 mr-2" />
                Edit
              </button>
              <button className="flex items-center justify-center px-3 py-2 border border-red-300 rounded-lg text-red-600 hover:bg-red-50 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>
      
      {/* Add Item Modal (Demo) */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Menu Item</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
                <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Enter item name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="₹0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <button 
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  onClick={() => setShowAddModal(false)}
                >
                  Add Item
                </button>
                <button 
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default MenuManager
