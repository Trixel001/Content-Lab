-- Migration: enable_rls_and_create_policies
-- Created at: 1761411461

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

-- Drop existing policies if any
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Users can manage own settings" ON user_settings;
DROP POLICY IF EXISTS "Users can view own or public projects" ON projects;
DROP POLICY IF EXISTS "Users can create projects" ON projects;
DROP POLICY IF EXISTS "Users can update own projects" ON projects;
DROP POLICY IF EXISTS "Users can delete own projects" ON projects;
DROP POLICY IF EXISTS "Users can view own or public content" ON content;
DROP POLICY IF EXISTS "Users can create content" ON content;
DROP POLICY IF EXISTS "Users can update own content" ON content;
DROP POLICY IF EXISTS "Users can delete own content" ON content;
DROP POLICY IF EXISTS "Users can manage own content versions" ON content_versions;
DROP POLICY IF EXISTS "Users can manage own AI sessions" ON ai_sessions;
DROP POLICY IF EXISTS "Users can manage own AI messages" ON ai_messages;
DROP POLICY IF EXISTS "Users can manage own assets" ON assets;
DROP POLICY IF EXISTS "Users can view public or own templates" ON templates;
DROP POLICY IF EXISTS "Users can create templates" ON templates;
DROP POLICY IF EXISTS "Users can update own templates" ON templates;
DROP POLICY IF EXISTS "Users can delete own templates" ON templates;
DROP POLICY IF EXISTS "Users can manage own scheduled posts" ON scheduled_posts;
DROP POLICY IF EXISTS "Users can manage own batch jobs" ON batch_jobs;
DROP POLICY IF EXISTS "Users can view own batch job items" ON batch_job_items;
DROP POLICY IF EXISTS "Users can view style registry for their projects" ON style_registry;
DROP POLICY IF EXISTS "Users can manage style registry for their projects" ON style_registry;
DROP POLICY IF EXISTS "Users can manage own characters" ON character_registry;
DROP POLICY IF EXISTS "Users can view own analytics" ON usage_analytics;
DROP POLICY IF EXISTS "System can insert analytics" ON usage_analytics;

-- Users policies
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth_user_id = auth.uid());
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth_user_id = auth.uid());

-- User settings policies
CREATE POLICY "Users can manage own settings" ON user_settings FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Projects policies
CREATE POLICY "Users can view own or public projects" ON projects FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()) OR is_public = true);
CREATE POLICY "Users can create projects" ON projects FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can update own projects" ON projects FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can delete own projects" ON projects FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Content policies
CREATE POLICY "Users can view own or public content" ON content FOR SELECT USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()) OR is_public = true);
CREATE POLICY "Users can create content" ON content FOR INSERT WITH CHECK (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can update own content" ON content FOR UPDATE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can delete own content" ON content FOR DELETE USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Content versions policies
CREATE POLICY "Users can manage own content versions" ON content_versions FOR ALL USING (content_id IN (SELECT id FROM content WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- AI sessions policies
CREATE POLICY "Users can manage own AI sessions" ON ai_sessions FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
CREATE POLICY "Users can manage own AI messages" ON ai_messages FOR ALL USING (session_id IN (SELECT id FROM ai_sessions WHERE user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid())));

-- Assets policies
CREATE POLICY "Users can manage own assets" ON assets FOR ALL USING (user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));

-- Templates policies
CREATE POLICY "Users can view public or own templates" ON templates FOR SELECT USING (is_public = true OR user_id IN (SELECT id FROM users WHERE auth_user_id = auth.uid()));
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
;