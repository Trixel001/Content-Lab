import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, LucideIcon } from 'lucide-react'

interface DashboardTileProps {
  title: string
  description: string
  icon: LucideIcon
  onClick: () => void
  gradient?: string
}

export function DashboardTile({ title, description, icon: Icon, onClick, gradient = 'from-primary-500 to-primary-400' }: DashboardTileProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`min-h-[160px] p-6 rounded-lg shadow-md bg-gradient-to-br ${gradient} cursor-pointer transition-shadow duration-normal hover:shadow-lg`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-md bg-white/20 flex items-center justify-center backdrop-blur-sm">
          <Icon size={24} className="text-white" />
        </div>
        <ArrowRight size={20} className="text-white/60" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2 font-heading">
        {title}
      </h3>
      <p className="text-sm text-white/90 font-body">
        {description}
      </p>
    </motion.div>
  )
}

interface ContentCardProps {
  title: string
  imageUrl?: string
  status?: string
  createdAt: string
  onEdit?: () => void
  onDelete?: () => void
}

export function ContentCard({ title, imageUrl, status, createdAt, onEdit, onDelete }: ContentCardProps) {
  return (
    <div className="bg-white dark:bg-dark-surface rounded-md shadow-sm hover:shadow-md transition-shadow p-3">
      {imageUrl && (
        <div className="aspect-square bg-neutral-100 rounded-md overflow-hidden mb-3">
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <h4 className="font-semibold text-base text-neutral-800 dark:text-dark-text-primary truncate mb-1">
        {title}
      </h4>
      <div className="flex items-center justify-between text-xs text-neutral-400">
        <span>{new Date(createdAt).toLocaleDateString()}</span>
        {status && <span className="px-2 py-1 bg-primary-50 text-primary-500 rounded-sm">{status}</span>}
      </div>
    </div>
  )
}

interface StatsCardProps {
  icon: LucideIcon
  label: string
  value: string | number
}

export function StatsCard({ icon: Icon, label, value }: StatsCardProps) {
  return (
    <div className="bg-white dark:bg-dark-surface rounded-lg p-4 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-md bg-primary-50 flex items-center justify-center">
          <Icon size={20} className="text-primary-500" />
        </div>
      </div>
      <p className="text-sm text-neutral-600 dark:text-dark-text-secondary">{label}</p>
      <p className="text-2xl font-bold text-neutral-800 dark:text-dark-text-primary">{value}</p>
    </div>
  )
}
