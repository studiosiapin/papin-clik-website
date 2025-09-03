import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Search, Plus, Check, Image as ImageIcon, Loader } from 'lucide-react';
import { GalleryModal } from './GalleryModal';
import { api } from '../../lib/api';

interface ImageSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (image: any) => void;
  selectedImageId?: string;
}

export const ImageSelector: React.FC<ImageSelectorProps> = ({
  isOpen,
  onClose,
  onSelect,
  selectedImageId
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'All Images' },
    { id: 'blog', name: 'Blog Posts' },
    { id: 'projects', name: 'Projects' },
    { id: 'content', name: 'Content' },
    { id: 'general', name: 'General' },
    { id: 'backgrounds', name: 'Backgrounds' },
    { id: 'icons', name: 'Icons' }
  ];

  // Fetch images from Supabase when the modal opens
  useEffect(() => {
    if (isOpen) {
      fetchImages();
    }
  }, [isOpen]);

  const fetchImages = async () => {
    if (!isOpen) return;
    
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Fetching gallery images for selector...');
      
      const data = await api.getGalleryImages(filterCategory !== 'all' ? filterCategory : undefined);
      setImages(data);
      
      console.log(`✅ Loaded ${data.length} images for selector`);
    } catch (err) {
      console.error('❌ Failed to fetch images for selector:', err);
      setError(err instanceof Error ? err.message : 'Failed to load images');
    } finally {
      setLoading(false);
    }
  };

  // Filter images based on search term and category
  const filteredImages = images.filter(image => {
    const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || image.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCategoryChange = (category: string) => {
    setFilterCategory(category);
    // No need to fetch again, we'll filter client-side
  };

  const handleAddNewImage = () => {
    setIsAddModalOpen(true);
  };

  const handleSaveNewImage = async (imageData: any) => {
    try {
      console.log('💾 Saving new image from selector...');
      const newImage = await api.createGalleryImage(imageData);
      setImages(prev => [newImage, ...prev]);
      setIsAddModalOpen(false);
      
      // Automatically select the newly added image
      onSelect(newImage);
    } catch (error) {
      console.error('❌ Failed to save new image:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="inline-block w-full max-w-6xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl relative z-10"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Select Image from Gallery</h3>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search images..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-80"
                />
              </div>
              
              <select
                value={filterCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-12">
                <Loader className="animate-spin h-8 w-8 text-blue-600 mr-2" />
                <span className="text-gray-600">Loading images...</span>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">Error: {error}</p>
                <button 
                  onClick={fetchImages}
                  className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Images Grid */}
            <div className="max-h-96 overflow-y-auto">
              {!loading && filteredImages.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredImages.map((image) => (
                    <motion.div
                      key={image.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onSelect(image)}
                      className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                        selectedImageId === image.id
                          ? 'border-blue-500 ring-2 ring-blue-200'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={image.alt_text || image.title}
                        className="w-full h-full object-cover"
                      />
                      
                      {selectedImageId === image.id && (
                        <div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center">
                          <div className="bg-blue-500 rounded-full p-1">
                            <Check className="text-white" size={16} />
                          </div>
                        </div>
                      )}
                      
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
                        <p className="text-white text-xs font-medium truncate">{image.title}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : !loading && (
                <div className="text-center py-12">
                  <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-500">No images found. Try adjusting your search or filters.</p>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-gray-200">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddNewImage}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Plus size={16} className="mr-2" />
                Add New Image
              </motion.button>
              
              <div className="flex space-x-4">
                <button
                  onClick={onClose}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Gallery Modal for Adding New Images */}
      <GalleryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        image={null}
        onSave={handleSaveNewImage}
      />
    </>
  );
};