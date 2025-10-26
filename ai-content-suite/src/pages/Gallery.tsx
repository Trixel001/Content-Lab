import React, { useEffect, useState } from 'react'
import { TopBar } from '@/components/layout/Navigation'
import { ContentCard } from '@/components/ui/Card'
import { useAuth } from '@/contexts/AuthContext'
import { supabase, Content } from '@/lib/supabase'

export default function Gallery() {
  const { profile } = useAuth()
  const [content, setContent] = useState<Content[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContent()
  }, [profile])

  const fetchContent = async () => {
    if (!profile) return

    try {
      const { data, error } = await supabase
        .from('content')
        .select('*')
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setContent(data || [])
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <TopBar title="Gallery" />

      <div className="p-4">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-neutral-600">Loading your content...</p>
          </div>
        ) : content.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-neutral-600 dark:text-dark-text-secondary">
              No content yet. Start creating!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {content.map((item) => (
              <ContentCard
                key={item.id}
                title={item.title || 'Untitled'}
                imageUrl={item.thumbnail_url || item.file_url}
                status={item.status}
                createdAt={item.created_at}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
