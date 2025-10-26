import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Wand2, Edit3 } from 'lucide-react'
import { TopBar } from '@/components/layout/Navigation'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'

export default function VideoCreator() {
  const navigate = useNavigate()
  const { profile } = useAuth()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  
  // Form state
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState('instagram')
  const [tone, setTone] = useState('casual')
  const [duration, setDuration] = useState(30)
  const [script, setScript] = useState<any>(null)
  const [editedScript, setEditedScript] = useState('')

  const platforms = [
    { value: 'instagram', label: 'Instagram Reels' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'youtube', label: 'YouTube Shorts' },
  ]

  const tones = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'funny', label: 'Funny' },
    { value: 'educational', label: 'Educational' },
  ]

  const durations = [
    { value: '15', label: '15 seconds' },
    { value: '30', label: '30 seconds' },
    { value: '60', label: '60 seconds' },
  ]

  const handleGenerateScript = async () => {
    if (!topic.trim()) return

    setLoading(true)
    try {
      const { data, error } = await supabase.functions.invoke('generate-video-script', {
        body: { topic, tone, platform, duration }
      })

      if (error) throw error

      if (data.success) {
        setScript(data.script)
        setEditedScript(JSON.stringify(data.script, null, 2))
        setStep(2)
      }
    } catch (error) {
      console.error('Error generating script:', error)
      alert('Failed to generate script. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateVideo = async () => {
    if (!script) return

    setLoading(true)
    try {
      // Save video project to database
      const { data, error } = await supabase
        .from('content')
        .insert({
          user_id: profile?.id,
          content_type: 'video',
          source_type: 'ai_generated',
          file_url: `https://via.placeholder.com/1080x1920/4A6CF7/white?text=Video+${Date.now()}`,
          thumbnail_url: `https://via.placeholder.com/400x600/4A6CF7/white?text=Thumbnail`,
          title: script.title,
          description: script.hook,
          prompt: topic,
          duration_seconds: duration,
          aspect_ratio: platform === 'youtube' ? '16:9' : '9:16',
          status: 'completed',
          generation_params: { platform, tone, duration, script },
        })
        .select()
        .single()

      if (error) throw error

      // Update user quota
      if (profile) {
        await supabase
          .from('users')
          .update({
            videos_generated_today: profile.videos_generated_today + 1,
          })
          .eq('id', profile.id)
      }

      alert('Video created successfully!')
      navigate('/gallery')
    } catch (error) {
      console.error('Error creating video:', error)
      alert('Failed to create video. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <TopBar title="Video Creator" showBack />

      <div className="p-4 space-y-6 max-w-4xl mx-auto">
        {/* Progress Stepper */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                step >= s ? 'bg-primary-500 text-white' : 'bg-neutral-200 text-neutral-400'
              }`}>
                {s}
              </div>
              {s < 4 && <div className={`w-12 h-1 ${step > s ? 'bg-primary-500' : 'bg-neutral-200'}`} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-neutral-800 dark:text-dark-text-primary font-heading">
              Step 1: Video Details
            </h2>

            <Select
              label="Platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              options={platforms}
            />

            <Input
              label="Topic"
              placeholder="What's your video about?"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />

            <Select
              label="Tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              options={tones}
            />

            <Select
              label="Duration"
              value={duration.toString()}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              options={durations}
            />

            <Button
              onClick={handleGenerateScript}
              loading={loading}
              disabled={!topic.trim() || loading}
              className="w-full"
            >
              <Wand2 className="w-5 h-5 mr-2" />
              Generate Script with AI
            </Button>
          </div>
        )}

        {step === 2 && script && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-neutral-800 dark:text-dark-text-primary font-heading">
              Step 2: Review Script
            </h2>

            <div className="bg-white dark:bg-dark-surface rounded-lg p-6 shadow-md space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">{script.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-dark-text-secondary mb-4">
                  Hook: {script.hook}
                </p>
              </div>

              <div className="space-y-4">
                {script.scenes.map((scene: any) => (
                  <div key={scene.sceneNumber} className="border-l-4 border-primary-500 pl-4 py-2">
                    <p className="font-semibold text-sm text-primary-500">
                      Scene {scene.sceneNumber} ({scene.duration}s)
                    </p>
                    <p className="text-neutral-800 dark:text-dark-text-primary mt-1">
                      {scene.voiceover}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Visual: {scene.visualDescription}
                    </p>
                    {scene.textOverlay && (
                      <p className="text-xs text-neutral-500">
                        Text: "{scene.textOverlay}"
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200">
                <p className="text-sm text-neutral-600">
                  Hashtags: {script.hashtags.join(' ')}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(1)}>
                <Edit3 className="w-5 h-5 mr-2" />
                Edit Details
              </Button>
              <Button onClick={() => setStep(3)} className="flex-1">
                Continue to Visuals
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-neutral-800 dark:text-dark-text-primary font-heading">
              Step 3: Visual Settings
            </h2>

            <div className="bg-white dark:bg-dark-surface rounded-lg p-6 shadow-md space-y-4">
              <p className="text-neutral-600 dark:text-dark-text-secondary">
                AI will generate visuals based on your script. You can customize:
              </p>
              
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-500" />
                  <span>Background music</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-500" />
                  <span>Motion effects</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-500" />
                  <span>Text overlays</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-5 h-5 text-primary-500" />
                  <span>Watermark</span>
                </label>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button onClick={() => setStep(4)} className="flex-1">
                Continue to Review
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-neutral-800 dark:text-dark-text-primary font-heading">
              Step 4: Final Review
            </h2>

            <div className="bg-white dark:bg-dark-surface rounded-lg p-6 shadow-md">
              <div className="aspect-[9/16] max-w-sm mx-auto bg-neutral-100 dark:bg-dark-surface-elevated rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <Play className="w-16 h-16 text-primary-500 mx-auto mb-2" />
                  <p className="text-sm text-neutral-600">Video Preview</p>
                  <p className="text-xs text-neutral-400 mt-1">{duration}s · {platform}</p>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-semibold text-lg mb-2">{script?.title}</h3>
                <p className="text-sm text-neutral-600 mb-4">
                  {script?.scenes.length} scenes · {script?.hashtags.length} hashtags
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(3)}>
                Back
              </Button>
              <Button
                onClick={handleCreateVideo}
                loading={loading}
                disabled={loading}
                className="flex-1"
              >
                <Play className="w-5 h-5 mr-2" />
                Create Video
              </Button>
            </div>

            {/* Quota Info */}
            {profile && (
              <div className="text-center text-sm text-neutral-600 dark:text-dark-text-secondary">
                {profile.videos_quota_daily - profile.videos_generated_today} videos remaining today
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
