-- AI Content Creation Suite - Comprehensive Database Schema
-- Created: 2025-10-26
-- Description: Production-ready schema for full-featured AI content creation platform

-- ============================================================================
-- CORE USER MANAGEMENT
-- ============================================================================

-- Users table with profile and preferences
CREATE TABLE users (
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
CREATE TABLE user_settings (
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
CREATE TABLE projects (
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
CREATE TABLE content (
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
CREATE TABLE content_versions (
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
CREATE TABLE ai_sessions (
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
CREATE TABLE ai_messages (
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
CREATE TABLE assets (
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
CREATE TABLE templates (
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
CREATE TABLE scheduled_posts (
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
CREATE TABLE batch_jobs (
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
CREATE TABLE batch_job_items (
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
CREATE TABLE style_registry (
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
CREATE TABLE character_registry (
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
CREATE TABLE usage_analytics (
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

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- User indexes
CREATE INDEX idx_users_auth_user_id ON users(auth_user_id);
CREATE INDEX idx_users_email ON users(email);

-- Content indexes
CREATE INDEX idx_content_user_id ON content(user_id);
CREATE INDEX idx_content_project_id ON content(project_id);
CREATE INDEX idx_content_type ON content(content_type);
CREATE INDEX idx_content_status ON content(status);
CREATE INDEX idx_content_created_at ON content(created_at DESC);

-- AI sessions indexes
CREATE INDEX idx_ai_sessions_user_id ON ai_sessions(user_id);
CREATE INDEX idx_ai_sessions_is_active ON ai_sessions(is_active);
CREATE INDEX idx_ai_messages_session_id ON ai_messages(session_id);

-- Assets indexes
CREATE INDEX idx_assets_user_id ON assets(user_id);
CREATE INDEX idx_assets_asset_type ON assets(asset_type);
CREATE INDEX idx_assets_source_api ON assets(source_api);

-- Scheduled posts indexes
CREATE INDEX idx_scheduled_posts_user_id ON scheduled_posts(user_id);
CREATE INDEX idx_scheduled_posts_scheduled_for ON scheduled_posts(scheduled_for);
CREATE INDEX idx_scheduled_posts_status ON scheduled_posts(status);

-- Batch jobs indexes
CREATE INDEX idx_batch_jobs_user_id ON batch_jobs(user_id);
CREATE INDEX idx_batch_jobs_status ON batch_jobs(status);
CREATE INDEX idx_batch_job_items_batch_job_id ON batch_job_items(batch_job_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheduled_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE batch_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE batch_job_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE style_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE character_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_analytics ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth_user_id = auth.uid());
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth_user_id = auth.uid());

-- User settings policies
CREATE POLICY "Users can manage own settings" ON user_settings FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Projects policies
CREATE POLICY "Users can view own projects" ON projects FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()) OR is_public = true);
CREATE POLICY "Users can create projects" ON projects FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can update own projects" ON projects FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can delete own projects" ON projects FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Content policies
CREATE POLICY "Users can view own content" ON content FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()) OR is_public = true);
CREATE POLICY "Users can create content" ON content FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can update own content" ON content FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can delete own content" ON content FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- AI sessions policies
CREATE POLICY "Users can manage own AI sessions" ON ai_sessions FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can manage own AI messages" ON ai_messages FOR ALL USING (session_id IN (SELECT id FROM ai_sessions WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- Assets policies
CREATE POLICY "Users can manage own assets" ON assets FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Templates policies
CREATE POLICY "Users can view public templates" ON templates FOR SELECT USING (is_public = true OR user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can create templates" ON templates FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can update own templates" ON templates FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can delete own templates" ON templates FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Scheduled posts policies
CREATE POLICY "Users can manage own scheduled posts" ON scheduled_posts FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Batch jobs policies
CREATE POLICY "Users can manage own batch jobs" ON batch_jobs FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can view own batch job items" ON batch_job_items FOR SELECT USING (batch_job_id IN (SELECT id FROM batch_jobs WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- Style registry policies
CREATE POLICY "Users can view style registry for their projects" ON style_registry FOR SELECT USING (project_id IN (SELECT id FROM projects WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));
CREATE POLICY "Users can manage style registry for their projects" ON style_registry FOR ALL USING (project_id IN (SELECT id FROM projects WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- Character registry policies
CREATE POLICY "Users can manage own characters" ON character_registry FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Usage analytics policies
CREATE POLICY "Users can view own analytics" ON usage_analytics FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "System can insert analytics" ON usage_analytics FOR INSERT WITH CHECK (true);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to relevant tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON user_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_content_updated_at BEFORE UPDATE ON content FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_ai_sessions_updated_at BEFORE UPDATE ON ai_sessions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_templates_updated_at BEFORE UPDATE ON templates FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_scheduled_posts_updated_at BEFORE UPDATE ON scheduled_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_batch_jobs_updated_at BEFORE UPDATE ON batch_jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_style_registry_updated_at BEFORE UPDATE ON style_registry FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_character_registry_updated_at BEFORE UPDATE ON character_registry FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to reset daily quotas
CREATE OR REPLACE FUNCTION reset_daily_quotas()
RETURNS void AS $$
BEGIN
  UPDATE users SET 
    images_generated_today = 0,
    videos_generated_today = 0;
END;
$$ LANGUAGE plpgsql;

-- Function to create user settings on user creation
CREATE OR REPLACE FUNCTION create_user_settings()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_settings (user_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_user_created
  AFTER INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_settings();
