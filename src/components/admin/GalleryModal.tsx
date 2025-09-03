import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Upload, Link as LinkIcon, Plus, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import { api } from '../../lib/api';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  image?: any;
  onSave: (image: any) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ isOpen, onClose, image, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    url: '',
    alt_text: '',
    tags: [''],
    category: 'general',
    source: 'upload' as 'upload' | 'url',
    storage_path: '',
    file_size: 0,
    file_type: '',
    width: 0,
    height: 0
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setFormData({
        title: image?.title || '',
        description: image?.description || '',
        url: image?.url || '',
        alt_text: image?.alt_text || '',
        tags: image?.tags || [''],
        category: image?.category || 'general',
        source: image?.source || 'upload',
        storage_path: image?.storage_path || '',
        file_size: image?.file_size || 0,
        file_type: image?.file_type || '',
        width: image?.width || 0,
        height: image?.height || 0
      });
      setUploadStatus('idle');
      setUploadError('');
      setUploadProgress(0);
    }
  }, [isOpen, image]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTagChange = (index: number, value: string) => {
    const newTags = [...formData.tags];
    newTags[index] = value;
    setFormData(prev => ({
      ...prev,
      tags: newTags
    }));
  };

  const addTag = () => {
    setFormData(prev => ({
      ...prev,
      tags: [...prev.tags, '']
    }));
  };

  const removeTag = (index: number) => {
    const newTags = formData.tags.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      tags: newTags.length > 0 ? newTags : ['']
    }));
  };

  const getImageDimensions = (file: File): Promise<{ width: number; height: number }> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.onerror = () => {
        resolve({ width: 0, height: 0 });
      };
      img.src = URL.createObjectURL(file);
    });
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadStatus('uploading');
      setUploadProgress(0);
      setUploadError('');

      console.log('📤 Starting file upload to Supabase Storage...');

      // Get image dimensions
      const dimensions = await getImageDimensions(file);

      // Simulate upload progress (since Supabase doesn't provide real-time progress)
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      // Upload file to Supabase Storage using the category as the folder
      const uploadResult = await api.uploadFile(file, formData.category);

      clearInterval(progressInterval);
      setUploadProgress(100);

      console.log('✅ File uploaded successfully:', uploadResult);

      // Update form data with upload results
      setFormData(prev => ({
        ...prev,
        url: uploadResult.url,
        storage_path: uploadResult.path,
        file_size: uploadResult.size,
        file_type: uploadResult.type.split('/')[1] || 'unknown',
        width: dimensions.width,
        height: dimensions.height,
        title: prev.title || uploadResult.filename.split('.')[0],
        source: 'upload'
      }));

      setUploadStatus('success');
      
      // Clear the file input
      event.target.value = '';
    } catch (error) {
      console.error('❌ File upload failed:', error);
      setUploadError(error instanceof Error ? error.message : 'Upload failed');
      setUploadStatus('error');
      setUploadProgress(0);
    }
  };

  const handleUrlChange = (url: string) => {
    setFormData(prev => ({
      ...prev,
      url,
      source: 'url',
      storage_path: '',
      file_size: 0,
      width: 0,
      height: 0
    }));

    // If it's a URL, try to get image dimensions
    if (url && formData.source === 'url') {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        setFormData(prev => ({
          ...prev,
          width: img.width,
          height: img.height,
          file_type: url.split('.').pop()?.toLowerCase() || 'unknown'
        }));
      };
      img.onerror = () => {
        console.warn('Could not load image dimensions from URL');
      };
      img.src = url;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const imageData = {
        ...formData,
        tags: formData.tags.filter(tag => tag.trim() !== '')
      };

      console.log('💾 Saving image data:', imageData);
      onSave(imageData);
    } catch (err) {
      console.error('Failed to save image:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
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
          className="inline-block w-full max-w-4xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl relative z-10"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">
              {image ? 'Edit Image' : 'Add New Image'}
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Source Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Image Source
              </label>
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => handleInputChange('source', 'upload')}
                  className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                    formData.source === 'upload'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Upload className="mx-auto mb-2 text-blue-600" size={24} />
                  <div className="font-medium">Upload to Supabase Storage</div>
                  <div className="text-sm text-gray-500">Upload from your computer</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange('source', 'url')}
                  className={`flex-1 p-4 border-2 rounded-lg transition-all ${
                    formData.source === 'url'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <LinkIcon className="mx-auto mb-2 text-blue-600" size={24} />
                  <div className="font-medium">External URL</div>
                  <div className="text-sm text-gray-500">Link to external image</div>
                </button>
              </div>
            </div>

            {/* Upload Status */}
            {uploadStatus !== 'idle' && (
              <div className="space-y-3">
                {uploadStatus === 'uploading' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                      <span className="text-blue-900 font-medium">Uploading to Supabase Storage...</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-blue-700 text-sm mt-1">{uploadProgress}% complete</p>
                  </div>
                )}

                {uploadStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="text-green-600" size={20} />
                      <div>
                        <p className="text-green-900 font-medium">Upload successful!</p>
                        <p className="text-green-700 text-sm">File uploaded to Supabase Storage</p>
                      </div>
                    </div>
                  </div>
                )}

                {uploadStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="text-red-600" size={20} />
                      <div>
                        <p className="text-red-900 font-medium">Upload failed</p>
                        <p className="text-red-700 text-sm">{uploadError}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Image Upload/URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {formData.source === 'upload' ? 'Upload Image' : 'Image URL'}
              </label>
              {formData.source === 'upload' ? (
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="image-upload"
                    disabled={uploadStatus === 'uploading'}
                  />
                  <label
                    htmlFor="image-upload"
                    className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                      uploadStatus === 'uploading' 
                        ? 'border-blue-300 bg-blue-50 cursor-not-allowed' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Upload className={`h-8 w-8 mb-2 ${
                      uploadStatus === 'uploading' ? 'text-blue-400' : 'text-gray-400'
                    }`} />
                    <p className="text-sm text-gray-500">
                      {uploadStatus === 'uploading' 
                        ? 'Uploading to Supabase Storage...' 
                        : 'Click to upload or drag and drop'
                      }
                    </p>
                    <p className="text-xs text-gray-400">PNG, JPG, GIF up to 10MB</p>
                  </label>
                </div>
              ) : (
                <input
                  type="url"
                  required
                  value={formData.url}
                  onChange={(e) => handleUrlChange(e.target.value)}
                  className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="https://example.com/image.jpg"
                />
              )}
            </div>

            {/* Preview */}
            {formData.url && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preview
                </label>
                <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={formData.url}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                
                {/* Image metadata */}
                {(formData.width > 0 || formData.file_size > 0) && (
                  <div className="mt-2 text-sm text-gray-600 space-y-1">
                    {formData.width > 0 && formData.height > 0 && (
                      <p>Dimensions: {formData.width} × {formData.height}px</p>
                    )}
                    {formData.file_size > 0 && (
                      <p>Size: {(formData.file_size / 1024 / 1024).toFixed(2)} MB</p>
                    )}
                    {formData.storage_path && (
                      <p>Storage: {formData.storage_path}</p>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter image title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                >
                  <option value="general">General</option>
                  <option value="blog">Blog Posts</option>
                  <option value="projects">Projects</option>
                  <option value="content">Content</option>
                  <option value="backgrounds">Backgrounds</option>
                  <option value="icons">Icons</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
                  placeholder="Brief description of the image"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alt Text
                </label>
                <input
                  type="text"
                  value={formData.alt_text}
                  onChange={(e) => handleInputChange('alt_text', e.target.value)}
                  className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Alternative text for accessibility"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="space-y-3">
                  {formData.tags.map((tag, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={tag}
                        onChange={(e) => handleTagChange(index, e.target.value)}
                        className="flex-1 px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="e.g., nature, landscape, blue"
                      />
                      {formData.tags.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTag(index)}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addTag}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors"
                  >
                    <Plus size={16} />
                    <span>Add Tag</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !formData.url || !formData.title || uploadStatus === 'uploading'}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {isSubmitting ? 'Saving...' : (image ? 'Update Image' : 'Add Image')}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};