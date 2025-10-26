import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface User {
  id: string
  auth_user_id: string
  email: string
  username?: string
  full_name?: string
  avatar_url?: string
  theme: 'light' | 'dark' | 'auto'
  language: string
  timezone: string
  plan_type: 'free' | 'pro' | 'enterprise'
  images_generated_today: number
  videos_generated_today: number
  images_quota_daily: number
  videos_quota_daily: number
  storage_used_mb: number
  storage_quota_mb: number
  created_at: string
  updated_at: string
  last_active_at: string
}

export interface Content {
  id: string
  user_id: string
  project_id?: string
  content_type: 'image' | 'video' | 'audio'
  source_type: 'ai_generated' | 'uploaded' | 'imported' | 'edited'
  file_url: string
  file_size_mb?: number
  thumbnail_url?: string
  width?: number
  height?: number
  aspect_ratio?: string
  duration_seconds?: number
  format?: string
  prompt?: string
  negative_prompt?: string
  ai_model?: string
  generation_params?: Record<string, any>
  status: 'processing' | 'completed' | 'failed' | 'pending'
  processing_steps?: any[]
  error_message?: string
  title?: string
  description?: string
  tags?: string[]
  is_public: boolean
  view_count: number
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  user_id: string
  name: string
  description?: string
  type?: 'image' | 'video' | 'mixed'
  brand_colors?: any[]
  brand_fonts?: any[]
  brand_style?: string
  is_template: boolean
  is_public: boolean
  template_price?: number
  tags?: string[]
  thumbnail_url?: string
  created_at: string
  updated_at: string
}
