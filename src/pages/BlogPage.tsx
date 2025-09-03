import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, Clock, Heart, MessageCircle, Filter, Sparkles, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';

export const BlogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 0,
    hasMore: false
  });
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const categories = [
    { id: 'all', name: 'All Posts', count: 0 },
    { id: 'music', name: 'Music', count: 0 },
    { id: 'sports', name: 'Sports & Fitness', count: 0 },
    { id: 'life', name: 'Life & Experiences', count: 0 },
    { id: 'tech', name: 'Technology', count: 0 }
  ];

  // Load blog posts from CF API
  const fetchBlogPosts = async (page = 1, category = 'all', featured?: boolean) => {
    try {
      setLoading(true);
      setError(null);
      
      const params: any = {
        page,
        limit: pagination.limit,
        sort: 'date' // Sort by date for blog
      };
      
      if (category !== 'all') {
        params.category = category;
      }
      
      if (featured !== undefined) {
        params.featured = featured;
      }

      console.log('🔄 Fetching blog posts from CF API:', params);
      const response = await api.cfGetBlogPosts(params);
      
      setBlogPosts(response.blogPosts || []);
      setPagination(response.pagination || {
        page: 1,
        limit: 6,
        total: 0,
        totalPages: 0,
        hasMore: false
      });
      
      console.log('✅ Loaded blog posts:', response.blogPosts?.length || 0);
    } catch (err) {
      console.error('❌ Failed to fetch blog posts:', err);
      setError(err instanceof Error ? err.message : 'Failed to load blog posts');
      
      // Fallback to mock data if API fails
      setBlogPosts([
        {
          id: 1,
          title: 'The Evolution of Music Streaming: What\'s Next?',
          slug: 'evolution-music-streaming-whats-next',
          excerpt: 'Exploring how music streaming has transformed the industry and what innovations we might see in the coming years.',
          category: 'music',
          author: 'Your Name',
          publishedAt: '2024-01-20',
          readTime: '8 min read',
          image_url: 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=800',
          likes: 142,
          comments: 23,
          views: 1250,
          featured: true
        },
        {
          id: 2,
          title: 'Training Smart: The Science Behind Effective Workouts',
          slug: 'training-smart-science-effective-workouts',
          excerpt: 'Understanding the principles of effective training and how to optimize your workouts for better results.',
          category: 'sports',
          author: 'Your Name',
          publishedAt: '2024-01-18',
          readTime: '12 min read',
          image_url: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
          likes: 89,
          comments: 15,
          views: 890,
          featured: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle category change
  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
    fetchBlogPosts(1, categoryId);
  };

  // Handle pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchBlogPosts(page, selectedCategory);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle like/unlike
  const handleLikeBlogPost = async (postId: string) => {
    try {
      await api.cfLikeBlogPost(postId);
      
      // Update local state
      const newLikedPosts = new Set(likedPosts);
      if (likedPosts.has(postId)) {
        newLikedPosts.delete(postId);
      } else {
        newLikedPosts.add(postId);
      }
      setLikedPosts(newLikedPosts);
      
      // Update post likes count in local state
      setBlogPosts(prev => prev.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              likes: likedPosts.has(postId) 
                ? (post.likes || 0) - 1 
                : (post.likes || 0) + 1 
            }
          : post
      ));
      
      console.log('👍 Blog post like toggled:', postId);
    } catch (err) {
      console.error('❌ Failed to like blog post:', err);
    }
  };

  // Track blog post view
  const trackBlogPostView = async (postId: string) => {
    try {
      await api.trackView('blog-post', postId);
      console.log('👁️ Blog post view tracked:', postId);
    } catch (err) {
      console.error('❌ Failed to track view:', err);
    }
  };

  // Load blog posts on component mount
  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (pagination.totalPages <= maxVisiblePages) {
      for (let i = 1; i <= pagination.totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(pagination.totalPages);
      } else if (currentPage >= pagination.totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = pagination.totalPages - 3; i <= pagination.totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(pagination.totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-2 mb-6 border border-white/20"
            >
              <Sparkles className="text-yellow-400" size={16} />
              <span className="text-white/90 font-medium">Stories & Insights</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Blog
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Thoughts on music, sports, life, and the intersection of technology with creativity. 
              Join me on this journey of discovery and growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white/5 backdrop-blur-md border-y border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-80"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="text-white/60" size={20} />
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id} className="bg-gray-900 text-white">
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-20 relative z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
          <span className="ml-4 text-white/70">Loading blog posts...</span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-8"
        >
          <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-6 text-center">
            <p className="text-red-200 mb-4">Failed to load blog posts: {error}</p>
            <button
              onClick={() => fetchBlogPosts(currentPage, selectedCategory)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </motion.div>
      )}

      {/* Content */}
      {!loading && !error && (
        <>
          {/* Featured Posts */}
          {featuredPosts.length > 0 && (
            <section className="py-16 relative z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-white mb-8">Featured Posts</h2>
                <div className="grid lg:grid-cols-3 gap-8">
                  {featuredPosts.map((post, index) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      onHoverStart={() => trackBlogPostView(post.id)}
                      className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:bg-white/20 transition-all duration-300 group"
                    >
                      <Link to={`/blog/${post.slug}`}>
                        <div className="relative">
                          <img
                            src={post.image_url || post.image || 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800'}
                            alt={post.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-xs font-medium capitalize">
                              {post.category}
                            </span>
                          </div>
                          <div className="absolute top-4 right-4">
                            <span className="px-2 py-1 bg-yellow-500 text-black rounded-full text-xs font-bold">
                              Featured
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-white/70 mb-4 line-clamp-3">{post.excerpt}</p>
                          
                          <div className="flex items-center justify-between text-sm text-white/60 mb-4">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Calendar size={14} />
                                <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock size={14} />
                                <span>{post.readTime}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-sm text-white/60">
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center space-x-1">
                                <Eye size={14} />
                                <span>{post.views || 0}</span>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  handleLikeBlogPost(post.id);
                                }}
                                className={`flex items-center space-x-1 transition-colors ${
                                  likedPosts.has(post.id)
                                    ? 'text-red-400 hover:text-red-300'
                                    : 'text-white/60 hover:text-red-400'
                                }`}
                              >
                                <Heart 
                                  size={14} 
                                  fill={likedPosts.has(post.id) ? 'currentColor' : 'none'}
                                />
                                <span>{post.likes}</span>
                              </button>
                              <div className="flex items-center space-x-1">
                                <MessageCircle size={14} />
                                <span>{post.comments}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* All Posts */}
          <section className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-white">
                  {featuredPosts.length > 0 ? 'More Posts' : 'All Posts'}
                </h2>
                <div className="text-white/60 text-sm">
                  {blogPosts.length} posts total
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {regularPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    onHoverStart={() => trackBlogPostView(post.id)}
                    className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:bg-white/20 transition-all duration-300 group"
                  >
                    <Link to={`/blog/${post.slug}`}>
                      <div className="relative">
                        <img
                          src={post.image_url || post.image || 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800'}
                          alt={post.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-xs font-medium capitalize">
                            {post.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-white/70 mb-4 text-sm line-clamp-2">{post.excerpt}</p>
                        
                        <div className="flex items-center justify-between text-xs text-white/60 mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                              <Calendar size={12} />
                              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock size={12} />
                              <span>{post.readTime}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-white/60">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                              <Eye size={12} />
                              <span>{post.views || 0}</span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleLikeBlogPost(post.id);
                              }}
                              className={`flex items-center space-x-1 transition-colors ${
                                likedPosts.has(post.id)
                                  ? 'text-red-400 hover:text-red-300'
                                  : 'text-white/60 hover:text-red-400'
                              }`}
                            >
                              <Heart 
                                size={12} 
                                fill={likedPosts.has(post.id) ? 'currentColor' : 'none'}
                              />
                              <span>{post.likes}</span>
                            </button>
                            <div className="flex items-center space-x-1">
                              <MessageCircle size={12} />
                              <span>{post.comments}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center justify-center space-x-2"
                >
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                      currentPage === 1
                        ? 'bg-white/5 text-white/40 cursor-not-allowed'
                        : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                    }`}
                  >
                    <ChevronLeft size={16} />
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center space-x-1">
                    {generatePageNumbers().map((page, index) => (
                      <React.Fragment key={index}>
                        {page === '...' ? (
                          <span className="px-3 py-2 text-white/60">...</span>
                        ) : (
                          <button
                            onClick={() => handlePageChange(page as number)}
                            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                              currentPage === page
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                                : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                            }`}
                          >
                            {page}
                          </button>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === pagination.totalPages}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                      currentPage === pagination.totalPages
                        ? 'bg-white/5 text-white/40 cursor-not-allowed'
                        : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                    }`}
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight size={16} />
                  </button>
                </motion.div>
              )}

              {/* No Posts Message */}
              {blogPosts.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center py-20"
                >
                  <div className="text-white/40 mb-4">
                    <Sparkles size={48} className="mx-auto mb-4" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">No Posts Found</h3>
                  <p className="text-white/70 mb-6">
                    {selectedCategory !== 'all' 
                      ? `No posts found in the "${categories.find(c => c.id === selectedCategory)?.name}" category.`
                      : 'No blog posts available at the moment.'}
                  </p>
                  {selectedCategory !== 'all' && (
                    <button
                      onClick={() => handleCategoryChange('all')}
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                    >
                      View All Posts
                    </button>
                  )}
                </motion.div>
              )}
            </div>
          </section>
        </>
      )}

    </div>
  );
};