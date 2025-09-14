import React from 'react'
import { Eye, AlertTriangle, CheckCircle } from 'lucide-react'

const AIStatusIndicator = ({ status = 'clear', className = '' }) => {
  const statusConfig = {
    clear: {
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      label: 'Clear',
      description: 'No issues detected'
    },
    analyzing: {
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      label: 'Analyzing',
      description: 'AI monitoring in progress'
    },
    suspicious: {
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      label: 'Alert',
      description: 'Suspicious activity detected'
    }
  }

  const config = statusConfig[status] || statusConfig.clear
  const Icon = config.icon

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`p-2 rounded-full ${config.bgColor}`}>
        <Icon className={`h-4 w-4 ${config.color} ${status === 'analyzing' ? 'animate-pulse' : ''}`} />
      </div>
      <div>
        <div className={`text-sm font-medium ${config.color}`}>
          {config.label}
        </div>
        <div className="text-xs text-text-secondary">
          {config.description}
        </div>
      </div>
    </div>
  )
}

export default AIStatusIndicator