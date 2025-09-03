import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Save, Plus, Trash2, Edit, Upload, X, Zap, Images } from 'lucide-react';
import { GalleryImagePicker } from './GalleryImagePicker';
import { api } from '../../lib/api';

export const AdminAbout: React.FC = () => {
  const [aboutData, setAboutData] = useState({
    personalStory: 'My journey in technology started with curiosity and has evolved into a passion for creating digital solutions that make a real impact. I specialize in full-stack development with a focus on user experience and scalable architecture.',
    aboutGalleryImages: [] as Array<{ id: string; url: string; title?: string }>,
    timeline: [
      {
        id: 1,
        year: '2024',
        title: 'Senior Full-Stack Developer',
        company: 'Tech Innovation Co.',
        description: 'Leading development of scalable web applications and mentoring junior developers.',
        color: 'from-blue-500 to-purple-500'
      },
      {
        id: 2,
        year: '2023',
        title: 'Content Creator & Developer',
        company: 'Freelance',
        description: 'Building digital products while creating educational content about technology and lifestyle.',
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: 3,
        year: '2022',
        title: 'Frontend Developer',
        company: 'Digital Agency',
        description: 'Specialized in React development and user experience optimization.',
        color: 'from-emerald-500 to-teal-500'
      }
    ],
    coreValues: [
      {
        id: 1,
        title: 'Innovation',
        description: 'Pushing boundaries with creative solutions',
        icon: 'Zap',
        color: 'from-yellow-400 to-orange-500'
      },
      {
        id: 2,
        title: 'Purpose',
        description: 'Building things that matter and make impact',
        icon: 'Target',
        color: 'from-blue-500 to-cyan-500'
      },
      {
        id: 3,
        title: 'Curiosity',
        description: 'Always asking "what if?" and "why not?"',
        icon: 'Lightbulb',
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: 4,
        title: 'Growth',
        description: 'Constantly evolving and improving',
        icon: 'Rocket',
        color: 'from-emerald-500 to-teal-500'
      }
    ]
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [editingTimeline, setEditingTimeline] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState<number | null>(null);
  const [apiTestResult, setApiTestResult] = useState<string>('');
  
  // ✅ FIXED: Use ref to prevent duplicate calls
  const hasFetched = useRef(false);

  const fetchAboutData = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('👤 Fetching about data...');
      const data = await api.getAboutData();
      setAboutData(data);
      setApiTestResult(`✅ Loaded about data from API`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load about data';
      setError(errorMsg);
      setApiTestResult(`❌ API Error: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const testAboutAPI = async () => {
    setApiTestResult('Testing About API...');
    await fetchAboutData();
  };

  // ✅ FIXED: Prevent duplicate calls with ref
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchAboutData();
    }
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      console.log('💾 Saving about data via API...');
      await api.updateAboutData(aboutData);
      setApiTestResult('✅ About data saved successfully via API');
    } catch (err) {
      console.error('Failed to save about data:', err);
      setApiTestResult(`❌ Save failed: ${err}`);
    } finally {
      setIsSaving(false);
    }
  };

  // About Gallery Images Management
  const handleGalleryImageChange = (index: number, url: string, galleryImageId?: string) => {
    setAboutData(prev => {
      const newImages = [...prev.aboutGalleryImages];
      newImages[index] = {
        id: galleryImageId || '',
        url,
        title: `About Gallery Image ${index + 1}`
      };
      return {
        ...prev,
        aboutGalleryImages: newImages
      };
    });
  };

  const addGalleryImage = () => {
    if (aboutData.aboutGalleryImages.length < 4) {
      setAboutData(prev => ({
        ...prev,
        aboutGalleryImages: [
          ...prev.aboutGalleryImages,
          { id: '', url: '', title: `About Gallery Image ${prev.aboutGalleryImages.length + 1}` }
        ]
      }));
    }
  };

  const removeGalleryImage = (index: number) => {
    setAboutData(prev => ({
      ...prev,
      aboutGalleryImages: prev.aboutGalleryImages.filter((_, i) => i !== index)
    }));
  };

  const addTimelineItem = () => {
    const newItem = {
      id: Date.now(),
      year: new Date().getFullYear().toString(),
      title: 'New Position',
      company: 'Company Name',
      description: 'Description of role and achievements.',
      color: 'from-blue-500 to-purple-500'
    };
    setAboutData(prev => ({
      ...prev,
      timeline: [newItem, ...prev.timeline]
    }));
    setEditingTimeline(newItem.id);
  };

  const updateTimelineItem = (id: number, field: string, value: string) => {
    setAboutData(prev => ({
      ...prev,
      timeline: prev.timeline.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const deleteTimelineItem = (id: number) => {
    setAboutData(prev => ({
      ...prev,
      timeline: prev.timeline.filter(item => item.id !== id)
    }));
  };

  const addCoreValue = () => {
    const newValue = {
      id: Date.now(),
      title: 'New Value',
      description: 'Description of this core value',
      icon: 'Star',
      color: 'from-blue-500 to-purple-500'
    };
    setAboutData(prev => ({
      ...prev,
      coreValues: [...prev.coreValues, newValue]
    }));
    setEditingValue(newValue.id);
  };

  const updateCoreValue = (id: number, field: string, value: string) => {
    setAboutData(prev => ({
      ...prev,
      coreValues: prev.coreValues.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const deleteCoreValue = (id: number) => {
    setAboutData(prev => ({
      ...prev,
      coreValues: prev.coreValues.filter(item => item.id !== id)
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading about data from API...</span>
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
          <h1 className="text-3xl font-bold text-gray-900">About Me</h1>
          <p className="mt-2 text-gray-600">
            Manage your personal story, timeline, and core values.
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={testAboutAPI}
            className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
          >
            <Zap className="h-4 w-4 mr-1" />
            Test API
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center px-6 py-3 bg-blue-600 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save Changes'}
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
            onClick={fetchAboutData}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Retry
          </button>
        </motion.div>
      )}

      {/* Personal Story */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-6">Personal Story</h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Story
          </label>
          <textarea
            rows={6}
            value={aboutData.personalStory}
            onChange={(e) => setAboutData(prev => ({ ...prev, personalStory: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
            placeholder="Tell your story..."
          />
        </div>
      </motion.div>

      {/* About Section Images */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <Images className="h-5 w-5 mr-2" />
            About Section Images
          </h3>
          {aboutData.aboutGalleryImages.length < 4 && (
            <button
              onClick={addGalleryImage}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Image
            </button>
          )}
        </div>
        
        <p className="text-sm text-gray-600 mb-6">
          Add up to 4 images that will be displayed in the About section. These images will be clickable for preview.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 4 }, (_, index) => {
            const image = aboutData.aboutGalleryImages[index];
            return (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-gray-900">
                    Image {index + 1}
                  </h4>
                  {image && (
                    <button
                      onClick={() => removeGalleryImage(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                      title="Remove Image"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
                
                <GalleryImagePicker
                  value={image?.url || ''}
                  galleryImageId={image?.id || ''}
                  onChange={(url, galleryImageId) => handleGalleryImageChange(index, url, galleryImageId)}
                />
              </div>
            );
          })}
        </div>

        {aboutData.aboutGalleryImages.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Images size={48} className="mx-auto mb-4 opacity-50" />
            <p>No images added yet. Click "Add Image" to get started.</p>
          </div>
        )}
      </motion.div>

      {/* Career Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">Career Timeline</h3>
          <button
            onClick={addTimelineItem}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Item
          </button>
        </div>
        
        <div className="space-y-6">
          {aboutData.timeline.map((item, index) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4">
              {editingTimeline === item.id ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                    <input
                      type="text"
                      value={item.year}
                      onChange={(e) => updateTimelineItem(item.id, 'year', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => updateTimelineItem(item.id, 'title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                    <input
                      type="text"
                      value={item.company}
                      onChange={(e) => updateTimelineItem(item.id, 'company', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                    <select
                      value={item.color}
                      onChange={(e) => updateTimelineItem(item.id, 'color', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="from-blue-500 to-purple-500">Blue to Purple</option>
                      <option value="from-purple-500 to-pink-500">Purple to Pink</option>
                      <option value="from-emerald-500 to-teal-500">Emerald to Teal</option>
                      <option value="from-orange-500 to-red-500">Orange to Red</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={item.description}
                      onChange={(e) => updateTimelineItem(item.id, 'description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2 flex space-x-2">
                    <button
                      onClick={() => setEditingTimeline(null)}
                      className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => deleteTimelineItem(item.id)}
                      className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-white text-sm font-medium bg-gradient-to-r ${item.color}`}>
                        {item.year}
                      </span>
                      <h4 className="text-lg font-semibold text-gray-900">{item.title}</h4>
                    </div>
                    <p className="text-blue-600 font-medium mb-2">{item.company}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                  <button
                    onClick={() => setEditingTimeline(item.id)}
                    className="ml-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Core Values */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">Core Values</h3>
          <button
            onClick={addCoreValue}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Value
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aboutData.coreValues.map((value) => (
            <div key={value.id} className="border border-gray-200 rounded-lg p-4">
              {editingValue === value.id ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={value.title}
                      onChange={(e) => updateCoreValue(value.id, 'title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={value.description}
                      onChange={(e) => updateCoreValue(value.id, 'description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                    <select
                      value={value.color}
                      onChange={(e) => updateCoreValue(value.id, 'color', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="from-yellow-400 to-orange-500">Yellow to Orange</option>
                      <option value="from-blue-500 to-cyan-500">Blue to Cyan</option>
                      <option value="from-purple-500 to-pink-500">Purple to Pink</option>
                      <option value="from-emerald-500 to-teal-500">Emerald to Teal</option>
                    </select>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setEditingValue(null)}
                      className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => deleteCoreValue(value.id)}
                      className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${value.color} mb-3`}>
                      <div className="w-6 h-6 bg-white rounded"></div>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h4>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                  <button
                    onClick={() => setEditingValue(value.id)}
                    className="ml-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};