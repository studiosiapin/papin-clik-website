/*
  # Complete Portfolio CMS Database Schema

  1. New Tables
    - `users` - Custom authentication system
    - `projects` - Portfolio projects with categories and status
    - `content_items` - Music, sports, life content
    - `blog_posts` - Blog system with rich content
    - `gallery_images` - Centralized image management
    - `site_settings` - Site configuration as key-value pairs

  2. Security
    - Enable RLS on all tables
    - Users table: Secure policies for authenticated users only
    - Content tables: Allow anon access for admin operations
    - Public read access for published content

  3. Performance
    - Indexes on frequently queried columns
    - GIN index for array fields (tags)
    - Foreign key constraints for data integrity
*/

-- Users table for custom authentication
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  username text UNIQUE NOT NULL,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  password text NOT NULL, -- In production, store hashed passwords
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  long_description text,
  image_url text,
  tags text[] DEFAULT '{}',
  category text NOT NULL DEFAULT 'web' CHECK (category IN ('web', 'mobile', 'ai')),
  github_url text,
  live_url text,
  featured boolean DEFAULT false,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  views integer DEFAULT 0,
  likes integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  gallery_image_id uuid
);

-- Content items table
CREATE TABLE IF NOT EXISTS content_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('music', 'sports', 'life', 'tech')),
  type text DEFAULT 'article' CHECK (type IN ('article', 'video', 'podcast')),
  image_url text,
  status text DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  views integer DEFAULT 0,
  likes integer DEFAULT 0,
  comments integer DEFAULT 0,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  gallery_image_id uuid
);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  category text DEFAULT 'tech' CHECK (category IN ('music', 'sports', 'life', 'tech')),
  author text DEFAULT 'Your Name',
  image_url text,
  featured boolean DEFAULT false,
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  read_time text DEFAULT '5 min read',
  likes integer DEFAULT 0,
  comments integer DEFAULT 0,
  views integer DEFAULT 0,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  gallery_image_id uuid
);

-- Gallery images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  url text NOT NULL,
  storage_path text,
  file_size integer,
  file_type text NOT NULL,
  width integer,
  height integer,
  alt_text text,
  tags text[] DEFAULT '{}',
  category text DEFAULT 'general' CHECK (category IN ('general', 'blog', 'projects', 'content', 'backgrounds', 'icons')),
  source text DEFAULT 'upload' CHECK (source IN ('upload', 'url')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Site settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);

CREATE INDEX IF NOT EXISTS idx_content_items_category ON content_items(category);
CREATE INDEX IF NOT EXISTS idx_content_items_status ON content_items(status);

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_featured ON blog_posts(featured);

CREATE INDEX IF NOT EXISTS idx_gallery_images_category ON gallery_images(category);
CREATE INDEX IF NOT EXISTS idx_gallery_images_source ON gallery_images(source);
CREATE INDEX IF NOT EXISTS idx_gallery_images_tags ON gallery_images USING gin(tags);

CREATE INDEX IF NOT EXISTS idx_site_settings_key ON site_settings(key);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Drop all existing policies first to avoid conflicts
DROP POLICY IF EXISTS "Users can read own data" ON users;
DROP POLICY IF EXISTS "Users can update own data" ON users;
DROP POLICY IF EXISTS "Public can read published projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can manage projects" ON projects;
DROP POLICY IF EXISTS "Public can read published content" ON content_items;
DROP POLICY IF EXISTS "Authenticated users can manage content" ON content_items;
DROP POLICY IF EXISTS "Public can read published blog posts" ON blog_posts;
DROP POLICY IF EXISTS "Authenticated users can manage blog posts" ON blog_posts;
DROP POLICY IF EXISTS "Public can read gallery images" ON gallery_images;
DROP POLICY IF EXISTS "Authenticated users can manage gallery images" ON gallery_images;
DROP POLICY IF EXISTS "Public can read site settings" ON site_settings;
DROP POLICY IF EXISTS "Authenticated users can manage site settings" ON site_settings;

-- RLS Policies for users table (KEEP SECURE - DO NOT MODIFY)
CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = id::text);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = id::text);

-- RLS Policies for projects (MODIFIED - Allow anon users for admin operations)
CREATE POLICY "Public can read published projects"
  ON projects
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

CREATE POLICY "Authenticated users can manage projects"
  ON projects
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for content_items (MODIFIED - Allow anon users for admin operations)
CREATE POLICY "Public can read published content"
  ON content_items
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

CREATE POLICY "Authenticated users can manage content"
  ON content_items
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for blog_posts (MODIFIED - Allow anon users for admin operations)
CREATE POLICY "Public can read published blog posts"
  ON blog_posts
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

CREATE POLICY "Authenticated users can manage blog posts"
  ON blog_posts
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for gallery_images (MODIFIED - Allow anon users for admin operations)
CREATE POLICY "Public can read gallery images"
  ON gallery_images
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage gallery images"
  ON gallery_images
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for site_settings (MODIFIED - Allow anon users for admin operations)
CREATE POLICY "Public can read site settings"
  ON site_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage site settings"
  ON site_settings
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Add foreign key constraints
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'projects_gallery_image_id_fkey'
  ) THEN
    ALTER TABLE projects 
    ADD CONSTRAINT projects_gallery_image_id_fkey 
    FOREIGN KEY (gallery_image_id) REFERENCES gallery_images(id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'content_items_gallery_image_id_fkey'
  ) THEN
    ALTER TABLE content_items 
    ADD CONSTRAINT content_items_gallery_image_id_fkey 
    FOREIGN KEY (gallery_image_id) REFERENCES gallery_images(id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'blog_posts_gallery_image_id_fkey'
  ) THEN
    ALTER TABLE blog_posts 
    ADD CONSTRAINT blog_posts_gallery_image_id_fkey 
    FOREIGN KEY (gallery_image_id) REFERENCES gallery_images(id);
  END IF;
END $$;