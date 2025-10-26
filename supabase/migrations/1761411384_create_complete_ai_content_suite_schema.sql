-- Migration: create_complete_ai_content_suite_schema
-- Created at: 1761411384

-- AI Content Creation Suite - Comprehensive Database Schema
-- Created: 2025-10-26
-- Description: Production-ready schema for full-featured AI content creation platform

-- ============================================================================
-- CORE USER MANAGEMENT
-- ============================================================================

-- Users table with profile and preferences
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  
  -- Preferences
  theme TEXT DEFAULT 'light' CHECK (theme IN ('light', 'dark', 'auto')),
  language TEXT DEFAULT 'en',
  timezone TEXT DEFAULT 'UTC',
  
  -- Usage limits and quotas
  plan_type TEXT DEFAULT 'free' CHECK (plan_type IN ('free', 'pro', 'enterprise')),
  images_generated_today INTEGER DEFAULT 0,
  videos_generated_today INTEGER DEFAULT 0,
  images_quota_daily INTEGER DEFAULT 10,
  videos_quota_daily INTEGER DEFAULT 3,
  storage_used_mb INTEGER DEFAULT 0,
  storage_quota_mb INTEGER DEFAULT 500,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User settings table for additional preferences
CREATE TABLE IF NOT EXISTS user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Content creation preferences
  default_image_model TEXT DEFAULT 'stable-diffusion',
  default_aspect_ratio TEXT DEFAULT '1:1',
  default_video_platform TEXT DEFAULT 'instagram',
  default_video_tone TEXT DEFAULT 'casual',
  
  -- UI preferences
  show_tutorial BOOLEAN DEFAULT true,
  enable_haptic_feedback BOOLEAN DEFAULT true,
  enable_animations BOOLEAN DEFAULT true,
  
  -- Privacy settings
  save_history BOOLEAN DEFAULT true,
  allow_analytics BOOLEAN DEFAULT true,
  public_gallery BOOLEAN DEFAULT false,
  
  -- Notifications
  enable_push_notifications BOOLEAN DEFAULT true,
  enable_email_updates BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(user_id)
);

-- ============================================================================
-- PROJECTS & WORKSPACES
-- ============================================================================

-- Projects for organizing content creation workflows
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT CHECK (type IN ('image', 'video', 'mixed')),
  
  -- Brand guidelines
  brand_colors JSONB DEFAULT '[]'::jsonb,
  brand_fonts JSONB DEFAULT '[]'::jsonb,
  brand_style TEXT,
  
  -- Project settings
  is_template BOOLEAN DEFAULT false,
  is_public BOOLEAN DEFAULT false,
  template_price DECIMAL(10, 2),
  
  -- Metadata
  tags TEXT[],
  thumbnail_url TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- CONTENT MANAGEMENT
-- ============================================================================

-- Generated content (images and videos)
CREATE TABLE IF NOT EXISTS content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  
  -- Content type and source
  content_type TEXT NOT NULL CHECK (content_type IN ('image', 'video', 'audio')),
  source_type TEXT NOT NULL CHECK (source_type IN ('ai_generated', 'uploaded', 'imported', 'edited')),
  
  -- File information
  file_url TEXT NOT NULL,
  file_size_mb DECIMAL(10, 2),
  thumbnail_url TEXT,
  
  -- Dimensions and metadata
  width INTEGER,
  height INTEGER,
  aspect_ratio TEXT,
  duration_seconds INTEGER,
  format TEXT,
  
  -- Generation details
  prompt TEXT,
  negative_prompt TEXT,
  ai_model TEXT,
  generation_params JSONB DEFAULT '{}'::jsonb,
  
  -- Status and processing
  status TEXT DEFAULT 'completed' CHECK (status IN ('processing', 'completed', 'failed', 'pending')),
  processing_steps JSONB DEFAULT '[]'::jsonb,
  error_message TEXT,
  
  -- Content properties
  title TEXT,
  description TEXT,
  tags TEXT[],
  
  -- Public sharing
  is_public BOOLEAN DEFAULT false,
  view_count INTEGER DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Content versions for edit history
CREATE TABLE IF NOT EXISTS content_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id UUID REFERENCES content(id) ON DELETE CASCADE NOT NULL,
  version_number INTEGER NOT NULL,
  file_url TEXT NOT NULL,
  changes_description TEXT,
  editing_actions JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(content_id, version_number)
);

-- ============================================================================
-- AI SESSIONS & CONVERSATIONS
-- ============================================================================

-- AI conversation sessions
CREATE TABLE IF NOT EXISTS ai_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  
  -- Session context
  session_type TEXT CHECK (session_type IN ('image_generation', 'video_creation', 'content_optimization', 'general_assistant')),
  context JSONB DEFAULT '{}'::jsonb,
  
  -- Session state
  is_active BOOLEAN DEFAULT true,
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- AI conversation messages
CREATE TABLE IF NOT EXISTS ai_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES ai_sessions(id) ON DELETE CASCADE NOT NULL,
  
  -- Message content
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  
  -- Additional context
  metadata JSONB DEFAULT '{}'::jsonb,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- ASSET MANAGEMENT
-- ============================================================================

