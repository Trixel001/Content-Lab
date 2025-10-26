import React, { useState } from 'react'
import { Upload, Check, X } from 'lucide-react'
import { TopBar } from '@/components/layout/Navigation'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'

export default function EditingLab() {
  const { profile } = useAuth()
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [selectedActions, setSelectedActions] = useState<string[]>([])
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<any[]>([])

  const editingActions = [
    { id: 'auto-enhance', label: 'Auto Enhance', description: 'Automatically improve image quality' },
    { id: 'remove-background', label: 'Remove Background', description: 'AI-powered background removal' },
    { id: 'upscale', label: 'Upscale', description: 'Increase resolution 2x' },
    { id: 'resize', label: 'Resize', description: 'Smart crop and resize' },
    { id: 'apply-filter', label: 'Apply Filter', description: 'Apply professional filters' },
    { id: 'add-watermark', label: 'Add Watermark', description: 'Protect your content' },
  ]

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setSelectedFiles(prev => [...prev, ...files])
  }

  const toggleAction = (actionId: string) => {
    setSelectedActions(prev =>
      prev.includes(actionId)
        ? prev.filter(id => id !== actionId)
        : [...prev, actionId]
    )
  }

  const handleProcess = async () => {
    if (selectedFiles.length === 0 || selectedActions.length === 0) {
      alert('Please select files and at least one action')
      return
    }

    setProcessing(true)
    setProgress(0)

    try {
      // Upload files to Supabase storage (simulated)
      const imageUrls = selectedFiles.map((file, i) => 
        URL.createObjectURL(file)
      )

      // Call edge function for batch processing
      const { data, error } = await supabase.functions.invoke('batch-process-images', {
        body: {
          images: imageUrls,
          actions: selectedActions,
          userId: profile?.id
        }
      })

      if (error) throw error

      if (data.success) {
        // Simulate progress
        for (let i = 0; i <= 100; i += 10) {
          setProgress(i)
          await new Promise(resolve => setTimeout(resolve, 200))
        }

        setResults(data.results)

        // Save processed images to database
        for (const result of data.results) {
          await supabase.from('content').insert({
            user_id: profile?.id,
            content_type: 'image',
            source_type: 'edited',
            file_url: result.processedUrl,
            thumbnail_url: result.processedUrl,
            status: 'completed',
            processing_steps: selectedActions,
          })
        }

        alert(`Successfully processed ${data.totalProcessed} images!`)
      }
    } catch (error) {
      console.error('Error processing images:', error)
      alert('Failed to process images. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen pb-20">
      <TopBar title="Editing Lab" showBack />

      <div className="p-4 space-y-6 max-w-6xl mx-auto">
        {/* Upload Zone */}
        <div className="border-2 border-dashed border-neutral-300 dark:border-dark-border rounded-lg p-8 text-center">
          <Upload className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-2">
            Upload Images
          </h3>
          <p className="text-sm text-neutral-600 dark:text-dark-text-secondary mb-4">
            Drag and drop or click to select images
          </p>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload">
            <Button variant="secondary" onClick={() => document.getElementById('file-upload')?.click()}>
              Select Images
            </Button>
          </label>
        </div>

        {/* Selected Files */}
        {selectedFiles.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">
              Selected Images ({selectedFiles.length})
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {selectedFiles.map((file, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square bg-neutral-100 dark:bg-dark-surface rounded-lg overflow-hidden">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="absolute top-2 right-2 w-6 h-6 bg-semantic-error text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={16} />
                  </button>
                  <p className="text-xs text-neutral-600 mt-1 truncate">{file.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Editing Actions */}
        <div>
          <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">
            Select Editing Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {editingActions.map((action) => (
              <label
                key={action.id}
                className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedActions.includes(action.id)
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
                    : 'border-neutral-200 dark:border-dark-border hover:border-neutral-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedActions.includes(action.id)}
                  onChange={() => toggleAction(action.id)}
                  className="w-5 h-5 text-primary-500 rounded mt-0.5"
                />
                <div className="flex-1">
                  <p className="font-semibold text-neutral-800 dark:text-dark-text-primary">
                    {action.label}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-dark-text-secondary">
                    {action.description}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Process Button */}
        <Button
          onClick={handleProcess}
          loading={processing}
          disabled={selectedFiles.length === 0 || selectedActions.length === 0 || processing}
          className="w-full"
        >
          {processing ? 'Processing...' : `Process ${selectedFiles.length} Image(s)`}
        </Button>

        {/* Progress */}
        {processing && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-600">Processing...</span>
              <span className="font-semibold text-primary-500">{progress}%</span>
            </div>
            <div className="w-full bg-neutral-200 dark:bg-dark-border rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-dark-text-primary mb-4">
              Processed Images
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {results.map((result, index) => (
                <div key={index} className="relative">
                  <div className="aspect-square bg-neutral-100 dark:bg-dark-surface rounded-lg overflow-hidden">
                    <img
                      src={result.processedUrl}
                      alt={`Processed ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-2 left-2 bg-semantic-success text-white px-2 py-1 rounded-md text-xs flex items-center gap-1">
                    <Check size={12} />
                    Completed
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <Button variant="secondary" className="flex-1">
                Download All
              </Button>
              <Button className="flex-1">
                Save to Gallery
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
