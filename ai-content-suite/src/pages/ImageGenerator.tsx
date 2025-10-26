import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { TopBar } from '@/components/layout/Navigation'
import { Button } from '@/components/ui/Button'
import { Textarea, Select } from '@/components/ui/Input'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'

export default function ImageGenerator() {
  const navigate = useNavigate()
  const { profile } = useAuth()
  const [prompt, setPrompt] = useState('')
  const [model, setModel] = useState('stable-diffusion')
  const [aspectRatio, setAspectRatio] = useState('1:1')
  const [loading, setLoading] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  const aspectRatios = [
    { value: '1:1', label: 'Square (1:1)' },
    { value: '16:9', label: 'Landscape (16:9)' },
    { value: '9:16', label: 'Portrait (9:16)' },
    { value: '4:3', label: 'Classic (4:3)' },
  ]

  const models = [
    { value: 'stable-diffusion', label: 'Stable Diffusion' },
    { value: 'dall-e-3', label: 'DALL-E 3' },
    { value: 'midjourney', label: 'Midjourney' },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    try {
      // Call the edge function for AI image generation
      const { data: functionData, error: functionError } = await supabase.functions.invoke('generate-image', {
        body: { prompt, model, aspectRatio, userId: profile?.id }
      })

      if (functionError) throw functionError
      
      if (!functionData.success) {
        throw new Error('Image generation failed')
      }

      // Save to database
      const { data, error } = await supabase
        .from('content')
        .insert({
          user_id: profile?.id,
          content_type: 'image',
          source_type: 'ai_generated',
          file_url: functionData.imageUrl,
          thumbnail_url: functionData.imageUrl,
          prompt: prompt,
          ai_model: model,
          aspect_ratio: aspectRatio,
          width: functionData.metadata.width,
          height: functionData.metadata.height,
          format: functionData.metadata.format,
          status: 'completed',
          generation_params: { model, aspectRatio },
        })
        .select()
        .single()

      if (error) throw error

      setGeneratedImage(data.file_url)
      
      // Update user quota
      if (profile) {
        await supabase
          .from('users')
          .update({
            images_generated_today: profile.images_generated_today + 1,
          })
          .eq('id', profile.id)
      }
    } catch (error) {
      console.error('Error generating image:', error)
      alert('Failed to generate image. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleOptimizePrompt = async () => {
    if (!prompt.trim()) return

    try {
      const { data, error } = await supabase.functions.invoke('optimize-prompt', {
        body: { prompt, contentType: 'image' }
      })

      if (error) throw error
      
      if (data.success) {
        setPrompt(data.optimizedPrompt)
      }
    } catch (error) {
      console.error('Error optimizing prompt:', error)
    }
  }

  return (
    <div className="min-h-screen">
      <TopBar title="Image Generator" showBack />

      <div className="p-4 space-y-6 max-w-4xl mx-auto">
        {/* Prompt Input */}
        <Textarea
          label="Describe your image"
          placeholder="A beautiful sunset over the ocean with sailboats..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          characterCount={prompt.length}
          maxLength={500}
          rows={4}
        />

        {/* AI Optimize Button */}
        <Button
          variant="secondary"
          onClick={handleOptimizePrompt}
          className="w-full"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          AI Optimize Prompt
        </Button>

        {/* Model Selection */}
        <Select
          label="AI Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          options={models}
        />

        {/* Aspect Ratio Selection */}
        <div>
          <label className="block text-sm font-medium text-neutral-600 dark:text-dark-text-secondary mb-3">
            Aspect Ratio
          </label>
          <div className="flex gap-2 flex-wrap">
            {aspectRatios.map((ratio) => (
              <button
                key={ratio.value}
                onClick={() => setAspectRatio(ratio.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  aspectRatio === ratio.value
                    ? 'bg-primary-500 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {ratio.label}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={handleGenerate}
          loading={loading}
          disabled={!prompt.trim() || loading}
          className="w-full"
        >
          Generate Image
        </Button>

        {/* Preview */}
        {generatedImage && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">
              Generated Image
            </h3>
            <div className="bg-white dark:bg-dark-surface rounded-lg p-4 shadow-md">
              <img
                src={generatedImage}
                alt="Generated"
                className="w-full rounded-md"
              />
              <div className="flex gap-3 mt-4">
                <Button variant="secondary" onClick={() => navigate('/gallery')}>
                  View in Gallery
                </Button>
                <Button onClick={() => setGeneratedImage(null)}>
                  Generate Another
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Quota Info */}
        {profile && (
          <div className="text-center text-sm text-neutral-600 dark:text-dark-text-secondary">
            {profile.images_quota_daily - profile.images_generated_today} images remaining today
          </div>
        )}
      </div>
    </div>
  )
}
