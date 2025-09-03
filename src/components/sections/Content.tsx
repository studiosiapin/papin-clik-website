import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Camera, Dumbbell, Play, Heart, MessageCircle, TrendingUp, Calendar, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../../lib/api';

export const Content: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [contentItems, setContentItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 0,
    hasMore: false
  });
  const [likedContent, setLikedContent] = useState<Set<string>>(new Set());

  const contentCategories = [
    {
      id: 'all',
      icon: TrendingUp,
      title: 'All Content',
      description: 'Everything I create and share',
      color: 'from-gray-400 to-gray-600',
      bgColor: 'bg-gray-50',
      iconColor: 'text-gray-400'
    },
    {
      id: 'music',
      icon: Music,
      title: 'Music',
      description: 'Reviews, playlists, and insights into the music industry',
      color: 'from-purple-500 to-blue-500',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-500'
    },
    {
      id: 'sports',
      icon: Dumbbell,
      title: 'Sports & Fitness',
      description: 'Training tips, workout routines, and sports analysis',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-500'
    },
    {
      id: 'life',
      icon: Camera,
      title: 'Life & Experiences',
      description: 'Personal stories, travel, and life lessons learned',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-500'
    }
  ];

  // Load content from CF API
  const fetchContent = async (page = 1, category = 'all', type?: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const params: any = {
        page,
        limit: pagination.limit,
        sort: 'likes' // Sort by popularity
      };
      
      if (category !== 'all') {
        params.category = category;
      }
      
      if (type) {
        params.type = type;
      }

      console.log('🔄 Fetching content from CF API:', params);
      const response = await api.cfGetContent(params);
      
      setContentItems(response.content || []);
      setPagination(response.pagination || {
        page: 1,
        limit: 6,
        total: 0,
        totalPages: 0,
        hasMore: false
      });
      
      console.log('✅ Loaded content:', response.content?.length || 0);
    } catch (err) {
      console.error('❌ Failed to fetch content:', err);
      setError(err instanceof Error ? err.message : 'Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  // Handle category change
  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    fetchContent(1, categoryId); // Reset to page 1 when filtering
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchContent(newPage, activeCategory);
      // Smooth scroll to content section
      document.getElementById('content')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle like/unlike
  const handleLikeContent = async (contentId: string) => {
    try {
      await api.cfLikeContent(contentId);
      
      // Update local state
      const newLikedContent = new Set(likedContent);
      if (likedContent.has(contentId)) {
        newLikedContent.delete(contentId);
      } else {
        newLikedContent.add(contentId);
      }
      setLikedContent(newLikedContent);
      
      // Update content likes count in local state
      setContentItems(prev => prev.map(content => 
        content.id === contentId 
          ? { 
              ...content, 
              likes: likedContent.has(contentId) 
                ? (content.likes || 0) - 1 
                : (content.likes || 0) + 1 
            }
          : content
      ));
      
      console.log('👍 Content like toggled:', contentId);
    } catch (err) {
      console.error('❌ Failed to like content:', err);
    }
  };

  // Track content view
  const trackContentView = async (contentId: string) => {
    try {
      await api.trackView('content', contentId);
      console.log('👁️ Content view tracked:', contentId);
    } catch (err) {
      console.error('❌ Failed to track view:', err);
    }
  };

  // Load content on component mount
  useEffect(() => {
    fetchContent();
  }, []);

  const getCategoryData = (categoryId: string) => {
    return contentCategories.find(cat => cat.id === categoryId);
  };

  const featuredContent = contentItems.filter(content => content.featured);
  const regularContent = contentItems.filter(content => !content.featured);

  return (
    <section id="content" className="py-32 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-2 mb-6 border border-white/20"
          >
            <Camera className="text-blue-400" size={16} />
            <span className="text-white/90 font-medium">Content & Stories</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="text-white">Beyond</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
              Code
            </span>
          </h2>
          
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Beyond code, I create content about the things I'm passionate about. 
            From music insights to fitness journeys and life reflections.
          </p>
        </motion.div>

        {/* Category Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
            {contentCategories.map((category, index) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  disabled={loading}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`group relative p-6 rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/10 backdrop-blur-md shadow-xl border-2 border-blue-400/50' 
                      : 'bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:shadow-lg border border-white/10'
                  } disabled:opacity-50`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                  
                  <div className="relative z-10 text-center">
                    <div className={`inline-flex p-3 rounded-xl mb-3 transition-all duration-300 ${
                      isActive 
                        ? `bg-gradient-to-r ${category.color}` 
                        : 'bg-white/10 group-hover:bg-gradient-to-r group-hover:' + category.color.replace('from-', 'from-').replace('to-', 'to-')
                    }`}>
                      <Icon className={isActive ? 'text-white' : 'text-white/70 group-hover:text-white'} size={24} />
                    </div>
                    <h3 className={`font-bold mb-1 transition-colors ${
                      isActive ? 'text-blue-400' : 'text-white group-hover:text-blue-400'
                    }`}>
                      {category.title}
                    </h3>
                    <p className="text-white/60 text-sm">{category.description}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
            <span className="ml-4 text-white/70">Loading content...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 border border-red-500/30 rounded-xl p-6 text-center mb-8"
          >
            <p className="text-red-200 mb-4">Failed to load content: {error}</p>
            <button
              onClick={() => fetchContent(pagination.page, activeCategory)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* Content Grid */}
        {!loading && !error && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Featured Content */}
              {featuredContent.length > 0 && (
                <div className="mb-16">
                  <h3 className="text-3xl font-bold text-white mb-8 text-center">Featured Content</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredContent.map((content, index) => {
                      const categoryData = getCategoryData(content.category);
                      return (
                        <motion.article
                          key={content.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          whileHover={{ y: -10, scale: 1.02 }}
                          onHoverStart={() => trackContentView(content.id)}
                          className="group relative bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:bg-white/10 hover:shadow-2xl transition-all duration-500 cursor-pointer"
                        >
                          {/* Featured badge */}
                          <div className="absolute top-4 left-4 z-20">
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                              Featured
                            </div>
                          </div>

                          <div className="relative">
                            <div className={`absolute inset-0 bg-gradient-to-r ${categoryData?.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                            <img
                              src={content.image_url || content.gallery_image_url || 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=800'}
                              alt={content.title}
                              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            
                            {content.type === 'video' && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div 
                                  whileHover={{ scale: 1.1 }}
                                  className="bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg"
                                >
                                  <Play className="text-gray-900" size={32} />
                                </motion.div>
                              </div>
                            )}
                            
                            <div className="absolute top-4 right-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${categoryData?.color}`}>
                                {categoryData?.title}
                              </span>
                            </div>
                          </div>
                          
                          <div className="p-6">
                            <div className="flex items-center space-x-2 mb-3 text-sm text-white/60">
                              <Calendar size={14} />
                              <span>{new Date(content.published_at || content.created_at).toLocaleDateString()}</span>
                              <span>•</span>
                              <span className="capitalize">{content.type}</span>
                            </div>
                            
                            <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
                              {content.title}
                            </h3>
                            
                            <p className="text-white/70 mb-4 text-sm leading-relaxed line-clamp-3">
                              {content.description}
                            </p>
                            
                            <div className="flex items-center justify-between text-sm text-white/60">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <Eye size={14} />
                                  <span>{content.views || 0}</span>
                                </div>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleLikeContent(content.id);
                                  }}
                                  className={`flex items-center space-x-1 transition-colors ${
                                    likedContent.has(content.id)
                                      ? 'text-red-400 hover:text-red-300'
                                      : 'text-white/60 hover:text-red-400'
                                  }`}
                                >
                                  <Heart 
                                    size={14} 
                                    fill={likedContent.has(content.id) ? 'currentColor' : 'none'}
                                  />
                                  <span>{content.likes || 0}</span>
                                </motion.button>
                                <motion.div 
                                  whileHover={{ scale: 1.1 }}
                                  className="flex items-center space-x-1 hover:text-blue-400 transition-colors cursor-pointer"
                                >
                                  <MessageCircle size={14} />
                                  <span>{content.comments || 0}</span>
                                </motion.div>
                              </div>
                            </div>
                          </div>

                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl">
                            <div className="absolute bottom-6 left-6 right-6">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full bg-white/90 backdrop-blur-sm rounded-xl py-3 font-semibold text-gray-900 hover:bg-white transition-colors"
                              >
                                Read More
                              </motion.button>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Regular Content Grid */}
              {regularContent.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  {featuredContent.length > 0 && (
                    <h3 className="text-3xl font-bold text-white mb-12 text-center">More Content</h3>
                  )}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {regularContent.map((content, index) => {
                      const categoryData = getCategoryData(content.category);
                      return (
                        <motion.article
                          key={content.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          whileHover={{ y: -10, scale: 1.02 }}
                          onHoverStart={() => trackContentView(content.id)}
                          className="group relative bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:bg-white/10 hover:shadow-2xl transition-all duration-500 cursor-pointer"
                        >
                          <div className="relative">
                            <div className={`absolute inset-0 bg-gradient-to-r ${categoryData?.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                            <img
                              src={content.image_url || content.gallery_image_url || 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=800'}
                              alt={content.title}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            
                            {content.type === 'video' && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div 
                                  whileHover={{ scale: 1.1 }}
                                  className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg"
                                >
                                  <Play className="text-gray-900" size={24} />
                                </motion.div>
                              </div>
                            )}
                            
                            <div className="absolute top-4 right-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${categoryData?.color}`}>
                                {categoryData?.title}
                              </span>
                            </div>
                          </div>
                          
                          <div className="p-6">
                            <div className="flex items-center space-x-2 mb-3 text-sm text-white/60">
                              <Calendar size={14} />
                              <span>{new Date(content.published_at || content.created_at).toLocaleDateString()}</span>
                              <span>•</span>
                              <span className="capitalize">{content.type}</span>
                            </div>
                            
                            <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
                              {content.title}
                            </h3>
                            
                            <p className="text-white/70 mb-4 text-sm leading-relaxed line-clamp-2">
                              {content.description}
                            </p>
                            
                            <div className="flex items-center justify-between text-sm text-white/60">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <Eye size={12} />
                                  <span>{content.views || 0}</span>
                                </div>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleLikeContent(content.id);
                                  }}
                                  className={`flex items-center space-x-1 transition-colors ${
                                    likedContent.has(content.id)
                                      ? 'text-red-400 hover:text-red-300'
                                      : 'text-white/60 hover:text-red-400'
                                  }`}
                                >
                                  <Heart 
                                    size={12} 
                                    fill={likedContent.has(content.id) ? 'currentColor' : 'none'}
                                  />
                                  <span>{content.likes || 0}</span>
                                </motion.button>
                                <motion.div 
                                  whileHover={{ scale: 1.1 }}
                                  className="flex items-center space-x-1 hover:text-blue-400 transition-colors cursor-pointer"
                                >
                                  <MessageCircle size={12} />
                                  <span>{content.comments || 0}</span>
                                </motion.div>
                              </div>
                              <span className="text-xs">{content.category}</span>
                            </div>
                          </div>

                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl">
                            <div className="absolute bottom-6 left-6 right-6">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full bg-white/90 backdrop-blur-sm rounded-xl py-2 font-semibold text-gray-900 hover:bg-white transition-colors text-sm"
                              >
                                Read More
                              </motion.button>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center justify-center space-x-4 mt-16"
                >
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1 || loading}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                      pagination.page === 1 || loading
                        ? 'bg-white/5 text-white/40 cursor-not-allowed'
                        : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                    }`}
                  >
                    <ChevronLeft size={16} />
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        disabled={loading}
                        className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                          pagination.page === page
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                            : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                        } disabled:opacity-50`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages || loading}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                      pagination.page === pagination.totalPages || loading
                        ? 'bg-white/5 text-white/40 cursor-not-allowed'
                        : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                    }`}
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight size={16} />
                  </button>
                </motion.div>
              )}

              {/* No Content Message */}
              {contentItems.length === 0 && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center py-20"
                >
                  <div className="text-white/40 mb-4">
                    <Camera size={48} className="mx-auto mb-4" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">No Content Found</h3>
                  <p className="text-white/70 mb-6">
                    {activeCategory !== 'all' 
                      ? `No content found in the "${contentCategories.find(c => c.id === activeCategory)?.title}" category.`
                      : 'No content available at the moment.'}
                  </p>
                  {activeCategory !== 'all' && (
                    <button
                      onClick={() => handleCategoryChange('all')}
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                    >
                      View All Content
                    </button>
                  )}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-3 gap-8"
        >
          {[
            { number: contentItems.length.toString(), label: 'Content Pieces', color: 'from-blue-500 to-cyan-500' },
            { number: contentItems.reduce((sum, item) => sum + (item.views || 0), 0).toLocaleString(), label: 'Total Views', color: 'from-purple-500 to-pink-500' },
            { number: contentItems.reduce((sum, item) => sum + (item.likes || 0), 0).toLocaleString(), label: 'Total Likes', color: 'from-emerald-500 to-teal-500' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative">
                <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                <div className="relative bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 group-hover:bg-white/10 transition-all duration-300">
                  <div className={`text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                    {stat.number}
                  </div>
                  <div className="text-white/70 font-medium text-lg">{stat.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};