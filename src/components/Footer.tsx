import React from 'react';
import { Heart, Code, Sparkles, Github, Linkedin, Twitter, Mail, Globe, Youtube, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSiteSettings } from '../contexts/SiteSettingsContext';

export const Footer: React.FC = () => {
  const { settings, loading } = useSiteSettings();

  const socialLinks = [
    { 
      icon: Github, 
      href: settings?.socialLinks?.github || '#', 
      label: 'GitHub',
      available: !!settings?.socialLinks?.github
    },
    { 
      icon: Linkedin, 
      href: settings?.socialLinks?.linkedin || '#', 
      label: 'LinkedIn',
      available: !!settings?.socialLinks?.linkedin
    },
    { 
      icon: Twitter, 
      href: settings?.socialLinks?.twitter || '#', 
      label: 'Twitter',
      available: !!settings?.socialLinks?.twitter
    },
    { 
      icon: Youtube, 
      href: settings?.socialLinks?.youtube || '#', 
      label: 'YouTube',
      available: !!settings?.socialLinks?.youtube
    },
    { 
      icon: Instagram, 
      href: settings?.socialLinks?.instagram || '#', 
      label: 'Instagram',
      available: !!settings?.socialLinks?.instagram
    },
    { 
      icon: ({ size, className }: { size?: number; className?: string }) => (
        <svg width={size || 24} height={size || 24} className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
        </svg>
      ), 
      href: settings?.socialLinks?.medium || '#', 
      label: 'Medium',
      available: !!settings?.socialLinks?.medium
    },
    { 
      icon: ({ size, className }: { size?: number; className?: string }) => (
        <svg width={size || 24} height={size || 24} className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      ), 
      href: settings?.socialLinks?.tiktok || '#', 
      label: 'TikTok',
      available: !!settings?.socialLinks?.tiktok
    },
    { 
      icon: Mail, 
      href: settings?.socialLinks?.email ? `mailto:${settings.socialLinks.email}` : '#', 
      label: 'Email',
      available: !!settings?.socialLinks?.email
    },
    { 
      icon: Globe, 
      href: settings?.socialLinks?.website || '#', 
      label: 'Website',
      available: !!settings?.socialLinks?.website
    }
  ].filter(link => link.available);

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white py-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-orange-500/5 to-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                {settings?.logoUrl ? (
                  <img 
                    src={settings.logoUrl} 
                    alt="Logo" 
                    className="w-6 h-6 object-contain"
                  />
                ) : (
                  <Sparkles className="text-white" size={24} />
                )}
              </div>
              <span className="text-2xl font-bold">
                {loading ? 'Loading...' : settings?.siteName || 'Your Name'}
              </span>
            </div>
            <p className="text-white/70 leading-relaxed">
              {loading 
                ? 'Loading description...'
                : (settings?.slogan || 'Creating digital experiences that blend technical excellence with creative storytelling. From code to content, bringing ideas to life.')
              }
            </p>
            
            {/* Contact Info */}
            {!loading && settings?.contactInfo && (
              <div className="space-y-2 text-sm text-white/60">
                {settings.contactInfo.email && (
                  <div className="flex items-center space-x-2">
                    <Mail size={14} />
                    <a 
                      href={`mailto:${settings.contactInfo.email}`}
                      className="hover:text-white transition-colors"
                    >
                      {settings.contactInfo.email}
                    </a>
                  </div>
                )}
                {settings.contactInfo.location && (
                  <div className="flex items-center space-x-2">
                    <Globe size={14} />
                    <span>{settings.contactInfo.location}</span>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Connect Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold mb-4">Let's Connect</h3>
            <p className="text-white/70 mb-4">
              Follow my journey and stay updated with my latest projects and content.
            </p>
            
            {loading ? (
              <div className="flex space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 bg-white/10 rounded-xl animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('mailto:') ? '_self' : '_blank'}
                      rel={social.href.startsWith('mailto:') ? '' : 'noopener noreferrer'}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 group"
                      aria-label={social.label}
                    >
                      <Icon size={20} className="text-white/70 group-hover:text-white transition-colors" />
                    </motion.a>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
        
        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <p className="text-white/60 text-sm">
                © {new Date().getFullYear()} {settings?.siteName || 'Your Name'}. All rights reserved.
              </p>
              <p className="text-white/40 text-xs mt-1">
                {settings?.tagline || 'Creating digital experiences and sharing life\'s journey'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* API Status Indicator - Only show when data is loaded */}
        {!loading && settings && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md rounded-full px-4 py-2 border border-white/10">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/40 text-xs">
                Powered by CF API • Site settings shared globally
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </footer>
  );
};