import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Search, Filter, Upload, Link as LinkIcon, Image as ImageIcon, Download, X, Zap, CheckCircle } from 'lucide-react';
import { GalleryModal } from './GalleryModal';
import { api } from '../../lib/api';

export const AdminGallery: React.FC = () => {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [apiTestResult, setApiTestResult] = useState<string>('');

  const categories = [
    { id: 'all', name: 'All Images' },
    { id: 'blog', name: 'Blog Posts' },
    { id: 'projects', name: 'Projects' },
    { id: 'content', name: 'Content' },
    { id: 'general', name: 'General' },
    { id: 'backgrounds', name: 'Backgrounds' },
    { id: 'icons', name: 'Icons' }
  ];

  const filteredImages = images.filter(image => {
    const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (image.description && image.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         image.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || image.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const fetchImages = async (category?: string) => {
    try {
      setLoading(true);
      setError(null);
      console.log('🖼️ Fetching gallery images from Supabase...');
      const data = await api.getGalleryImages(category);
      setImages(data);
      setApiTestResult(`✅ Loaded ${data.length} images from Supabase`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load images';
      setError(errorMsg);
      setApiTestResult(`❌ Supabase Error: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const testGalleryAPI = async () => {
    setApiTestResult('Testing Gallery API with Supabase...');
    await fetchImages(filterCategory);
  };

  // Load images on component mount
  useEffect(() => {
    fetchImages();
  }, []);

  // Handle filtering client-side instead of new API calls
  const handleCategoryFilter = (category: string) => {
    setFilterCategory(category);
    // No API call needed - filtering happens client-side
  };

  const handleAddImage = () => {
    setEditingImage(null);
    setIsModalOpen(true);
  };

  const handleEditImage = (image: any) => {
    setEditingImage(image);
    setIsModalOpen(true);
  };

  const handleSaveImage = async (imageData: any) => {
    try {
      console.log('💾 Saving image to Supabase:', imageData);
      
      if (editingImage) {
        console.log('🔄 Updating image in Supabase...');
        const updatedImage = await api.updateGalleryImage(editingImage.id, imageData);
        setImages(prev => prev.map(img => img.id === editingImage.id ? updatedImage : img));
        setApiTestResult('✅ Image updated successfully in Supabase');
      } else {
        console.log('➕ Creating new image in Supabase...');
        const newImage = await api.createGalleryImage(imageData);
        setImages(prev => [newImage, ...prev]);
        setApiTestResult('✅ Image created successfully in Supabase');
      }
      
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to save image:', err);
      setApiTestResult(`❌ Save failed: ${err}`);
    }
  };

  const handleDeleteImage = async (id: number) => {
    if (confirm('Are you sure you want to delete this image? This action cannot be undone.')) {
      try {
        console.log('🗑️ Deleting image from Supabase...');
        await api.deleteGalleryImage(id.toString());
        setImages(prev => prev.filter(img => img.id !== id));
        setApiTestResult('✅ Image deleted successfully from Supabase');
      } catch (err) {
        console.error('Failed to delete image:', err);
        setApiTestResult(`❌ Delete failed: ${err}`);
      }
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getStorageInfo = (image: any) => {
    if (image.source === 'upload' && image.storage_path) {
      return {
        type: 'Supabase Storage',
        path: image.storage_path,
        icon: CheckCircle,
        color: 'text-green-600'
      };
    } else if (image.source === 'url') {
      return {
        type: 'External URL',
        path: 'External hosting',
        icon: LinkIcon,
        color: 'text-blue-600'
      };
    } else {
      return {
        type: 'Legacy',
        path: 'Database stored',
        icon: ImageIcon,
        color: 'text-orange-600'
      };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading gallery from Supabase...</span>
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
          <h1 className="text-3xl font-bold text-gray-900">Gallery</h1>
          <p className="mt-2 text-gray-600">
            Manage your image library with Supabase Storage integration.
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={testGalleryAPI}
            className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
          >
            <Zap className="h-4 w-4 mr-1" />
            Test Supabase
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddImage}
            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Image
          </motion.button>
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
            onClick={() => fetchImages()}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Retry
          </button>
        </motion.div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { 
            label: 'Total Images', 
            value: images.length, 
            color: 'blue',
            icon: ImageIcon
          },
          { 
            label: 'Supabase Storage', 
            value: images.filter(img => img.source === 'upload' && img.storage_path).length, 
            color: 'green',
            icon: CheckCircle
          },
          { 
            label: 'External URLs', 
            value: images.filter(img => img.source === 'url').length, 
            color: 'purple',
            icon: LinkIcon
          },
          { 
            label: 'Categories', 
            value: new Set(images.map(img => img.category)).size, 
            color: 'orange',
            icon: Filter
          }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
            >
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                  <Icon className={`h-6 w-6 text-${stat.color}-600`} />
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
              placeholder="Search images..."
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
                onChange={(e) => handleCategoryFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                }`}
              >
                <div className="grid grid-cols-2 gap-1 w-4 h-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-gray-600 rounded-sm"></div>
                  ))}
                </div>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                }`}
              >
                <div className="space-y-1 w-4 h-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-gray-600 h-1 rounded-sm"></div>
                  ))}
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Images Grid/List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => {
              const storageInfo = getStorageInfo(image);
              const StorageIcon = storageInfo.icon;
              
              return (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow group"
                >
                  <div className="relative aspect-video">
                    <img
                      src={image.url}
                      alt={image.alt_text || image.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                        <button
                          onClick={() => handleEditImage(image)}
                          className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                          title="Edit Image"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteImage(image.id)}
                          className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors text-red-600"
                          title="Delete Image"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    
                    {/* Storage indicator */}
                    <div className="absolute top-2 left-2">
                      <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm ${storageInfo.color}`}>
                        <StorageIcon size={10} />
                        <span>{storageInfo.type}</span>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 bg-gray-900 bg-opacity-75 text-white rounded-full text-xs font-medium">
                        {image.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 truncate">{image.title}</h3>
                    {image.description && (
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{image.description}</p>
                    )}
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                      <span>{formatFileSize(image.file_size)}</span>
                      {image.width && image.height && (
                        <span>{image.width} × {image.height}</span>
                      )}
                    </div>
                    
                    {/* Storage path info */}
                    {image.storage_path && (
                      <div className="text-xs text-gray-400 mb-2 truncate" title={image.storage_path}>
                        📁 {image.storage_path}
                      </div>
                    )}
                    
                    {image.tags && image.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {image.tags.slice(0, 3).map((tag: string) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                        {image.tags.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                            +{image.tags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white shadow-sm rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Image
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Storage
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Size
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredImages.map((image) => {
                    const storageInfo = getStorageInfo(image);
                    const StorageIcon = storageInfo.icon;
                    
                    return (
                      <tr key={image.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <img
                              src={image.url}
                              alt={image.alt_text || image.title}
                              className="h-12 w-12 rounded-lg object-cover"
                            />
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{image.title}</div>
                              <div className="text-sm text-gray-500">{image.file_type}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`flex items-center space-x-2 ${storageInfo.color}`}>
                            <StorageIcon size={16} />
                            <div>
                              <div className="text-sm font-medium">{storageInfo.type}</div>
                              <div className="text-xs text-gray-500 truncate max-w-xs" title={image.storage_path || storageInfo.path}>
                                {image.storage_path || storageInfo.path}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{image.category}</div>
                          {image.description && (
                            <div className="text-sm text-gray-500 truncate max-w-xs">{image.description}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div>{formatFileSize(image.file_size)}</div>
                          {image.width && image.height && (
                            <div>{image.width} × {image.height}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleEditImage(image)}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                              title="Edit Image"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteImage(image.id)}
                              className="text-gray-400 hover:text-red-600 transition-colors"
                              title="Delete Image"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </motion.div>

      {filteredImages.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-12"
        >
          <div className="text-gray-400 mb-4">
            <ImageIcon size={48} className="mx-auto mb-4" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No images found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || filterCategory !== 'all'
              ? 'Try adjusting your search or filter criteria.' 
              : 'Get started by adding your first image to the gallery.'}
          </p>
          <button 
            onClick={handleAddImage}
            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Image
          </button>
        </motion.div>
      )}

      <GalleryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        image={editingImage}
        onSave={handleSaveImage}
      />
    </div>
  );
};