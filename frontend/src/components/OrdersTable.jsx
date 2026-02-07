import React from 'react'
import Card from './Card'
import Badge from './Badge'
import { formatCurrency, getStatusColor, getPlatformIcon } from '../utils/helpers'

const OrdersTable = ({ orders, tier }) => {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          View All →
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Order ID</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Platform</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Customer</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Items</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Time</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr 
                key={order.id} 
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-4 text-sm font-medium text-gray-900">
                  {order.id}
                </td>
                <td className="py-3 px-4 text-sm">
                  <span className="flex items-center">
                    <span className="mr-2">{getPlatformIcon(order.platform)}</span>
                    {order.platform}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-700">{order.customer}</td>
                <td className="py-3 px-4 text-sm text-gray-500">
                  {order.items.slice(0, 2).join(', ')}
                  {order.items.length > 2 && ` +${order.items.length - 2}`}
                </td>
                <td className="py-3 px-4 text-sm font-medium text-gray-900">
                  {formatCurrency(order.amount)}
                </td>
                <td className="py-3 px-4">
                  <Badge variant={order.status === 'dispute' ? 'danger' : 'success'} size="sm">
                    {order.status}
                  </Badge>
                </td>
                <td className="py-3 px-4 text-sm text-gray-500">{order.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export default OrdersTable
