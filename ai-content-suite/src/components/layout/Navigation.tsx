import React from 'react'
import { Home, Image, Grid, Calendar, User } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  { icon: Home, label: 'Dashboard', route: '/' },
  { icon: Image, label: 'Create', route: '/create' },
  { icon: Grid, label: 'Gallery', route: '/gallery' },
  { icon: Calendar, label: 'Schedule', route: '/schedule' },
  { icon: User, label: 'Profile', route: '/profile' },
]

export function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-dark-surface-elevated border-t border-neutral-200 dark:border-dark-border shadow-lg z-50">
      <div className="flex items-center justify-around h-full px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.route
          
          return (
            <button
              key={item.route}
              onClick={() => navigate(item.route)}
              className="flex flex-col items-center justify-center flex-1 h-full transition-colors"
              aria-label={item.label}
            >
              <Icon
                size={24}
                className={isActive ? 'text-primary-500' : 'text-neutral-400'}
              />
              <span className={`text-xs mt-1 font-body ${isActive ? 'text-primary-500 font-semibold' : 'text-neutral-400'}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

interface TopBarProps {
  title: string
  showBack?: boolean
  actions?: React.ReactNode
}

export function TopBar({ title, showBack, actions }: TopBarProps) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 h-14 bg-white dark:bg-dark-surface border-b border-neutral-200 dark:border-dark-border">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-neutral-100 dark:hover:bg-dark-surface-elevated rounded-md"
              aria-label="Go back"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-neutral-800 dark:text-dark-text-primary">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          <h1 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary font-heading">
            {title}
          </h1>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </header>
  )
}

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-dark-bg pb-16 md:pb-0">
      {children}
      <BottomNav />
    </div>
  )
}
