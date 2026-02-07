import React, { useState } from 'react'
import Card from './Card'
import Badge from './Badge'
import Button from './Button'
import { formatCurrency, getPlatformIcon } from '../utils/helpers'
import { AlertTriangle, CheckCircle, Clock, Search, Filter, Download } from 'lucide-react'

const PayoutAuditor = ({ payouts }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  
  const filteredPayouts = payouts.filter(payout => {
    const matchesSearch = payout.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          payout.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || payout.status === filter
    return matchesSearch && matchesFilter
  })
  
  const totalCredited = payouts
    .filter(p => p.status === 'credited')
    .reduce((sum, p) => sum + p.amount, 0)
  
  const totalPending = payouts
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0)
  
  const totalDisputes = payouts
    .filter(p => p.status === 'dispute')
    .reduce((sum, p) => sum + p.amount, 0)
  
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-green-50 border border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Total Credited</p>
              <p className="text-2xl font-bold text-green-700">{formatCurrency(totalCredited)}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </Card>
        
        <Card className="bg-yellow-50 border border-yellow-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600 font-medium">Pending</p>
              <p className="text-2xl font-bold text-yellow-700">{formatCurrency(totalPending)}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </Card>
        
        <Card className="bg-red-50 border border-red-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-600 font-medium">In Dispute</p>
              <p className="text-2xl font-bold text-red-700">{formatCurrency(totalDisputes)}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </Card>
      </div>
      
      {/* Reconciliation Status */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Payout Reconciliation</h3>
            <p className="text-sm text-gray-500">Track and audit all platform payouts</p>
          </div>
          <Button variant="outline" size="sm" icon={Download}>
            Export Report
          </Button>
        </div>
        
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by platform or payout ID..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="credited">Credited</option>
              <option value="pending">Pending</option>
              <option value="dispute">Dispute</option>
            </select>
          </div>
        </div>
        
        {/* Payouts Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Payout ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Platform</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Orders</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayouts.map((payout) => (
                <tr 
                  key={payout.id} 
                  className="border-b border-gray-50 hover:bg-gray-50"
                >
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">
                    {payout.id}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <span className="flex items-center">
                      <span className="mr-2">{getPlatformIcon(payout.platform)}</span>
                      {payout.platform}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {payout.orders} orders
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                    {formatCurrency(payout.amount)}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{payout.date}</td>
                  <td className="py-3 px-4">
                    <Badge 
                      variant={
                        payout.status === 'credited' ? 'success' :
                        payout.status === 'pending' ? 'warning' : 'danger'
                      }
                    >
                      {payout.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      {/* Audit Trail */}
      <Card className="bg-purple-50 border-purple-100">
        <div className="flex items-start">
          <div className="p-3 bg-purple-100 rounded-xl mr-4">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-purple-900">Enterprise Feature: Payout Auditor</h4>
            <p className="text-sm text-purple-700 mt-1">
              This is one of our unique features that NO competitor offers. Track every paisa across all platforms 
              with automatic reconciliation and dispute detection. Built for cloud kitchens who lose money on 
              payout discrepancies.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default PayoutAuditor
