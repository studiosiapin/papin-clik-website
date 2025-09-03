import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Save, Upload, X, Sparkles, Github, Linkedin, Twitter, Mail, Globe, Download, Zap, AlertCircle, CheckCircle, User, Youtube, Instagram } from 'lucide-react';
import { GalleryImagePicker } from './GalleryImagePicker';
import { api } from '../../lib/api';

export const AdminSiteSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    // Logo & Branding
    logoUrl: '',
    logoGalleryId: '',
    siteName: 'Your Name',
    tagline: 'Building Digital Dreams',
    slogan: 'Full-stack developer crafting exceptional digital experiences that blend cutting-edge technology with creative storytelling and human-centered design.',
    
    // Profile Picture
    profileImage: '',
    profileImageGalleryId: '',
    
    // Resume
    resumeUrl: '',
    
    // Social Media
    socialLinks: {
      github: 'https://github.com/yourusername',
      linkedin: 'https://linkedin.com/in/yourusername',
      twitter: 'https://twitter.com/yourusername',
      email: 'hello@example.com',
      website: 'https://yourwebsite.com',
      youtube: '',
      medium: '',
      tiktok: '',
      instagram: ''
    },
    
    // Contact Info
    contactInfo: {
      email: 'hello@example.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA'
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [apiTestResult, setApiTestResult] = useState<string>('');
  
  // Resume upload states
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [uploadResumeError, setUploadResumeError] = useState<string | null>(null);
  const [uploadResumeSuccess, setUploadResumeSuccess] = useState(false);
  
  // ✅ FIXED: Use ref to prevent duplicate calls
  const hasFetched = useRef(false);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('⚙️ Fetching site settings...');
      const data = await api.getSiteSettings();
      setSettings(data);
      setApiTestResult(`✅ Loaded site settings from API`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load settings';
      setError(errorMsg);
      setApiTestResult(`❌ API Error: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const testSettingsAPI = async () => {
    setApiTestResult('Testing Site Settings API...');
    await fetchSettings();
  };

  // ✅ FIXED: Prevent duplicate calls with ref
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchSettings();
    }
  }, []);

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setSettings(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleLogoChange = (url: string, galleryImageId?: string) => {
    setSettings(prev => ({
      ...prev,
      logoUrl: url,
      logoGalleryId: galleryImageId || ''
    }));
  };

  const handleProfileImageChange = (url: string, galleryImageId?: string) => {
    setSettings(prev => ({
      ...prev,
      profileImage: url,
      profileImageGalleryId: galleryImageId || ''
    }));
  };

  const handleResumeUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    // Reset states
    setIsUploadingResume(true);
    setUploadResumeError(null);
    setUploadResumeSuccess(false);
    
    try {
      console.log('📤 Uploading resume to Supabase Storage...');
      
      // Upload file to Supabase Storage in the 'files' folder
      const uploadResult = await api.uploadFile(file, 'files');
      
      // Update settings with the new resume URL
      setSettings(prev => ({ 
        ...prev, 
        resumeUrl: uploadResult.url 
      }));
      
      console.log('✅ Resume uploaded successfully:', uploadResult.url);
      setUploadResumeSuccess(true);
    } catch (err) {
      console.error('❌ Failed to upload resume:', err);
      setUploadResumeError(err instanceof Error ? err.message : 'Failed to upload resume');
    } finally {
      setIsUploadingResume(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      console.log('💾 Saving site settings via API...');
      await api.updateSiteSettings(settings);
      setApiTestResult('✅ Site settings saved successfully via API');
    } catch (err) {
      console.error('Failed to save settings:', err);
      setApiTestResult(`❌ Save failed: ${err}`);
    } finally {
      setIsSaving(false);
    }
  };

  const removeResume = () => {
    setSettings(prev => ({ ...prev, resumeUrl: '' }));
    setUploadResumeSuccess(false);
    setUploadResumeError(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading site settings from API...</span>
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
          <h1 className="text-3xl font-bold text-gray-900">Site Settings</h1>
          <p className="mt-2 text-gray-600">
            Manage your site's basic information, branding, and contact details.
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={testSettingsAPI}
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
            onClick={fetchSettings}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Retry
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Logo & Branding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2 bg-white shadow-sm rounded-lg p-6"
        >
          <h3 className="text-lg font-medium text-gray-900 mb-6">Logo & Branding</h3>
          
          <div className="space-y-6">
            {/* Logo Upload with Gallery */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo
              </label>
              <div className="max-w-xs">
                <GalleryImagePicker
                  value={settings.logoUrl}
                  galleryImageId={settings.logoGalleryId}
                  onChange={handleLogoChange}
                />
              </div>
            </div>

            {/* Site Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => handleInputChange('siteName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your Name"
              />
            </div>

            {/* Tagline */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => handleInputChange('tagline', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Building Digital Dreams"
              />
            </div>

            {/* Slogan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hero Description
              </label>
              <textarea
                rows={3}
                value={settings.slogan}
                onChange={(e) => handleInputChange('slogan', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Full-stack developer crafting exceptional digital experiences..."
              />
            </div>
          </div>
        </motion.div>

        {/* Profile Picture & Resume */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Profile Picture */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <User className="h-5 w-5 mr-2" />
              Profile Picture
            </h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Main Profile Image
              </label>
              <p className="text-sm text-gray-500 mb-4">
                This image will be used in the hero section and throughout the site.
              </p>
              <GalleryImagePicker
                value={settings.profileImage}
                galleryImageId={settings.profileImageGalleryId}
                onChange={handleProfileImageChange}
              />
            </div>
          </div>

          {/* Resume Upload */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-6">Resume</h3>
            
            {settings.resumeUrl ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <Download className="h-5 w-5 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-green-900">Resume uploaded</p>
                    <p className="text-xs text-green-700">Ready for download</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <a
                    href={settings.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center"
                  >
                    View Resume
                  </a>
                  <button
                    onClick={removeResume}
                    className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Resume Upload Status */}
                {uploadResumeSuccess && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-2">
                    <CheckCircle className="text-green-600" size={18} />
                    <p className="text-sm text-green-800">Resume uploaded successfully!</p>
                  </div>
                )}
                
                {uploadResumeError && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
                    <AlertCircle className="text-red-600" size={18} />
                    <div>
                      <p className="text-sm font-medium text-red-800">Upload failed</p>
                      <p className="text-xs text-red-700">{uploadResumeError}</p>
                    </div>
                  </div>
                )}
                
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="hidden"
                  id="resume-upload"
                  disabled={isUploadingResume}
                />
                <label
                  htmlFor="resume-upload"
                  className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg transition-colors ${
                    isUploadingResume 
                      ? 'border-blue-300 bg-blue-50 cursor-wait' 
                      : 'border-gray-300 cursor-pointer hover:border-gray-400'
                  }`}
                >
                  {isUploadingResume ? (
                    <div className="flex flex-col items-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-2"></div>
                      <p className="text-sm text-blue-600">Uploading to Supabase Storage...</p>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">
                        Upload Resume<br />
                        <span className="text-xs">PDF, DOC, DOCX</span>
                      </p>
                    </>
                  )}
                </label>
                
                <div className="mt-4 text-xs text-gray-500">
                  <p>Your resume will be stored in Supabase Storage and the URL will be saved in the database.</p>
                  <p className="mt-1">Max file size: 10MB</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Social Media Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-6">Social Media Links</h3>
        <p className="text-sm text-gray-600 mb-6">
          Add your social media profiles. Leave fields empty to hide them from the public site.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Github className="inline w-4 h-4 mr-1" />
              GitHub
            </label>
            <input
              type="url"
              value={settings.socialLinks.github}
              onChange={(e) => handleInputChange('socialLinks.github', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://github.com/yourusername"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Linkedin className="inline w-4 h-4 mr-1" />
              LinkedIn
            </label>
            <input
              type="url"
              value={settings.socialLinks.linkedin}
              onChange={(e) => handleInputChange('socialLinks.linkedin', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://linkedin.com/in/yourusername"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Twitter className="inline w-4 h-4 mr-1" />
              Twitter
            </label>
            <input
              type="url"
              value={settings.socialLinks.twitter}
              onChange={(e) => handleInputChange('socialLinks.twitter', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://twitter.com/yourusername"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Youtube className="inline w-4 h-4 mr-1" />
              YouTube
            </label>
            <input
              type="url"
              value={settings.socialLinks.youtube || ''}
              onChange={(e) => handleInputChange('socialLinks.youtube', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://youtube.com/@yourusername"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Instagram className="inline w-4 h-4 mr-1" />
              Instagram
            </label>
            <input
              type="url"
              value={settings.socialLinks.instagram || ''}
              onChange={(e) => handleInputChange('socialLinks.instagram', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://instagram.com/yourusername"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <svg className="inline w-4 h-4 mr-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
              </svg>
              Medium
            </label>
            <input
              type="url"
              value={settings.socialLinks.medium || ''}
              onChange={(e) => handleInputChange('socialLinks.medium', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://medium.com/@yourusername"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <svg className="inline w-4 h-4 mr-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
              TikTok
            </label>
            <input
              type="url"
              value={settings.socialLinks.tiktok || ''}
              onChange={(e) => handleInputChange('socialLinks.tiktok', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://tiktok.com/@yourusername"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Globe className="inline w-4 h-4 mr-1" />
              Website
            </label>
            <input
              type="url"
              value={settings.socialLinks.website}
              onChange={(e) => handleInputChange('socialLinks.website', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://yourwebsite.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail className="inline w-4 h-4 mr-1" />
              Email
            </label>
            <input
              type="email"
              value={settings.socialLinks.email}
              onChange={(e) => handleInputChange('socialLinks.email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="hello@example.com"
            />
          </div>
        </div>
      </motion.div>

      {/* Contact Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-6">Contact Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail className="inline w-4 h-4 mr-1" />
              Email
            </label>
            <input
              type="email"
              value={settings.contactInfo.email}
              onChange={(e) => handleInputChange('contactInfo.email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="hello@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              type="tel"
              value={settings.contactInfo.phone}
              onChange={(e) => handleInputChange('contactInfo.phone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+1 (555) 123-4567"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              value={settings.contactInfo.location}
              onChange={(e) => handleInputChange('contactInfo.location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="San Francisco, CA"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};