-- Migration: add_indexes_rls_and_triggers
-- Created at: 1761411419

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- User indexes
CREATE INDEX IF NOT EXISTS idx_users_auth_user_id ON users(auth_user_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Content indexes
CREATE INDEX IF NOT EXISTS idx_content_user_id ON content(user_id);
CREATE INDEX IF NOT EXISTS idx_content_project_id ON content(project_id);
CREATE INDEX IF NOT EXISTS idx_content_type ON content(content_type);
CREATE INDEX IF NOT EXISTS idx_content_status ON content(status);
CREATE INDEX IF NOT EXISTS idx_content_created_at ON content(created_at DESC);

-- AI sessions indexes
CREATE INDEX IF NOT EXISTS idx_ai_sessions_user_id ON ai_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_sessions_is_active ON ai_sessions(is_active);
CREATE INDEX IF NOT EXISTS idx_ai_messages_session_id ON ai_messages(session_id);

-- Assets indexes
CREATE INDEX IF NOT EXISTS idx_assets_user_id ON assets(user_id);
CREATE INDEX IF NOT EXISTS idx_assets_asset_type ON assets(asset_type);
CREATE INDEX IF NOT EXISTS idx_assets_source_api ON assets(source_api);

-- Scheduled posts indexes
CREATE INDEX IF NOT EXISTS idx_scheduled_posts_user_id ON scheduled_posts(user_id);
CREATE INDEX IF NOT EXISTS idx_scheduled_posts_scheduled_for ON scheduled_posts(scheduled_for);
CREATE INDEX IF NOT EXISTS idx_scheduled_posts_status ON scheduled_posts(status);

-- Batch jobs indexes
CREATE INDEX IF NOT EXISTS idx_batch_jobs_user_id ON batch_jobs(user_id);
CREATE INDEX IF NOT EXISTS idx_batch_jobs_status ON batch_jobs(status);
CREATE INDEX IF NOT EXISTS idx_batch_job_items_batch_job_id ON batch_job_items(batch_job_id);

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
CREATE POLICY IF NOT EXISTS "Users can view own profile" ON users FOR SELECT USING (auth_user_id = auth.uid());
CREATE POLICY IF NOT EXISTS "Users can update own profile" ON users FOR UPDATE USING (auth_user_id = auth.uid());

-- User settings policies
CREATE POLICY IF NOT EXISTS "Users can manage own settings" ON user_settings FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Projects policies
CREATE POLICY IF NOT EXISTS "Users can view own or public projects" ON projects FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()) OR is_public = true);
CREATE POLICY IF NOT EXISTS "Users can create projects" ON projects FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can update own projects" ON projects FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can delete own projects" ON projects FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Content policies
CREATE POLICY IF NOT EXISTS "Users can view own or public content" ON content FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()) OR is_public = true);
CREATE POLICY IF NOT EXISTS "Users can create content" ON content FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can update own content" ON content FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can delete own content" ON content FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Content versions policies
CREATE POLICY IF NOT EXISTS "Users can manage own content versions" ON content_versions FOR ALL USING (content_id IN (SELECT id FROM content WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- AI sessions policies
CREATE POLICY IF NOT EXISTS "Users can manage own AI sessions" ON ai_sessions FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can manage own AI messages" ON ai_messages FOR ALL USING (session_id IN (SELECT id FROM ai_sessions WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- Assets policies
CREATE POLICY IF NOT EXISTS "Users can manage own assets" ON assets FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Templates policies
CREATE POLICY IF NOT EXISTS "Users can view public or own templates" ON templates FOR SELECT USING (is_public = true OR user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can create templates" ON templates FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can update own templates" ON templates FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can delete own templates" ON templates FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Scheduled posts policies
CREATE POLICY IF NOT EXISTS "Users can manage own scheduled posts" ON scheduled_posts FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Batch jobs policies
CREATE POLICY IF NOT EXISTS "Users can manage own batch jobs" ON batch_jobs FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "Users can view own batch job items" ON batch_job_items FOR SELECT USING (batch_job_id IN (SELECT id FROM batch_jobs WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- Style registry policies
CREATE POLICY IF NOT EXISTS "Users can view style registry for their projects" ON style_registry FOR SELECT USING (project_id IN (SELECT id FROM projects WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));
CREATE POLICY IF NOT EXISTS "Users can manage style registry for their projects" ON style_registry FOR ALL USING (project_id IN (SELECT id FROM projects WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- Character registry policies
CREATE POLICY IF NOT EXISTS "Users can manage own characters" ON character_registry FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Usage analytics policies
CREATE POLICY IF NOT EXISTS "Users can view own analytics" ON usage_analytics FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY IF NOT EXISTS "System can insert analytics" ON usage_analytics FOR INSERT WITH CHECK (true);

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

-- Apply updated_at trigger to relevant tables (drop if exists first to avoid conflicts)
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_settings_updated_at ON user_settings;
CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON user_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_content_updated_at ON content;
CREATE TRIGGER update_content_updated_at BEFORE UPDATE ON content FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_ai_sessions_updated_at ON ai_sessions;
CREATE TRIGGER update_ai_sessions_updated_at BEFORE UPDATE ON ai_sessions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_templates_updated_at ON templates;
CREATE TRIGGER update_templates_updated_at BEFORE UPDATE ON templates FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_scheduled_posts_updated_at ON scheduled_posts;
CREATE TRIGGER update_scheduled_posts_updated_at BEFORE UPDATE ON scheduled_posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_batch_jobs_updated_at ON batch_jobs;
CREATE TRIGGER update_batch_jobs_updated_at BEFORE UPDATE ON batch_jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_batch_job_items_updated_at ON batch_job_items;
CREATE TRIGGER update_batch_job_items_updated_at BEFORE UPDATE ON batch_job_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_style_registry_updated_at ON style_registry;
CREATE TRIGGER update_style_registry_updated_at BEFORE UPDATE ON style_registry FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_character_registry_updated_at ON character_registry;
CREATE TRIGGER update_character_registry_updated_at BEFORE UPDATE ON character_registry FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create user settings on user creation
CREATE OR REPLACE FUNCTION create_user_settings()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_settings (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_user_created ON users;
CREATE TRIGGER on_user_created
  AFTER INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_settings();

-- Function to reset daily quotas
CREATE OR REPLACE FUNCTION reset_daily_quotas()
RETURNS void AS $$
BEGIN
  UPDATE users SET 
    images_generated_today = 0,
    videos_generated_today = 0;
END;
$$ LANGUAGE plpgsql;
;