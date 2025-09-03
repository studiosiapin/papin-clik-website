import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AdminSidebar } from './admin/AdminSidebar';
import { AdminDashboard } from '../components/admin/AdminDashboard';
import { AdminSiteSettings } from '../components/admin/AdminSiteSettings';
import { AdminAbout } from '../components/admin/AdminAbout';
import { AdminProjects } from '../components/admin/AdminProjects';
import { AdminContent } from '../components/admin/AdminContent';
import { AdminGallery } from '../components/admin/AdminGallery';
import { AdminBlog } from '../components/admin/AdminBlog';

// Admin Interface Template
export const AdminInterface: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />
      <main className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto">
          <div className="max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/site-settings" element={<AdminSiteSettings />} />
              <Route path="/about" element={<AdminAbout />} />
              <Route path="/projects" element={<AdminProjects />} />
              <Route path="/content" element={<AdminContent />} />
              <Route path="/gallery" element={<AdminGallery />} />
              <Route path="/blog" element={<AdminBlog />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
};