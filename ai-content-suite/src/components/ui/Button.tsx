import React from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary'
  loading?: boolean
  children: React.ReactNode
}

export function Button({ 
  variant = 'primary', 
  loading = false, 
  disabled, 
  className = '',
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = 'min-h-[48px] px-8 py-4 rounded-md font-semibold font-body text-base transition-all duration-fast disabled:opacity-40 disabled:cursor-not-allowed'
  
  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-md hover:shadow-primary',
    secondary: 'bg-transparent border-2 border-primary-500 text-primary-500 hover:bg-primary-50',
    tertiary: 'bg-transparent text-primary-500 hover:underline px-4 py-2',
  }

  return (
    <motion.button
      whileHover={{ scale: variant !== 'tertiary' ? 1.02 : 1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Processing...
        </span>
      ) : (
        children
      )}
    </motion.button>
  )
}

export function FAB({ onClick, icon: Icon, label }: { onClick: () => void; icon: React.ElementType; label?: string }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-4 right-4 w-14 h-14 md:w-12 md:h-12 bg-gradient-to-r from-primary-500 to-primary-400 text-white rounded-full shadow-lg flex items-center justify-center z-50 hover:shadow-xl transition-shadow"
      aria-label={label || 'Create New'}
    >
      <Icon className="w-6 h-6" />
    </motion.button>
  )
}
