import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Eye, 
  Heart, 
  MessageCircle, 
  TrendingUp, 
  Users,
  FileText,
  FolderOpen,
  Settings,
  User,
  Zap
} from 'lucide-react';
import { api } from '../../lib/api';

export const AdminDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState({
    totalViews: '45.2K',
    blogPosts: 24,
    projects: 12,
    engagement: '3.2K',
    projectsCount: 0,
    contentCount: 0,
    galleryCount: 0,
    lastUpdated: new Date().toISOString()
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiTestResult, setApiTestResult] = useState<string>('');
  
  // ✅ FIXED: Use ref to prevent duplicate calls
  const hasFetched = useRef(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('📊 Fetching dashboard data...');
      const data = await api.getDashboardStats();
      setDashboardData(data);
      setApiTestResult(`✅ Loaded dashboard data from API`);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load dashboard data';
      setError(errorMsg);
      setApiTestResult(`❌ API Error: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const testDashboardAPI = async () => {
    setApiTestResult('Testing Dashboard API...');
    await fetchDashboardData();
  };

  const testAllAPIs = async () => {
    setApiTestResult('Testing All APIs...');
    
    try {
      // Test all API endpoints
      const [health, gallery, projects, content, settings, about, dashboard] = await Promise.all([
        api.healthCheck(),
        api.getGalleryImages(),
        api.getProjects(true),
        api.getContent(true),
        api.getSiteSettings(),
        api.getAboutData(),
        api.getDashboardStats()
      ]);

      setApiTestResult(`✅ All APIs working! Health: ${health.status}, Gallery: ${gallery.length} items, Projects: ${projects.length}, Content: ${content.length}, Settings: OK, About: OK, Dashboard: OK`);
    } catch (error) {
      setApiTestResult(`❌ API Test failed: ${error}`);
    }
  };

  // ✅ FIXED: Prevent duplicate calls with ref
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchDashboardData();
    }
  }, []);

  const stats = [
    {
      name: 'Total Views',
      value: dashboardData.totalViews,
      change: '+12%',
      changeType: 'increase',
      icon: Eye
    },
    {
      name: 'Projects',
      value: dashboardData.projectsCount.toString(),
      change: '+2',
      changeType: 'increase',
      icon: FolderOpen
    },
    {
      name: 'Content Items',
      value: dashboardData.contentCount.toString(),
      change: '+5',
      changeType: 'increase',
      icon: FileText
    },
    {
      name: 'Gallery Images',
      value: dashboardData.galleryCount.toString(),
      change: '+3',
      changeType: 'increase',
      icon: Heart
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'site',
      title: 'Site settings updated',
      description: 'Updated personal information and social links',
      time: '2 hours ago',
      icon: Settings
    },
    {
      id: 2,
      type: 'project',
      title: 'New project added',
      description: 'E-Commerce Platform - Added to portfolio',
      time: '5 hours ago',
      icon: FolderOpen
    },
    {
      id: 3,
      type: 'about',
      title: 'About section updated',
      description: 'Updated core values and timeline',
      time: '1 day ago',
      icon: User
    },
    {
      id: 4,
      type: 'content',
      title: 'New content published',
      description: 'Added new music article to content section',
      time: '2 days ago',
      icon: FileText
    }
  ];

  const quickActions = [
    {
      name: 'Update Site Info',
      description: 'Manage logo, title, and basic settings',
      href: '/admin/site-settings',
      icon: Settings,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Edit About Me',
      description: 'Update personal story and values',
      href: '/admin/about',
      icon: User,
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Add Project',
      description: 'Showcase new work in portfolio',
      href: '/admin/projects',
      icon: FolderOpen,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      name: 'Create Content',
      description: 'Add new blog posts or articles',
      href: '/admin/content',
      icon: FileText,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading dashboard from API...</span>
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
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back! Here's what's happening with your portfolio.
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={testDashboardAPI}
            className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
          >
            <Zap className="h-4 w-4 mr-1" />
            Test API
          </button>
          <button
            onClick={testAllAPIs}
            className="inline-flex items-center px-3 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-sm"
          >
            <BarChart3 className="h-4 w-4 mr-1" />
            Test All APIs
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
            onClick={fetchDashboardData}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Retry
          </button>
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white overflow-hidden shadow-sm rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Icon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                        <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                          stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stat.change}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white shadow-sm rounded-lg"
        >
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="flow-root">
              <ul className="-mb-8">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <li key={activity.id}>
                      <div className="relative pb-8">
                        {index !== recentActivity.length - 1 && (
                          <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" />
                        )}
                        <div className="relative flex space-x-3">
                          <div>
                            <span className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center ring-8 ring-white">
                              <Icon className="h-4 w-4 text-blue-600" />
                            </span>
                          </div>
                          <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                            <div>
                              <p className="text-sm text-gray-900 font-medium">{activity.title}</p>
                              <p className="text-sm text-gray-500">{activity.description}</p>
                            </div>
                            <div className="text-right text-sm whitespace-nowrap text-gray-500">
                              {activity.time}
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white shadow-sm rounded-lg"
        >
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.a
                    key={action.name}
                    href={action.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="group relative p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`flex-shrink-0 p-2 rounded-lg bg-gradient-to-r ${action.color}`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                          {action.name}
                        </h4>
                        <p className="text-sm text-gray-500">{action.description}</p>
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* API Status Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-white shadow-sm rounded-lg p-6"
      >
        <h3 className="text-lg font-medium text-gray-900 mb-4">System Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'API Health', status: 'Operational', color: 'green' },
            { name: 'Database', status: 'Connected', color: 'green' },
            { name: 'File Storage', status: 'Available', color: 'green' },
            { name: 'Last Updated', status: new Date(dashboardData.lastUpdated).toLocaleTimeString(), color: 'blue' }
          ].map((item) => (
            <div key={item.name} className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full bg-${item.color}-500`}></div>
              <div>
                <p className="text-sm font-medium text-gray-900">{item.name}</p>
                <p className="text-xs text-gray-500">{item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};