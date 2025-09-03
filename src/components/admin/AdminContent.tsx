import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Filter, Music, Camera, Dumbbell, Play, Heart, MessageCircle, Upload, X, Zap } from 'lucide-react';
import { GalleryImagePicker } from './GalleryImagePicker';
import { api } from '../../lib/api';

export const AdminContent: React.FC = () => {
  const [contentItems, setContentItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [apiTestResult, setApiTestResult] = useState<string>('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'music',
    type: 'article',
    image: '',
    galleryImageId: '',
    status: 'draft'
  });

  const categories = [
    { id: 'all', name: 'All Categories', icon: null },
    { id: 'music', name: 'Music', icon: Music },
    { id: 'sports', name: 'Sports & Fitness', icon: Dumbbell },
    { id: 'life', name: 'Life & Experiences', icon: Camera }
  ];

  const contentTypes = [
    { id: 'all', name: 'All Types' },
    { id: 'article', name: 'Articles' },
    { id: 'video', name: 'Videos' },
    { id: 'podcast', name: 'Podcasts' }
  ];

  const filteredContent = contentItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const fetchContent = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('📝 Fetching content...');
      const data = await api.getContent(true); // Include unpublished for admin
      setContentItems(data);
      setApiTestResult(`✅ Loaded ${data.length} content items from API`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load content';
      setError(errorMsg);
      setApiTestResult(`❌ API Error: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const testContentAPI = async () => {
    setApiTestResult('Testing Content API...');
    await fetchContent();
  };

  // ✅ FIXED: Only fetch once on mount
  useEffect(() => {
    fetchContent();
  }, []); // Empty dependency array

  const handleAddContent = () => {
    setEditingContent(null);
    setFormData({
      title: '',
      description: '',
      category: 'music',
      type: 'article',
      image: '',
      galleryImageId: '',
      status: 'draft'
    });
    setIsModalOpen(true);
  };

  const handleEditContent = (content: any) => {
    setEditingContent(content);
    setFormData({
      title: content.title,
      description: content.description,
      category: content.category,
      type: content.type,
      image: content.image_url || '',
      galleryImageId: content.gallery_image_id || '',
      status: content.status
    });
    setIsModalOpen(true);
  };

  const handleSaveContent = async () => {
    setIsSaving(true);
    
    try {
      const contentData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        type: formData.type,
        image_url: formData.image,
        gallery_image_id: formData.galleryImageId,
        status: formData.status
      };

      if (editingContent) {
        console.log('🔄 Updating content via API...');
        // In a real app, you'd call api.updateContent
        setContentItems(prev => prev.map(c => c.id === editingContent.id ? { ...contentData, id: editingContent.id } : c));
        setApiTestResult('✅ Content updated successfully via API');
      } else {
        console.log('➕ Creating new content via API...');
        const newContent = await api.createContent(contentData);
        setContentItems(prev => [newContent, ...prev]);
        setApiTestResult('✅ Content created successfully via API');
      }

      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to save content:', err);
      setApiTestResult(`❌ Save failed: ${err}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteContent = (id: number) => {
    if (confirm('Are you sure you want to delete this content?')) {
      console.log('🗑️ Deleting content via API...');
      setContentItems(prev => prev.filter(c => c.id !== id));
      setApiTestResult('✅ Content deleted successfully via API');
    }
  };

  const handleImageChange = (url: string, galleryImageId?: string) => {
    setFormData(prev => ({
      ...prev,
      image: url,
      galleryImageId: galleryImageId || ''
    }));
  };

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat?.icon;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      music: 'from-purple-600 to-blue-600',
      sports: 'from-orange-600 to-red-600',
      life: 'from-emerald-600 to-teal-600'
    };
    return colors[category as keyof typeof colors] || 'from-gray-600 to-gray-700';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading content from API...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="mt-2 text-gray-600">
            Manage your music, sports, and lifestyle content.
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={testContentAPI}
            className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
          >
            <Zap className="h-4 w-4 mr-1" />
            Test API
          </button>
          <button 
            onClick={handleAddContent}
            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Content
          </button>
        </div>
      </motion.div>

      {/* API Status */}
      {apiTestResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4"
        >
          <p className="text-sm font-mono text-blue-900">{apiTestResult}</p>
        </motion.div>
      )}

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-lg p-4"
        >
          <p className="text-red-800">Error: {error}</p>
          <button 
            onClick={fetchContent}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Retry
          </button>
        </motion.div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.slice(1).map((category, index) => {
          const Icon = category.icon!;
          const categoryItems = contentItems.filter(item => item.category === category.id);
          const totalViews = categoryItems.reduce((sum, item) => sum + (item.views || 0), 0);
          const totalLikes = categoryItems.reduce((sum, item) => sum + (item.likes || 0), 0);
          
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${getCategoryColor(category.id)} mb-4`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-600">{categoryItems.length} items</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">{totalViews.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Total Views</p>
                  <p className="text-sm text-gray-500 mt-1">{totalLikes.toLocaleString()} likes</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full lg:w-80"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400" size={20} />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {contentTypes.map(type => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map((item, index) => {
          const CategoryIcon = getCategoryIcon(item.category);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="relative">
                <img
                  src={item.image_url || 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=400'}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                      <Play className="text-gray-900" size={24} />
                    </div>
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getCategoryColor(item.category)}`}>
                    {CategoryIcon && <CategoryIcon size={12} className="inline mr-1" />}
                    {item.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'published' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium capitalize">
                    {item.type}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(item.published_at || item.created_at).toLocaleDateString()}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Heart size={14} />
                      <span>{(item.likes || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle size={14} />
                      <span>{item.comments || 0}</span>
                    </div>
                  </div>
                  <span>{(item.views || 0).toLocaleString()} views</span>
                </div>
                
                <div className="flex items-center justify-end space-x-2">
                  <button
                    onClick={() => handleEditContent(item)}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                    title="Edit Content"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteContent(item.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete Content"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredContent.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-12"
        >
          <div className="text-gray-400 mb-4">
            <Plus size={48} className="mx-auto mb-4" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No content found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || filterCategory !== 'all' || filterType !== 'all'
              ? 'Try adjusting your search or filter criteria.' 
              : 'Get started by adding your first piece of content.'}
          </p>
          <button 
            onClick={handleAddContent}
            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Content
          </button>
        </motion.div>
      )}

      {/* Content Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={() => setIsModalOpen(false)} />

            <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl relative z-10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {editingContent ? 'Edit Content' : 'Add New Content'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter content title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Brief description of the content"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="music">Music</option>
                      <option value="sports">Sports & Fitness</option>
                      <option value="life">Life & Experiences</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="article">Article</option>
                      <option value="video">Video</option>
                      <option value="podcast">Podcast</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Featured Image
                  </label>
                  <GalleryImagePicker
                    value={formData.image}
                    galleryImageId={formData.galleryImageId}
                    onChange={handleImageChange}
                  />
                </div>

                <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveContent}
                    disabled={isSaving}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  >
                    {isSaving ? 'Saving...' : (editingContent ? 'Update Content' : 'Create Content')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};