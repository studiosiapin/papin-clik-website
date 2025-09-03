import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types for better TypeScript support
export interface User {
  id: string;
  email: string;
  username: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  long_description?: string;
  image_url?: string;
  tags: string[];
  category: 'web' | 'mobile' | 'ai';
  github_url?: string;
  live_url?: string;
  featured: boolean;
  status: 'draft' | 'published';
  views: number;
  likes: number;
  created_at: string;
  updated_at: string;
  gallery_image_id?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  category: 'music' | 'sports' | 'life' | 'tech';
  type: 'article' | 'video' | 'podcast';
  image_url?: string;
  status: 'draft' | 'published';
  views: number;
  likes: number;
  comments: number;
  published_at?: string;
  created_at: string;
  updated_at: string;
  gallery_image_id?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: 'music' | 'sports' | 'life' | 'tech';
  author: string;
  image_url?: string;
  featured: boolean;
  status: 'draft' | 'published';
  read_time: string;
  likes: number;
  comments: number;
  views: number;
  published_at?: string;
  created_at: string;
  updated_at: string;
  gallery_image_id?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  description?: string;
  url: string;
  storage_path?: string;
  file_size?: number;
  file_type: string;
  width?: number;
  height?: number;
  alt_text?: string;
  tags: string[];
  category: 'general' | 'blog' | 'projects' | 'content' | 'backgrounds' | 'icons';
  source: 'upload' | 'url';
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: string;
  key: string;
  value: any;
  updated_at: string;
}