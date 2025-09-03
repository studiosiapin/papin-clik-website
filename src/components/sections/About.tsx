import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, Zap, Target, Lightbulb, Rocket, Code, Palette, Coffee, Users, Loader, X, Expand } from 'lucide-react';
import { api } from '../../lib/api';

export const About: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const [aboutData, setAboutData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<{ url: string; title?: string } | null>(null);

  // Load about data from CF API
  const fetchAboutData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 Fetching about data from CF API...');
      const data = await api.cfGetAboutData();
      
      setAboutData(data);
      console.log('✅ Loaded about data:', data);
    } catch (err) {
      console.error('❌ Failed to fetch about data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load about data');
      
      // Fallback to default data if API fails
      setAboutData({
        personalStory: 'My journey in technology started with curiosity and has evolved into a passion for creating digital solutions that make a real impact.',
        aboutGalleryImages: [],
        timeline: [
          {
            id: 1,
            year: '2024',
            title: 'Senior Full-Stack Developer',
            company: 'Tech Innovation Co.',
            description: 'Leading development of scalable web applications and mentoring junior developers.',
            color: 'from-blue-500 to-purple-500'
          }
        ],
        coreValues: [
          {
            id: 1,
            title: 'Innovation',
            description: 'Pushing boundaries with creative solutions',
            icon: 'Zap',
            color: 'from-yellow-400 to-orange-500'
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle gallery image click
  const handleGalleryImageClick = (image: { url: string; title?: string }) => {
    setSelectedGalleryImage(image);
    setIsGalleryModalOpen(true);
  };

  // Close gallery modal
  const closeGalleryModal = () => {
    setIsGalleryModalOpen(false);
    setSelectedGalleryImage(null);
  };

  // Load about data on component mount
  useEffect(() => {
    fetchAboutData();
  }, []);

  // Icon mapping for core values
  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: any } = {
      Zap,
      Target,
      Lightbulb,
      Rocket,
      Code,
      Palette,
      Coffee,
      Users,
      Heart
    };
    return icons[iconName] || Zap;
  };

  const interests = [
    {
      icon: Code,
      title: 'Software Engineering',
      description: 'Building scalable applications with modern technologies',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Palette,
      title: 'Content Creation',
      description: 'Sharing insights about music, sports, and life',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Coffee,
      title: 'Continuous Learning',
      description: 'Always exploring new technologies and trends',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Users,
      title: 'Community Building',
      description: 'Connecting with people who share similar passions',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50'
    }
  ];

  return (
    <section id="about" className="py-32 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          style={{ y }}
          className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 30]) }}
          className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-2 mb-6 border border-white/20"
          >
            <Heart className="text-blue-400" size={16} />
            <span className="text-white/90 font-medium">About Me</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="text-white">Passionate</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
              Creator & Developer
            </span>
          </h2>
          
          <p className="text-xl text-white/70 max-w-4xl mx-auto leading-relaxed">
            I'm a passionate software engineer who believes in the power of technology to create meaningful experiences. 
            When I'm not coding, you'll find me creating content, exploring music, staying active, or sharing life insights.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
            <span className="ml-4 text-white/70">Loading about data...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 border border-red-500/30 rounded-xl p-6 text-center mb-8"
          >
            <p className="text-red-200 mb-4">Failed to load about data: {error}</p>
            <button
              onClick={fetchAboutData}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* Content */}
        {!loading && aboutData && (
          <>
            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
              {/* Personal Story - Large Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="lg:col-span-8 bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 group"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                    <Heart className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">My Journey</h3>
                </div>
                
                <div className="space-y-6 text-white/80 leading-relaxed">
                  <p>{aboutData.personalStory}</p>
                  <p>
                    Beyond coding, I'm deeply invested in content creation. I share my thoughts on music trends, 
                    fitness journeys, and life lessons learned along the way. This diverse perspective helps me 
                    bring creativity and authenticity to every project I work on.
                  </p>
                  <p>
                    I believe the best solutions come from understanding people—their needs, their stories, 
                    and their dreams. That's why I'm always learning, always listening, and always creating.
                  </p>
                </div>

                {/* About Gallery Images */}
                {aboutData.aboutGalleryImages && aboutData.aboutGalleryImages.length > 0 && (
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-white mb-4">Gallery</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {aboutData.aboutGalleryImages.map((image: any, index: number) => (
                        <motion.div
                          key={index}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleGalleryImageClick(image)}
                          className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                        >
                          <img
                            src={image.url}
                            alt={image.title || `Gallery image ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                              <Expand className="text-gray-900" size={16} />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Interests Grid */}
              <div className="lg:col-span-4 grid grid-cols-2 gap-4">
                {interests.map((interest, index) => {
                  const Icon = interest.icon;
                  return (
                    <motion.div
                      key={interest.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
                    >
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${interest.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="text-white" size={20} />
                      </div>
                      <h4 className="text-white font-semibold mb-2 text-sm">{interest.title}</h4>
                      <p className="text-white/60 text-xs leading-relaxed">{interest.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Timeline Section */}
            {aboutData.timeline && aboutData.timeline.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 mb-20"
              >
                <div className="text-center mb-12">
                  <h3 className="text-3xl font-bold text-white mb-4">Career Timeline</h3>
                  <p className="text-white/70 max-w-2xl mx-auto">
                    My professional journey through the world of technology and innovation.
                  </p>
                </div>
                
                <div className="relative">
                  {/* Timeline Line - Modified to start from first circle */}
                  <div className="absolute left-8 top-[32px] bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-orange-500"></div>
                  
                  <div className="space-y-12">
                    {aboutData.timeline.map((item: any, index: number) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="relative flex items-start space-x-8"
                      >
                        {/* Year Badge */}
                        <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center text-white font-bold shadow-lg`}>
                          {item.year}
                        </div>
                        
                        {/* Content Card */}
                        <motion.div
                          whileHover={{ x: 10 }}
                          className="flex-1 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300"
                        >
                          <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
                          <p className="text-blue-400 font-medium mb-3">{item.company}</p>
                          <p className="text-white/70 leading-relaxed">{item.description}</p>
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Core Values - Horizontal Cards */}
            {aboutData.coreValues && aboutData.coreValues.length > 0 && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center mb-12"
                >
                  <h3 className="text-3xl font-bold text-white mb-4">Core Values</h3>
                  <p className="text-white/70 max-w-2xl mx-auto">
                    The principles that guide my work and drive my passion for creating meaningful digital experiences.
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {aboutData.coreValues.map((value: any, index: number) => {
                    const Icon = getIconComponent(value.icon);
                    return (
                      <motion.div
                        key={value.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10, scale: 1.02 }}
                        className="group relative"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-r ${value.color} rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                        <div className="relative bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 text-center">
                          <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${value.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                            <Icon className="text-white" size={28} />
                          </div>
                          <h4 className="text-xl font-bold text-white mb-3">{value.title}</h4>
                          <p className="text-white/70 leading-relaxed">{value.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </>
            )}

          </>
        )}
      </div>

      {/* Gallery Modal */}
      {isGalleryModalOpen && selectedGalleryImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative max-w-4xl max-h-[90vh] mx-4"
          >
            <button
              onClick={closeGalleryModal}
              className="absolute -top-12 right-0 p-2 text-white hover:text-gray-300 transition-colors"
            >
              <X size={24} />
            </button>
            <img
              src={selectedGalleryImage.url}
              alt={selectedGalleryImage.title || 'Gallery image'}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            {selectedGalleryImage.title && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm text-white p-4 rounded-b-lg">
                <p className="text-center font-medium">{selectedGalleryImage.title}</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
};