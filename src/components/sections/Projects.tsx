import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Filter, Sparkles, Heart, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../../lib/api';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 0,
    hasMore: false
  });
  const [likedProjects, setLikedProjects] = useState<Set<string>>(new Set());

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'ai', label: 'AI/ML' }
  ];

  // Load projects from CF API
  const fetchProjects = async (page = 1, category = 'all', featured?: boolean) => {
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
      
      if (featured !== undefined) {
        params.featured = featured;
      }

      console.log('🔄 Fetching projects from CF API:', params);
      const response = await api.cfGetProjects(params);
      
      setProjects(response.projects || []);
      setPagination(response.pagination || {
        page: 1,
        limit: 6,
        total: 0,
        totalPages: 0,
        hasMore: false
      });
      
      console.log('✅ Loaded projects:', response.projects?.length || 0);
    } catch (err) {
      console.error('❌ Failed to fetch projects:', err);
      setError(err instanceof Error ? err.message : 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  // Handle filter change
  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    fetchProjects(1, filterId); // Reset to page 1 when filtering
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchProjects(newPage, activeFilter);
      // Smooth scroll to projects section
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle like/unlike
  const handleLikeProject = async (projectId: string) => {
    try {
      await api.cfLikeProject(projectId);
      
      // Update local state
      const newLikedProjects = new Set(likedProjects);
      if (likedProjects.has(projectId)) {
        newLikedProjects.delete(projectId);
      } else {
        newLikedProjects.add(projectId);
      }
      setLikedProjects(newLikedProjects);
      
      // Update project likes count in local state
      setProjects(prev => prev.map(project => 
        project.id === projectId 
          ? { 
              ...project, 
              likes: likedProjects.has(projectId) 
                ? (project.likes || 0) - 1 
                : (project.likes || 0) + 1 
            }
          : project
      ));
      
      console.log('👍 Project like toggled:', projectId);
    } catch (err) {
      console.error('❌ Failed to like project:', err);
    }
  };

  // Track project view
  const trackProjectView = async (projectId: string) => {
    try {
      await api.trackView('project', projectId);
      console.log('👁️ Project view tracked:', projectId);
    } catch (err) {
      console.error('❌ Failed to track view:', err);
    }
  };

  // Load projects on component mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const featuredProjects = projects.filter(p => p.featured);
  const regularProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-32 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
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
            <Sparkles className="text-yellow-400" size={16} />
            <span className="text-white/90 font-medium">Featured Work</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="text-white">Creative</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            A showcase of my recent work, highlighting the intersection of technical expertise 
            and creative problem-solving across various domains.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-16"
        >
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
            <Filter className="text-white/60 ml-2" size={16} />
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilterChange(filter.id)}
                disabled={loading}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-white text-gray-900 shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                } disabled:opacity-50`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
            <span className="ml-4 text-white/70">Loading projects...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 border border-red-500/30 rounded-xl p-6 text-center mb-8"
          >
            <p className="text-red-200 mb-4">Failed to load projects: {error}</p>
            <button
              onClick={() => fetchProjects(pagination.page, activeFilter)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* Projects Content */}
        {!loading && !error && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Featured Projects */}
              {featuredProjects.length > 0 && (
                <div className="space-y-32 mb-20">
                  {featuredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      onHoverStart={() => {
                        setHoveredProject(project.id);
                        trackProjectView(project.id);
                      }}
                      onHoverEnd={() => setHoveredProject(null)}
                      className={`flex flex-col lg:flex-row items-center gap-16 ${
                        index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Project Image */}
                      <div className="lg:w-1/2 relative group">
                        <div className={`absolute inset-0 bg-gradient-to-r ${project.color || 'from-blue-500 to-purple-500'} rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                        <div className="relative overflow-hidden rounded-3xl">
                          <motion.img
                            src={project.image_url || project.gallery_image_url || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'}
                            alt={project.title}
                            className="w-full h-80 object-cover"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.5 }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="absolute bottom-6 left-6 right-6 flex space-x-4">
                              {project.github_url && (
                                <motion.a
                                  href={project.github_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 text-gray-900 hover:bg-white transition-colors"
                                >
                                  <Github size={16} />
                                  <span className="text-sm font-medium">Code</span>
                                </motion.a>
                              )}
                              {project.live_url && (
                                <motion.a
                                  href={project.live_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className={`flex items-center space-x-2 bg-gradient-to-r ${project.color || 'from-blue-500 to-purple-500'} rounded-xl px-4 py-2 text-white transition-all duration-300`}
                                >
                                  <ExternalLink size={16} />
                                  <span className="text-sm font-medium">Live Demo</span>
                                </motion.a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Project Info */}
                      <div className="lg:w-1/2 space-y-6">
                        <motion.div
                          initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, delay: 0.2 }}
                          viewport={{ once: true }}
                        >
                          <h3 className="text-4xl font-bold text-white mb-4">{project.title}</h3>
                          <p className="text-lg text-white/70 leading-relaxed mb-6">
                            {hoveredProject === project.id && project.long_description 
                              ? project.long_description 
                              : project.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-3 mb-6">
                            {project.tags?.map((tag: string) => (
                              <span
                                key={tag}
                                className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white/90 rounded-xl text-sm font-medium border border-white/20"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Project Stats */}
                          <div className="flex items-center space-x-6 mb-6">
                            <div className="flex items-center space-x-2 text-white/60">
                              <Eye size={16} />
                              <span className="text-sm">{project.views || 0} views</span>
                            </div>
                            <button
                              onClick={() => handleLikeProject(project.id)}
                              className={`flex items-center space-x-2 transition-colors ${
                                likedProjects.has(project.id)
                                  ? 'text-red-400 hover:text-red-300'
                                  : 'text-white/60 hover:text-red-400'
                              }`}
                            >
                              <Heart 
                                size={16} 
                                fill={likedProjects.has(project.id) ? 'currentColor' : 'none'}
                              />
                              <span className="text-sm">{project.likes || 0} likes</span>
                            </button>
                          </div>
                          
                          <div className="flex space-x-4">
                            {project.github_url && (
                              <motion.a
                                href={project.github_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors"
                              >
                                <Github size={20} />
                                <span className="font-medium">View Code</span>
                              </motion.a>
                            )}
                            {project.live_url && (
                              <motion.a
                                href={project.live_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`flex items-center space-x-2 text-transparent bg-gradient-to-r ${project.color || 'from-blue-400 to-purple-400'} bg-clip-text hover:opacity-80 transition-opacity`}
                              >
                                <span className="font-medium">Live Demo</span>
                                <ArrowRight size={20} />
                              </motion.a>
                            )}
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Regular Projects Grid */}
              {regularProjects.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  {featuredProjects.length > 0 && (
                    <h3 className="text-3xl font-bold text-white mb-12 text-center">More Projects</h3>
                  )}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {regularProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }}
                        onHoverStart={() => trackProjectView(project.id)}
                        className="group relative"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-r ${project.color || 'from-blue-500 to-purple-500'} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                        <div className="relative bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300">
                          <div className="relative">
                            <img
                              src={project.image_url || project.gallery_image_url || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400'}
                              alt={project.title}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-4 right-4 flex space-x-2">
                              {project.github_url && (
                                <a
                                  href={project.github_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                                >
                                  <Github size={16} className="text-gray-700" />
                                </a>
                              )}
                              {project.live_url && (
                                <a
                                  href={project.live_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                                >
                                  <ExternalLink size={16} className="text-gray-700" />
                                </a>
                              )}
                            </div>
                          </div>
                          
                          <div className="p-6">
                            <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                              {project.title}
                            </h4>
                            <p className="text-white/70 mb-4 leading-relaxed text-sm">
                              {project.description}
                            </p>

                            {/* Project Stats */}
                            <div className="flex items-center justify-between mb-4 text-sm text-white/60">
                              <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-1">
                                  <Eye size={12} />
                                  <span>{project.views || 0}</span>
                                </div>
                                <button
                                  onClick={() => handleLikeProject(project.id)}
                                  className={`flex items-center space-x-1 transition-colors ${
                                    likedProjects.has(project.id)
                                      ? 'text-red-400 hover:text-red-300'
                                      : 'text-white/60 hover:text-red-400'
                                  }`}
                                >
                                  <Heart 
                                    size={12} 
                                    fill={likedProjects.has(project.id) ? 'currentColor' : 'none'}
                                  />
                                  <span>{project.likes || 0}</span>
                                </button>
                              </div>
                              <span className="text-xs">{project.category}</span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              {project.tags?.slice(0, 3).map((tag: string) => (
                                <span
                                  key={tag}
                                  className="px-2 py-1 bg-white/10 text-white/80 rounded-md text-xs font-medium"
                                >
                                  {tag}
                                </span>
                              ))}
                              {project.tags && project.tags.length > 3 && (
                                <span className="px-2 py-1 bg-white/10 text-white/80 rounded-md text-xs font-medium">
                                  +{project.tags.length - 3}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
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

              {/* No Projects Message */}
              {projects.length === 0 && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center py-20"
                >
                  <div className="text-white/40 mb-4">
                    <Sparkles size={48} className="mx-auto mb-4" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">No Projects Found</h3>
                  <p className="text-white/70 mb-6">
                    {activeFilter !== 'all' 
                      ? `No projects found in the "${filters.find(f => f.id === activeFilter)?.label}" category.`
                      : 'No projects available at the moment.'}
                  </p>
                  {activeFilter !== 'all' && (
                    <button
                      onClick={() => handleFilterChange('all')}
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                    >
                      View All Projects
                    </button>
                  )}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

      </div>
    </section>
  );
};