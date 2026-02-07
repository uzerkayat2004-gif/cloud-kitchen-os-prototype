import React from 'react'
import { TIERS } from '../data/tierData'
import { Check, Crown, Zap, Rocket, Star } from 'lucide-react'

const TierSelector = ({ selectedTier, onSelect }) => {
  const getIcon = (tier) => {
    switch(tier) {
      case 'cloud': return <Rocket className="w-6 h-6" />
      case 'tiffin': return <Zap className="w-6 h-6" />
      case 'pro': return <Star className="w-6 h-6" />
      case 'enterprise': return <Crown className="w-6 h-6" />
      default: return <Star className="w-6 h-6" />
    }
  }
  
  const getGradient = (tier) => {
    switch(tier) {
      case 'cloud': return 'from-blue-500 to-blue-600'
      case 'tiffin': return 'from-green-500 to-green-600'
      case 'pro': return 'from-amber-500 to-amber-600'
      case 'enterprise': return 'from-purple-500 to-purple-600'
      default: return 'from-blue-500 to-blue-600'
    }
  }
  
  const getBorderColor = (tier) => {
    switch(tier) {
      case 'cloud': return 'border-blue-300 hover:border-blue-500'
      case 'tiffin': return 'border-green-300 hover:border-green-500'
      case 'pro': return 'border-amber-300 hover:border-amber-500'
      case 'enterprise': return 'border-purple-300 hover:border-purple-500'
      default: return 'border-gray-300'
    }
  }
  
  const getBgColor = (tier) => {
    switch(tier) {
      case 'cloud': return 'bg-blue-50'
      case 'tiffin': return 'bg-green-50'
      case 'pro': return 'bg-amber-50'
      case 'enterprise': return 'bg-purple-50'
      default: return 'bg-gray-50'
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
      <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
        Select Your Plan
      </h2>
      <p className="text-center text-gray-500 mb-8">
        Choose a tier to explore the features
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(TIERS).map((tier) => (
          <div
            key={tier.id}
            onClick={() => onSelect(tier.id)}
            className={`
              relative rounded-xl p-6 border-2 cursor-pointer transition-all duration-300
              ${selectedTier === tier.id 
                ? `${getBorderColor(tier)} ${getBgColor(tier)} ring-2 ring-offset-2 ring-${tier.color}-500 transform scale-105 shadow-lg` 
                : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
              }
            `}
          >
            {selectedTier === tier.id && (
              <div className={`absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r ${getGradient(tier)} rounded-full flex items-center justify-center`}>
                <Check className="w-5 h-5 text-white" />
              </div>
            )}
            
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${getGradient(tier)} flex items-center justify-center text-white mb-4`}>
              {getIcon(tier.id)}
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {tier.name}
            </h3>
            
            <div className="flex items-baseline mb-4">
              <span className="text-3xl font-bold text-gray-900">₹</span>
              <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
              <span className="text-gray-500 ml-1">/month</span>
            </div>
            
            <ul className="space-y-2">
              {tier.features.slice(0, 4).map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
              {tier.features.length > 4 && (
                <li className="text-sm text-gray-400">
                  +{tier.features.length - 4} more features
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TierSelector