-- Imported assets from external APIs
CREATE TABLE IF NOT EXISTS assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Asset source
  source_api TEXT CHECK (source_api IN ('unsplash', 'pexels', 'freepik', 'nounproject', 'icons8', 'freesound', 'metmuseum', 'uploaded')),
  source_id TEXT,
  source_url TEXT,
  
  -- Asset type and file
  asset_type TEXT CHECK (asset_type IN ('image', 'video', 'icon', 'audio', 'music', 'art')),
  file_url TEXT NOT NULL,
  thumbnail_url TEXT,
  
  -- Asset metadata
  title TEXT,
  description TEXT,
  author TEXT,
  license TEXT,
  tags TEXT[],
  
  -- File details
  file_size_mb DECIMAL(10, 2),
  width INTEGER,
  height INTEGER,
  duration_seconds INTEGER,
  format TEXT,
  
  -- Usage tracking
  used_in_content UUID[],
  usage_count INTEGER DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- TEMPLATES
-- ============================================================================

-- Content templates (prompts, video scripts, etc.)
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Template details
  name TEXT NOT NULL,
  description TEXT,
  template_type TEXT CHECK (template_type IN ('prompt', 'video_script', 'image_style', 'social_post', 'video_structure')),
  
  -- Template content
  content JSONB NOT NULL,
  preview_url TEXT,
  
  -- Categorization
  category TEXT,
  tags TEXT[],
  
  -- Pricing and sharing
  is_public BOOLEAN DEFAULT false,
  is_premium BOOLEAN DEFAULT false,
  price DECIMAL(10, 2),
  
  -- Usage stats
  usage_count INTEGER DEFAULT 0,
  rating DECIMAL(3, 2),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- SCHEDULING & SOCIAL MEDIA
-- ============================================================================

-- Scheduled posts for social media
CREATE TABLE IF NOT EXISTS scheduled_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  content_id UUID REFERENCES content(id) ON DELETE SET NULL,
  
  -- Post details
  caption TEXT,
  hashtags TEXT[],
  
  -- Target platforms
  platforms TEXT[] NOT NULL,
  platform_specific_settings JSONB DEFAULT '{}'::jsonb,
  
  -- Scheduling
  scheduled_for TIMESTAMP WITH TIME ZONE NOT NULL,
  timezone TEXT DEFAULT 'UTC',
  
  -- Status
  status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'posted', 'failed', 'cancelled')),
  posted_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT,
  
  -- Post URLs per platform
  post_urls JSONB DEFAULT '{}'::jsonb,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- BATCH PROCESSING & EDITING LAB
-- ============================================================================

-- Batch processing jobs
CREATE TABLE IF NOT EXISTS batch_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Job details
  job_type TEXT CHECK (job_type IN ('image_editing', 'video_processing', 'bulk_generation', 'content_optimization')),
  total_items INTEGER NOT NULL,
  processed_items INTEGER DEFAULT 0,
  failed_items INTEGER DEFAULT 0,
  
  -- Processing configuration
  actions JSONB NOT NULL,
  processing_order TEXT[],
  
  -- Status
  status TEXT DEFAULT 'queued' CHECK (status IN ('queued', 'processing', 'completed', 'failed', 'cancelled')),
  progress_percentage INTEGER DEFAULT 0,
  
  -- Results
  results JSONB DEFAULT '[]'::jsonb,
  error_logs JSONB DEFAULT '[]'::jsonb,
  
  -- Timing
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  estimated_completion TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Batch job items
CREATE TABLE IF NOT EXISTS batch_job_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_job_id UUID REFERENCES batch_jobs(id) ON DELETE CASCADE NOT NULL,
  content_id UUID REFERENCES content(id) ON DELETE CASCADE,
  
  -- Item processing
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  result_url TEXT,
  error_message TEXT,
  processing_time_seconds INTEGER,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- STYLE CONSISTENCY & CHARACTER REGISTRY
-- ============================================================================

-- Style registry for brand consistency
CREATE TABLE IF NOT EXISTS style_registry (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  
  -- Style definition
  style_name TEXT NOT NULL,
  style_type TEXT CHECK (style_type IN ('color_palette', 'typography', 'composition', 'filter', 'animation')),
  
  -- Style rules
  rules JSONB NOT NULL,
  examples JSONB DEFAULT '[]'::jsonb,
  
  -- Consistency checking
  similarity_threshold DECIMAL(3, 2) DEFAULT 0.85,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Character registry for consistent video characters
CREATE TABLE IF NOT EXISTS character_registry (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  
  -- Character details
  character_name TEXT NOT NULL,
  description TEXT,
  reference_images TEXT[],
  
  -- Character attributes
  attributes JSONB NOT NULL,
  style_guidelines TEXT,
  
  -- Usage tracking
  used_in_content UUID[],
  usage_count INTEGER DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- ANALYTICS & USAGE TRACKING
-- ============================================================================

-- Usage analytics
CREATE TABLE IF NOT EXISTS usage_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Event details
  event_type TEXT NOT NULL,
  event_data JSONB DEFAULT '{}'::jsonb,
  
  -- Session info
  session_id TEXT,
  device_type TEXT,
  platform TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
;