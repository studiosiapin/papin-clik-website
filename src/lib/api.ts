// API client for making requests to our backend
import { auth } from './auth';
import { supabase } from './supabaseClient';

const API_BASE_URL = '/api'; // Same origin, no port needed!
const CF_BASE_URL = '/cf'; // Customer-facing API

class ApiClient {
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {},
    useAuth = true
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: useAuth ? auth.getAuthHeaders() : {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        if (response.status === 401) {
          // Unauthorized - redirect to login
          auth.logout();
          window.location.href = '/login';
          throw new Error('Authentication required');
        }
        
        const error = await response.text();
        throw new Error(`API Error: ${response.status} - ${error}`);
      }
      
      // Handle 204 No Content responses
      if (response.status === 204) {
        return {} as T;
      }
      
      return response.json();
    } catch (error) {
      console.error(`API request failed: ${url}`, error);
      throw error;
    }
  }

  private async cfRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${CF_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.text();
        throw new Error(`CF API Error: ${response.status} - ${error}`);
      }
      
      return response.json();
    } catch (error) {
      console.error(`CF API request failed: ${url}`, error);
      throw error;
    }
  }

  // Authentication API - Now uses Supabase
  async login(email: string, password: string) {
    return auth.login(email, password);
  }

  async logout() {
    try {
      await this.request('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout API call failed:', error);
    } finally {
      auth.logout();
    }
  }

  async getCurrentUser() {
    return auth.getCurrentUser();
  }

  // Health check
  async healthCheck() {
    return this.request('/health', {}, false);
  }

  async cfHealthCheck() {
    return this.cfRequest('/health');
  }

  // Gallery API - Now uses Supabase
  async getGalleryImages(category?: string) {
    try {
      let query = supabase.from('gallery_images').select('*');
      
      if (category && category !== 'all') {
        query = query.eq('category', category);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to fetch gallery images:', error);
      throw error;
    }
  }

  async createGalleryImage(image: any) {
    try {
      const { data, error } = await supabase
        .from('gallery_images')
        .insert([image])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to create gallery image:', error);
      throw error;
    }
  }

  async updateGalleryImage(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('gallery_images')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to update gallery image:', error);
      throw error;
    }
  }

  async deleteGalleryImage(id: string) {
    try {
      const { error } = await supabase
        .from('gallery_images')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    } catch (error) {
      console.error('Failed to delete gallery image:', error);
      throw error;
    }
  }

  // Projects API (Admin) - Now uses Supabase
  async getProjects(includeUnpublished = false) {
    try {
      let query = supabase.from('projects').select('*');
      
      if (!includeUnpublished) {
        query = query.eq('status', 'published');
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to fetch projects:', error);
      throw error;
    }
  }

  async createProject(project: any) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert([project])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to create project:', error);
      throw error;
    }
  }

  async updateProject(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to update project:', error);
      throw error;
    }
  }

  async deleteProject(id: string) {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    } catch (error) {
      console.error('Failed to delete project:', error);
      throw error;
    }
  }

  // Projects API (Customer-Facing) - Now uses Supabase
  async cfGetProjects(params: {
    page?: number;
    limit?: number;
    category?: string;
    featured?: boolean;
    sort?: 'likes' | 'date';
  } = {}) {
    try {
      const { page = 1, limit = 6, category, featured, sort = 'date' } = params;
      
      let query = supabase
        .from('projects')
        .select('*')
        .eq('status', 'published');
      
      if (category && category !== 'all') {
        query = query.eq('category', category);
      }
      
      if (featured !== undefined) {
        query = query.eq('featured', featured);
      }
      
      // Apply sorting
      if (sort === 'likes') {
        query = query.order('likes', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: false });
      }
      
      // Get total count for pagination
      const { count } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published');
      
      // Apply pagination
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      const total = count || 0;
      const totalPages = Math.ceil(total / limit);
      
      return {
        projects: data || [],
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasMore: page < totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      console.error('Failed to fetch CF projects:', error);
      throw error;
    }
  }

  async cfLikeProject(id: string) {
    try {
      // Increment likes count
      const { data, error } = await supabase.rpc('increment_project_likes', {
        project_id: id
      });
      
      if (error) {
        // Fallback: manual increment
        const { data: project } = await supabase
          .from('projects')
          .select('likes')
          .eq('id', id)
          .single();
        
        if (project) {
          await supabase
            .from('projects')
            .update({ likes: (project.likes || 0) + 1 })
            .eq('id', id);
        }
      }
      
      return { success: true };
    } catch (error) {
      console.error('Failed to like project:', error);
      throw error;
    }
  }

  // Content API (Admin) - Now uses Supabase
  async getContent(includeUnpublished = false) {
    try {
      let query = supabase.from('content_items').select('*');
      
      if (!includeUnpublished) {
        query = query.eq('status', 'published');
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to fetch content:', error);
      throw error;
    }
  }

  async createContent(content: any) {
    try {
      const { data, error } = await supabase
        .from('content_items')
        .insert([content])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to create content:', error);
      throw error;
    }
  }

  async updateContent(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('content_items')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to update content:', error);
      throw error;
    }
  }

  async deleteContent(id: string) {
    try {
      const { error } = await supabase
        .from('content_items')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    } catch (error) {
      console.error('Failed to delete content:', error);
      throw error;
    }
  }

  // Content API (Customer-Facing) - Now uses Supabase
  async cfGetContent(params: {
    page?: number;
    limit?: number;
    category?: string;
    type?: string;
    sort?: 'likes' | 'date';
  } = {}) {
    try {
      const { page = 1, limit = 6, category, type, sort = 'date' } = params;
      
      let query = supabase
        .from('content_items')
        .select('*')
        .eq('status', 'published');
      
      if (category && category !== 'all') {
        query = query.eq('category', category);
      }
      
      if (type && type !== 'all') {
        query = query.eq('type', type);
      }
      
      // Apply sorting
      if (sort === 'likes') {
        query = query.order('likes', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: false });
      }
      
      // Get total count for pagination
      const { count } = await supabase
        .from('content_items')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published');
      
      // Apply pagination
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      const total = count || 0;
      const totalPages = Math.ceil(total / limit);
      
      return {
        content: data || [],
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasMore: page < totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      console.error('Failed to fetch CF content:', error);
      throw error;
    }
  }

  async cfLikeContent(id: string) {
    try {
      // Increment likes count
      const { data: content } = await supabase
        .from('content_items')
        .select('likes')
        .eq('id', id)
        .single();
      
      if (content) {
        await supabase
          .from('content_items')
          .update({ likes: (content.likes || 0) + 1 })
          .eq('id', id);
      }
      
      return { success: true };
    } catch (error) {
      console.error('Failed to like content:', error);
      throw error;
    }
  }

  // Site Settings API - Now uses Supabase
  async getSiteSettings() {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*');
      
      if (error) throw error;
      
      // Transform the key-value pairs into a single object
      const settings: any = {};
      data?.forEach(setting => {
        if (setting.key === 'general') {
          Object.assign(settings, setting.value);
        } else if (setting.key === 'social_links') {
          settings.socialLinks = setting.value;
        } else if (setting.key === 'contact_info') {
          settings.contactInfo = setting.value;
        } else if (setting.key === 'about_data') {
          // Don't include about data in site settings
        } else {
          settings[setting.key] = setting.value;
        }
      });
      
      return settings;
    } catch (error) {
      console.error('Failed to fetch site settings:', error);
      throw error;
    }
  }

  async updateSiteSettings(settings: any) {
    try {
      // Split settings into different categories
      const { socialLinks, contactInfo, profileImage, profileImageGalleryId, ...general } = settings;
      
      // Include profile image in general settings
      const generalWithProfile = {
        ...general,
        profileImage,
        profileImageGalleryId
      };
      
      const updates = [
        { key: 'general', value: generalWithProfile },
        { key: 'social_links', value: socialLinks },
        { key: 'contact_info', value: contactInfo }
      ];
      
      for (const update of updates) {
        await supabase
          .from('site_settings')
          .upsert(
            { ...update, updated_at: new Date().toISOString() },
            { onConflict: 'key' }
          );
      }
      
      return settings;
    } catch (error) {
      console.error('Failed to update site settings:', error);
      throw error;
    }
  }

  // Site Settings API (Customer-Facing) - Now uses Supabase
  async cfGetSiteSettings() {
    try {
      const settings = await this.getSiteSettings();
      
      // Filter out sensitive information for public consumption
      const publicSettings = {
        siteName: settings.siteName,
        tagline: settings.tagline,
        slogan: settings.slogan,
        logoUrl: settings.logoUrl,
        profileImage: settings.profileImage, // Include profile image for public use
        socialLinks: settings.socialLinks,
        contactInfo: {
          email: settings.contactInfo?.email,
          location: settings.contactInfo?.location
          // Note: Phone number excluded for privacy
        }
      };
      
      return publicSettings;
    } catch (error) {
      console.error('Failed to fetch CF site settings:', error);
      throw error;
    }
  }

  // About API - Now uses Supabase
  async getAboutData() {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'about_data')
        .single();
      
      if (error) throw error;
      return data?.value || {};
    } catch (error) {
      console.error('Failed to fetch about data:', error);
      throw error;
    }
  }

  async updateAboutData(aboutData: any) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .upsert(
          { 
            key: 'about_data', 
            value: aboutData, 
            updated_at: new Date().toISOString() 
          },
          { onConflict: 'key' }
        )
        .select()
        .single();
      
      if (error) throw error;
      return data?.value || aboutData;
    } catch (error) {
      console.error('Failed to update about data:', error);
      throw error;
    }
  }

  // About API (Customer-Facing) - Now uses Supabase
  async cfGetAboutData() {
    return this.getAboutData(); // Same as admin for now
  }

  // Dashboard API - Now uses Supabase
  async getDashboardStats() {
    try {
      // Get counts from different tables
      const [
        { count: projectsCount },
        { count: contentCount },
        { count: blogPostsCount },
        { count: galleryCount }
      ] = await Promise.all([
        supabase.from('projects').select('*', { count: 'exact', head: true }),
        supabase.from('content_items').select('*', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
        supabase.from('gallery_images').select('*', { count: 'exact', head: true })
      ]);
      
      // Get total views and likes
      const { data: projectStats } = await supabase
        .from('projects')
        .select('views, likes');
      
      const { data: contentStats } = await supabase
        .from('content_items')
        .select('views, likes');
      
      const totalViews = [
        ...(projectStats || []),
        ...(contentStats || [])
      ].reduce((sum, item) => sum + (item.views || 0), 0);
      
      const totalLikes = [
        ...(projectStats || []),
        ...(contentStats || [])
      ].reduce((sum, item) => sum + (item.likes || 0), 0);
      
      return {
        totalViews: totalViews > 1000 ? `${(totalViews / 1000).toFixed(1)}K` : totalViews.toString(),
        blogPosts: blogPostsCount || 0,
        projects: projectsCount || 0,
        engagement: totalLikes > 1000 ? `${(totalLikes / 1000).toFixed(1)}K` : totalLikes.toString(),
        projectsCount: projectsCount || 0,
        contentCount: contentCount || 0,
        blogPostsCount: blogPostsCount || 0,
        galleryCount: galleryCount || 0,
        lastUpdated: new Date().toISOString()
      };
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
      throw error;
    }
  }

  // Blog Posts API - Now uses Supabase
  async getBlogPosts(includeUnpublished = false) {
    try {
      let query = supabase.from('blog_posts').select('*');
      
      if (!includeUnpublished) {
        query = query.eq('status', 'published');
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to fetch blog posts:', error);
      throw error;
    }
  }

  async getBlogPost(slug: string) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to fetch blog post:', error);
      throw error;
    }
  }

  async createBlogPost(post: any) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .insert([{
          ...post,
          published_at: post.status === 'published' ? new Date().toISOString() : null
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to create blog post:', error);
      throw error;
    }
  }

  async updateBlogPost(id: string, updates: any) {
    try {
      const updateData = {
        ...updates,
        updated_at: new Date().toISOString()
      };
      
      // Set published_at if status changed to published
      if (updates.status === 'published' && !updates.published_at) {
        updateData.published_at = new Date().toISOString();
      }
      
      const { data, error } = await supabase
        .from('blog_posts')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to update blog post:', error);
      throw error;
    }
  }

  async deleteBlogPost(id: string) {
    try {
      const { error } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    } catch (error) {
      console.error('Failed to delete blog post:', error);
      throw error;
    }
  }

  // Blog Posts API (Customer-Facing) - Now uses Supabase
  async cfGetBlogPosts(params: {
    page?: number;
    limit?: number;
    category?: string;
    featured?: boolean;
    sort?: 'likes' | 'date';
  } = {}) {
    try {
      const { page = 1, limit = 6, category, featured, sort = 'date' } = params;
      
      let query = supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published');
      
      if (category && category !== 'all') {
        query = query.eq('category', category);
      }
      
      if (featured !== undefined) {
        query = query.eq('featured', featured);
      }
      
      // Apply sorting
      if (sort === 'likes') {
        query = query.order('likes', { ascending: false });
      } else {
        query = query.order('published_at', { ascending: false });
      }
      
      // Get total count for pagination
      const { count } = await supabase
        .from('blog_posts')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published');
      
      // Apply pagination
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      const total = count || 0;
      const totalPages = Math.ceil(total / limit);
      
      return {
        blogPosts: data || [],
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasMore: page < totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      console.error('Failed to fetch CF blog posts:', error);
      throw error;
    }
  }

  async cfGetBlogPost(slug: string) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single();
      
      if (error) throw error;
      
      // Increment view count
      if (data) {
        await supabase
          .from('blog_posts')
          .update({ views: (data.views || 0) + 1 })
          .eq('id', data.id);
      }
      
      return data;
    } catch (error) {
      console.error('Failed to fetch CF blog post:', error);
      throw error;
    }
  }

  async cfLikeBlogPost(id: string) {
    try {
      // Increment likes count
      const { data: post } = await supabase
        .from('blog_posts')
        .select('likes')
        .eq('id', id)
        .single();
      
      if (post) {
        await supabase
          .from('blog_posts')
          .update({ likes: (post.likes || 0) + 1 })
          .eq('id', id);
      }
      
      return { success: true };
    } catch (error) {
      console.error('Failed to like blog post:', error);
      throw error;
    }
  }

  // Comments API
  async getComments(contentType: 'project' | 'content' | 'blog-post', contentId: string) {
    return this.request(`/comments?contentType=${contentType}&contentId=${contentId}`);
  }

  async createComment(comment: any) {
    return this.request('/comments', {
      method: 'POST',
      body: JSON.stringify(comment),
    });
  }

  async updateComment(id: string, updates: any) {
    return this.request(`/comments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteComment(id: string) {
    return this.request(`/comments/${id}`, {
      method: 'DELETE',
    });
  }

  // Comments API (Customer-Facing)
  async cfGetComments(contentType: 'project' | 'content' | 'blog-post', contentId: string) {
    return this.cfRequest(`/comments?contentType=${contentType}&contentId=${contentId}`);
  }

  async cfCreateComment(comment: any) {
    return this.cfRequest('/comments', {
      method: 'POST',
      body: JSON.stringify(comment),
    });
  }

  // Tags API
  async getTags() {
    return this.request('/tags');
  }

  async createTag(tag: any) {
    return this.request('/tags', {
      method: 'POST',
      body: JSON.stringify(tag),
    });
  }

  async updateTag(id: string, updates: any) {
    return this.request(`/tags/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteTag(id: string) {
    return this.request(`/tags/${id}`, {
      method: 'DELETE',
    });
  }

  // Categories API
  async getCategories() {
    return this.request('/categories');
  }

  async createCategory(category: any) {
    return this.request('/categories', {
      method: 'POST',
      body: JSON.stringify(category),
    });
  }

  async updateCategory(id: string, updates: any) {
    return this.request(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteCategory(id: string) {
    return this.request(`/categories/${id}`, {
      method: 'DELETE',
    });
  }

  // Analytics API
  async getAnalytics(params: {
    startDate?: string;
    endDate?: string;
    contentType?: string;
  } = {}) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, value);
      }
    });
    
    const query = searchParams.toString();
    return this.request(`/analytics${query ? `?${query}` : ''}`);
  }

  async trackView(contentType: 'project' | 'content' | 'blog-post', contentId: string) {
    return this.cfRequest('/analytics/view', {
      method: 'POST',
      body: JSON.stringify({ contentType, contentId }),
    });
  }

  // Contact Form API
  async submitContactForm(formData: any) {
    return this.cfRequest('/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  }

  async getContactSubmissions() {
    return this.request('/contact');
  }

  async updateContactSubmission(id: string, updates: any) {
    return this.request(`/contact/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteContactSubmission(id: string) {
    return this.request(`/contact/${id}`, {
      method: 'DELETE',
    });
  }

  // Newsletter API
  async subscribeNewsletter(email: string) {
    return this.cfRequest('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async getNewsletterSubscribers() {
    return this.request('/newsletter/subscribers');
  }

  async updateSubscriber(id: string, updates: any) {
    return this.request(`/newsletter/subscribers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteSubscriber(id: string) {
    return this.request(`/newsletter/subscribers/${id}`, {
      method: 'DELETE',
    });
  }

  // File Upload API - Now uses Supabase Storage with folder organization
  async uploadFile(file: File, folder = 'general') {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;

      const { data, error } = await supabase.storage
        .from('portfolio-images')
        .upload(filePath, file);

      if (error) throw error;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('portfolio-images')
        .getPublicUrl(filePath);

      return {
        url: publicUrl,
        filename: fileName,
        size: file.size,
        type: file.type,
        path: filePath
      };
    } catch (error) {
      console.error('Failed to upload file:', error);
      throw error;
    }
  }
}

export const api = new ApiClient();
export default api;