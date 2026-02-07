import React, { useState } from 'react'
import Card from './Card'
import Badge from './Badge'
import Button from './Button'
import { formatCurrency, formatDate } from '../utils/helpers'
import { AlertTriangle, MessageCircle, Clock, CheckCircle, XCircle, Search } from 'lucide-react'

const DisputeTracking = ({ disputes }) => {
  const [filter, setFilter] = useState('all')
  const [expandedDispute, setExpandedDispute] = useState(null)
  
  const filteredDisputes = disputes.filter(d => {
    if (filter === 'all') return true
    return d.status === filter
  })
  
  const stats = {
    total: disputes.length,
    open: disputes.filter(d => d.status === 'open').length,
    underReview: disputes.filter(d => d.status === 'under_review').length,
    resolved: disputes.filter(d => d.status === 'resolved').length
  }
  
  const totalAmountAtRisk = disputes
    .filter(d => d.status !== 'resolved')
    .reduce((sum, d) => sum + d.amount, 0)
  
  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-sm text-gray-500">Total Disputes</p>
        </Card>
        <Card className="text-center bg-red-50 border-red-100">
          <p className="text-3xl font-bold text-red-600">{stats.open}</p>
          <p className="text-sm text-gray-500">Open</p>
        </Card>
        <Card className="text-center bg-yellow-50 border-yellow-100">
          <p className="text-3xl font-bold text-yellow-600">{stats.underReview}</p>
          <p className="text-sm text-gray-500">Under Review</p>
        </Card>
        <Card className="text-center bg-green-50 border-green-100">
          <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
          <p className="text-sm text-gray-500">Resolved</p>
        </Card>
      </div>
      
      {/* Amount at Risk Alert */}
      <Card className="bg-orange-50 border-orange-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <AlertTriangle className="w-6 h-6 text-orange-500 mr-3" />
            <div>
              <p className="font-semibold text-orange-900">Amount at Risk</p>
              <p className="text-sm text-orange-700">
                {formatCurrency(totalAmountAtRisk)} pending resolution
              </p>
            </div>
          </div>
          <Button variant="danger" size="sm">
            Take Action
          </Button>
        </div>
      </Card>
      
      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'open', 'under_review', 'resolved'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors
              ${filter === status 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }
            `}
          >
            {status === 'all' ? 'All Disputes' : 
             status === 'under_review' ? 'Under Review' : 
             status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Disputes List */}
      <div className="space-y-4">
        {filteredDisputes.map((dispute) => (
          <Card key={dispute.id} hover={true} onClick={() => setExpandedDispute(
            expandedDispute === dispute.id ? null : dispute.id
          )}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Badge 
                    variant={
                      dispute.status === 'open' ? 'danger' :
                      dispute.status === 'under_review' ? 'warning' : 'success'
                    }
                  >
                    {dispute.status.replace('_', ' ')}
                  </Badge>
                  <span className="text-sm text-gray-500">{dispute.date}</span>
                </div>
                
                <h4 className="font-semibold text-gray-900 mb-1">
                  {dispute.id} - {dispute.customer}
                </h4>
                <p className="text-gray-600 mb-3">{dispute.issue}</p>
                
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center text-gray-500">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    {formatCurrency(dispute.amount)}
                  </span>
                  <span className="flex items-center text-gray-500">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Order: {dispute.orderId}
                  </span>
                </div>
              </div>
              
              <div className="ml-4">
                {dispute.status === 'open' && (
                  <Button variant="outline" size="sm">
                    Resolve
                  </Button>
                )}
                {dispute.status === 'under_review' && (
                  <Button variant="primary" size="sm">
                    Take Action
                  </Button>
                )}
                {dispute.status === 'resolved' && (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                )}
              </div>
            </div>
            
            {/* Expanded Details */}
            {expandedDispute === dispute.id && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h5 className="font-medium text-gray-900 mb-3">Resolution Actions</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Button variant="outline" size="sm">
                    Issue Full Refund
                  </Button>
                  <Button variant="outline" size="sm">
                    Partial Refund
                  </Button>
                  <Button variant="outline" size="sm">
                    Escalate to Platform
                  </Button>
                </div>
                
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Add Internal Note
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={2}
                    placeholder="Document your investigation..."
                  />
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
      
      {/* Enterprise Feature Notice */}
      <Card className="bg-purple-50 border-purple-100">
        <div className="flex items-start">
          <div className="p-3 bg-purple-100 rounded-xl mr-4">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-purple-900">Enterprise Feature: Dispute Tracking</h4>
            <p className="text-sm text-purple-700 mt-1">
              Track, manage, and resolve all customer disputes in one place. No competitor offers this level 
              of dispute management. Protect your revenue and maintain customer satisfaction with centralized 
              issue tracking.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DisputeTracking
