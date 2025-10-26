import React, { useState, useEffect } from 'react'
import { Calendar, Clock, Send } from 'lucide-react'
import { TopBar } from '@/components/layout/Navigation'
import { Button } from '@/components/ui/Button'
import { Textarea, Select } from '@/components/ui/Input'
import { useAuth } from '@/contexts/AuthContext'
import { supabase, Content } from '@/lib/supabase'

export default function Scheduler() {
  const { profile } = useAuth()
  const [selectedContent, setSelectedContent] = useState<Content | null>(null)
  const [availableContent, setAvailableContent] = useState<Content[]>([])
  const [caption, setCaption] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  const [loading, setLoading] = useState(false)

  const platforms = [
    { id: 'instagram', label: 'Instagram', icon: '📷' },
    { id: 'tiktok', label: 'TikTok', icon: '🎵' },
    { id: 'twitter', label: 'Twitter/X', icon: '🐦' },
    { id: 'facebook', label: 'Facebook', icon: '📘' },
    { id: 'linkedin', label: 'LinkedIn', icon: '💼' },
  ]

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
        .eq('status', 'completed')
        .order('created_at', { ascending: false })
        .limit(20)

      if (error) throw error
      setAvailableContent(data || [])
    } catch (error) {
      console.error('Error fetching content:', error)
    }
  }

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  const generateHashtags = () => {
    const suggestions = ['#ContentCreation', '#AI', '#Creative', '#DigitalArt', '#SocialMedia']
    setCaption(prev => prev + '\n\n' + suggestions.join(' '))
  }

  const handleSchedule = async () => {
    if (!selectedContent || selectedPlatforms.length === 0 || !scheduledDate || !scheduledTime) {
      alert('Please fill all required fields')
      return
    }

    setLoading(true)
    try {
      const scheduledFor = new Date(`${scheduledDate}T${scheduledTime}`)

      const { error } = await supabase
        .from('scheduled_posts')
        .insert({
          user_id: profile?.id,
          content_id: selectedContent.id,
          caption,
          hashtags: caption.match(/#\w+/g) || [],
          platforms: selectedPlatforms,
          scheduled_for: scheduledFor.toISOString(),
          status: 'scheduled',
        })

      if (error) throw error

      alert('Post scheduled successfully!')
      
      // Reset form
      setSelectedContent(null)
      setCaption('')
      setSelectedPlatforms([])
      setScheduledDate('')
      setScheduledTime('')
    } catch (error) {
      console.error('Error scheduling post:', error)
      alert('Failed to schedule post. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <TopBar title="Scheduler" showBack />

      <div className="p-4 space-y-6 max-w-4xl mx-auto">
        {/* Content Selection */}
        <div>
          <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">
            Select Content
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {availableContent.map((content) => (
              <button
                key={content.id}
                onClick={() => setSelectedContent(content)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  selectedContent?.id === content.id
                    ? 'border-primary-500 scale-95'
                    : 'border-transparent hover:border-neutral-300'
                }`}
              >
                <img
                  src={content.thumbnail_url || content.file_url}
                  alt={content.title || 'Content'}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
          {availableContent.length === 0 && (
            <p className="text-center text-neutral-600 py-8">
              No content available. Create some content first!
            </p>
          )}
        </div>

        {selectedContent && (
          <>
            {/* Caption */}
            <div>
              <Textarea
                label="Caption"
                placeholder="Write a caption for your post..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={5}
                characterCount={caption.length}
                maxLength={2200}
              />
              <Button
                variant="tertiary"
                onClick={generateHashtags}
                className="mt-2"
              >
                Suggest Hashtags with AI
              </Button>
            </div>

            {/* Platform Selection */}
            <div>
              <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">
                Select Platforms
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {platforms.map((platform) => (
                  <label
                    key={platform.id}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedPlatforms.includes(platform.id)
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                        : 'border-neutral-200 dark:border-dark-border hover:border-neutral-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedPlatforms.includes(platform.id)}
                      onChange={() => togglePlatform(platform.id)}
                      className="w-5 h-5 text-primary-500 rounded"
                    />
                    <span className="text-2xl">{platform.icon}</span>
                    <span className="font-semibold text-neutral-800 dark:text-dark-text-primary">
                      {platform.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-600 dark:text-dark-text-secondary mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Date
                </label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full min-h-[48px] px-4 py-3 bg-white dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-md text-base"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-600 dark:text-dark-text-secondary mb-2">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Time
                </label>
                <input
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-3 bg-white dark:bg-dark-surface border border-neutral-200 dark:border-dark-border rounded-md text-base"
                />
              </div>
            </div>

            {/* Platform Previews */}
            {selectedPlatforms.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">
                  Post Preview
                </h3>
                <div className="bg-white dark:bg-dark-surface rounded-lg p-6 shadow-md">
                  <div className="aspect-square max-w-sm mx-auto bg-neutral-100 dark:bg-dark-surface-elevated rounded-lg overflow-hidden mb-4">
                    <img
                      src={selectedContent.thumbnail_url || selectedContent.file_url}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm text-neutral-800 dark:text-dark-text-primary whitespace-pre-wrap">
                    {caption || 'Your caption will appear here...'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedPlatforms.map(id => {
                      const platform = platforms.find(p => p.id === id)
                      return (
                        <span key={id} className="px-3 py-1 bg-neutral-100 dark:bg-dark-surface-elevated rounded-full text-xs">
                          {platform?.icon} {platform?.label}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Schedule Button */}
            <Button
              onClick={handleSchedule}
              loading={loading}
              disabled={!selectedContent || selectedPlatforms.length === 0 || !scheduledDate || !scheduledTime || loading}
              className="w-full"
            >
              <Send className="w-5 h-5 mr-2" />
              Schedule Post
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
