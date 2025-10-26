import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/layout/Navigation'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/contexts/AuthContext'
import { Moon, Sun, Globe, LogOut } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function Profile() {
  const navigate = useNavigate()
  const { profile, signOut } = useAuth()
  const [theme, setTheme] = useState(profile?.theme || 'light')

  const handleSignOut = async () => {
    try {
      await signOut()
      navigate('/auth')
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const handleThemeChange = async (newTheme: 'light' | 'dark' | 'auto') => {
    if (!profile) return

    setTheme(newTheme)
    
    try {
      await supabase
        .from('users')
        .update({ theme: newTheme })
        .eq('id', profile.id)

      // Apply theme
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark')
      } else if (newTheme === 'light') {
        document.documentElement.classList.remove('dark')
      } else {
        // Auto: check system preference
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        document.documentElement.classList.toggle('dark', isDark)
      }
    } catch (error) {
      console.error('Error updating theme:', error)
    }
  }

  return (
    <div className="min-h-screen">
      <TopBar title="Profile" />

      <div className="p-4 space-y-6">
        {/* Profile Header */}
        <div className="bg-white dark:bg-dark-surface rounded-lg p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-500 text-2xl font-bold">
              {profile?.full_name?.charAt(0) || profile?.email.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-neutral-800 dark:text-dark-text-primary">
                {profile?.full_name || 'User'}
              </h2>
              <p className="text-sm text-neutral-600 dark:text-dark-text-secondary">
                {profile?.email}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between py-2 border-t border-neutral-200 dark:border-dark-border">
            <span className="text-sm font-medium text-neutral-600 dark:text-dark-text-secondary">
              Plan
            </span>
            <span className="px-3 py-1 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold capitalize">
              {profile?.plan_type}
            </span>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white dark:bg-dark-surface rounded-lg shadow-sm divide-y divide-neutral-200 dark:divide-dark-border">
          {/* Theme Setting */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? <Moon size={20} className="text-neutral-600" /> : <Sun size={20} className="text-neutral-600" />}
                <span className="font-medium text-neutral-800 dark:text-dark-text-primary">Theme</span>
              </div>
            </div>
            <div className="flex gap-2">
              {['light', 'dark', 'auto'].map((t) => (
                <button
                  key={t}
                  onClick={() => handleThemeChange(t as any)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize ${
                    theme === t
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 dark:bg-dark-surface-elevated text-neutral-600 dark:text-dark-text-secondary hover:bg-neutral-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe size={20} className="text-neutral-600" />
                <span className="font-medium text-neutral-800 dark:text-dark-text-primary">Language</span>
              </div>
              <span className="text-sm text-neutral-600 dark:text-dark-text-secondary">English</span>
            </div>
          </div>
        </div>

        {/* Usage Stats */}
        <div className="bg-white dark:bg-dark-surface rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">Usage Today</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-neutral-600 dark:text-dark-text-secondary">Images</span>
                <span className="text-neutral-800 dark:text-dark-text-primary font-medium">
                  {profile?.images_generated_today}/{profile?.images_quota_daily}
                </span>
              </div>
              <div className="w-full bg-neutral-200 dark:bg-dark-border rounded-full h-2">
                <div
                  className="bg-primary-500 h-2 rounded-full transition-all"
                  style={{ width: `${((profile?.images_generated_today || 0) / (profile?.images_quota_daily || 1)) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-neutral-600 dark:text-dark-text-secondary">Videos</span>
                <span className="text-neutral-800 dark:text-dark-text-primary font-medium">
                  {profile?.videos_generated_today}/{profile?.videos_quota_daily}
                </span>
              </div>
              <div className="w-full bg-neutral-200 dark:bg-dark-border rounded-full h-2">
                <div
                  className="bg-secondary-500 h-2 rounded-full transition-all"
                  style={{ width: `${((profile?.videos_generated_today || 0) / (profile?.videos_quota_daily || 1)) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-neutral-600 dark:text-dark-text-secondary">Storage</span>
                <span className="text-neutral-800 dark:text-dark-text-primary font-medium">
                  {profile?.storage_used_mb}MB/{profile?.storage_quota_mb}MB
                </span>
              </div>
              <div className="w-full bg-neutral-200 dark:bg-dark-border rounded-full h-2">
                <div
                  className="bg-semantic-info h-2 rounded-full transition-all"
                  style={{ width: `${((profile?.storage_used_mb || 0) / (profile?.storage_quota_mb || 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sign Out */}
        <Button
          variant="secondary"
          onClick={handleSignOut}
          className="w-full"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
