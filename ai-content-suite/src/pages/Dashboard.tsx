import React, { useEffect, useState } from 'react'
import { Image, Video, Scissors, Grid2x2, HardDrive, Zap, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { DashboardTile, StatsCard } from '@/components/ui/Card'
import { FAB } from '@/components/ui/Button'
import { TopBar } from '@/components/layout/Navigation'

export default function Dashboard() {
  const navigate = useNavigate()
  const { profile } = useAuth()
  const [stats, setStats] = useState({
    imagesGenerated: 0,
    videosGenerated: 0,
    storageUsed: 0,
    creditsRemaining: 0,
  })

  useEffect(() => {
    if (profile) {
      setStats({
        imagesGenerated: profile.images_generated_today,
        videosGenerated: profile.videos_generated_today,
        storageUsed: Math.round((profile.storage_used_mb / profile.storage_quota_mb) * 100),
        creditsRemaining: profile.images_quota_daily - profile.images_generated_today,
      })
    }
  }, [profile])

  const tiles = [
    {
      title: 'Image Generator',
      description: 'Create AI-powered images',
      icon: Image,
      gradient: 'from-primary-500 to-primary-400',
      route: '/create',
    },
    {
      title: 'Video Creator',
      description: 'Generate social videos',
      icon: Video,
      gradient: 'from-secondary-500 to-secondary-400',
      route: '/video-creator',
    },
    {
      title: 'Editing Lab',
      description: 'Batch edit your images',
      icon: Scissors,
      gradient: 'from-purple-500 to-purple-400',
      route: '/editing-lab',
    },
    {
      title: 'Gallery',
      description: 'Browse your creations',
      icon: Grid2x2,
      gradient: 'from-teal-500 to-teal-400',
      route: '/gallery',
    },
  ]

  return (
    <div className="min-h-screen">
      <TopBar title="Dashboard" actions={
        <button
          onClick={() => navigate('/profile')}
          className="p-2 hover:bg-neutral-100 dark:hover:bg-dark-surface-elevated rounded-full"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-neutral-800 dark:text-dark-text-primary">
            <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M6 21C6 17.134 8.686 14 12 14C15.314 14 18 17.134 18 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      } />

      <div className="p-4 space-y-6">
        {/* Hero Card */}
        <div className="bg-gradient-to-br from-primary-500 to-primary-400 rounded-lg p-6 text-white">
          <h2 className="text-2xl font-bold font-heading mb-2">
            Welcome back{profile?.full_name ? `, ${profile.full_name}` : ''}!
          </h2>
          <p className="text-white/90">
            Today: {stats.imagesGenerated} images, {stats.videosGenerated} videos
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <StatsCard icon={HardDrive} label="Storage" value={`${stats.storageUsed}%`} />
          <StatsCard icon={Zap} label="Credits" value={stats.creditsRemaining} />
        </div>

        {/* Feature Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tiles.map((tile) => (
            <DashboardTile
              key={tile.route}
              title={tile.title}
              description={tile.description}
              icon={tile.icon}
              gradient={tile.gradient}
              onClick={() => navigate(tile.route)}
            />
          ))}
        </div>
      </div>

      <FAB onClick={() => navigate('/create')} icon={Plus} label="Create New" />
    </div>
  )
}
