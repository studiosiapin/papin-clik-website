import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { HomePage } from '../pages/HomePage';
import { BlogPage } from '../pages/BlogPage';
import { BlogPostPage } from '../pages/BlogPostPage';
import { Footer } from '../components/Footer';
import { SiteSettingsProvider } from '../contexts/SiteSettingsContext';

// Customer-Facing Template
export const CustomerFacing: React.FC = () => {
  return (
    <SiteSettingsProvider>
      <div className="min-h-screen bg-white">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </SiteSettingsProvider>
  );
};