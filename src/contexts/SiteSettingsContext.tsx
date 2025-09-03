import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '../lib/api';

export interface SiteSettings {
  logoUrl?: string;
  logoGalleryId?: string;
  siteName: string;
  tagline: string;
  slogan: string;
  resumeUrl?: string;
  profileImage?: string;
  profileImageGalleryId?: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
    website: string;
    youtube?: string;
    medium?: string;
    tiktok?: string;
    instagram?: string;
  };
  contactInfo: {
    email: string;
    phone?: string;
    location: string;
  };
}

interface SiteSettingsContextType {
  settings: SiteSettings | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

const SiteSettingsContext = createContext<SiteSettingsContextType | undefined>(undefined);

interface SiteSettingsProviderProps {
  children: ReactNode;
}

export const SiteSettingsProvider: React.FC<SiteSettingsProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 Fetching site settings from CF API (Global Context)...');
      const data = await api.cfGetSiteSettings();
      
      setSettings(data);
      console.log('✅ Loaded site settings globally:', data);
    } catch (err) {
      console.error('❌ Failed to fetch site settings:', err);
      setError(err instanceof Error ? err.message : 'Failed to load site settings');
      
      // Fallback to default settings if API fails
      setSettings({
        siteName: 'Your Name',
        tagline: 'Building Digital Dreams',
        slogan: 'Full-stack developer crafting exceptional digital experiences that blend cutting-edge technology with creative storytelling and human-centered design.',
        profileImage: '/WhatsApp Image 2025-03-29 at 19.42.16.jpeg',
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
        contactInfo: {
          email: 'hello@example.com',
          phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const value: SiteSettingsContextType = {
    settings,
    loading,
    error,
    refetch: fetchSettings
  };

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
};

export const useSiteSettings = (): SiteSettingsContextType => {
  const context = useContext(SiteSettingsContext);
  if (context === undefined) {
    throw new Error('useSiteSettings must be used within a SiteSettingsProvider');
  }
  return context;
};