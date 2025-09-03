import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Download, Sparkles, Music, Zap, Code, Gamepad2, Headphones, Trophy, Activity, Youtube, Instagram } from 'lucide-react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

export default function Hero() {
  const { settings, loading } = useSiteSettings();

  // Debug log to check resume URL
  console.log('🔍 Hero Debug - Resume URL:', settings?.resumeUrl);
  console.log('🔍 Hero Debug - Profile Image:', settings?.profileImage);

  const handleExploreWork = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    if (settings?.resumeUrl) {
      window.open(settings.resumeUrl, '_blank');
    } else {
      console.log('Resume not available - URL:', settings?.resumeUrl);
    }
  };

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
    }
  ].filter(link => link.available);

  const floatingElements = [
    { emoji: '🔐', delay: 0, duration: 3 },
    { emoji: '⚡', delay: 1, duration: 4 },
    { emoji: '🚀', delay: 2, duration: 5 },
    { emoji: '💻', delay: 0.5, duration: 3.5 },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center space-y-12">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-2 border border-white/20">
              <Sparkles className="text-yellow-400" size={16} />
              <span className="text-white/90 font-medium">Available for new projects</span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400">
                {loading ? 'Loading...' : (settings?.tagline || 'Building')}
              </span>
            </h1>
            
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              {loading 
                ? 'Loading description...' 
                : (settings?.slogan || 'Full-stack developer crafting exceptional digital experiences that blend cutting-edge technology with creative storytelling and human-centered design.')
              }
            </p>
          </motion.div>

          {/* Centered Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center"
          >
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-6 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>
              
              {/* Round photo container */}
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 backdrop-blur-sm"
              >
                <img
                  src={settings?.profileImage || "/WhatsApp Image 2025-03-29 at 19.42.16.jpeg"}
                  alt="Profile"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </motion.div>

              {/* Floating elements with colored Lucide icons */}
              {/* Software Engineering - Top Right (Large) */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-6 -right-6 w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Code className="text-blue-600" size={32} />
              </motion.div>

              {/* Tennis/Sports - Bottom Left */}
              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-4 -left-6 w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Activity className="text-green-600" size={24} />
              </motion.div>

              {/* Music/Violin - Left Side */}
              <motion.div
                animate={{ 
                  y: [0, -8, 0],
                  x: [0, 5, 0]
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
                className="absolute top-1/2 -left-8 w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Music className="text-purple-600" size={20} />
              </motion.div>

              {/* Additional Music Icon - Top Left */}
              <motion.div
                animate={{ 
                  y: [0, -12, 0],
                  x: [0, -3, 0],
                  rotate: [0, -3, 0]
                }}
                transition={{ 
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -top-2 -left-12 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Headphones className="text-pink-600" size={18} />
              </motion.div>

              {/* Tennis Trophy - Right Side */}
              <motion.div
                animate={{ 
                  y: [0, 8, 0],
                  x: [0, -4, 0],
                  rotate: [0, 4, 0]
                }}
                transition={{ 
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5
                }}
                className="absolute top-1/3 -right-10 w-18 h-18 bg-white rounded-2xl flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Trophy className="text-orange-600" size={22} />
              </motion.div>

              {/* Additional Tech Icon - Bottom Right */}
              <motion.div
                animate={{ 
                  y: [0, 6, 0],
                  x: [0, 2, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.5
                }}
                className="absolute -bottom-8 -right-2 w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Zap className="text-yellow-600" size={20} />
              </motion.div>

              {/* Small Music Note - Bottom */}
              <motion.div
                animate={{ 
                  y: [0, -6, 0],
                  rotate: [0, -2, 0]
                }}
                transition={{ 
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3
                }}
                className="absolute -bottom-12 left-1/4 w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Music className="text-indigo-600" size={16} />
              </motion.div>

              {/* Additional Tennis Icon - Top Center */}
              <motion.div
                animate={{ 
                  y: [0, -7, 0],
                  rotate: [0, 3, 0]
                }}
                transition={{ 
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.8
                }}
                className="absolute -top-8 left-1/3 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-xl border border-gray-100"
              >
                <Gamepad2 className="text-emerald-600" size={18} />
              </motion.div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExploreWork}
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Explore My Work</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadResume}
              disabled={!settings?.resumeUrl}
              className={`group inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 ${
                !settings?.resumeUrl ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Download className="mr-2 h-5 w-5" />
              <span>{settings?.resumeUrl ? 'Download Resume' : 'Resume Coming Soon'}</span>
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex justify-center space-x-6"
          >
            {loading ? (
              // Loading state
              <div className="flex space-x-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 bg-white/10 rounded-xl animate-pulse"></div>
                ))}
              </div>
            ) : (
              socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? '_self' : '_blank'}
                    rel={social.href.startsWith('mailto:') ? '' : 'noopener noreferrer'}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.a>
                );
              })
            )}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}