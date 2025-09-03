/*
  # Seed Data for Portfolio CMS

  This migration adds sample data for the portfolio CMS:
  - Default admin user
  - Sample gallery images
  - Sample projects
  - Sample content items
  - Sample blog posts
  - Site settings with social media links
*/

-- Insert default admin user
-- Note: In production, passwords should be properly hashed
INSERT INTO users (id, email, username, role, password, created_at, updated_at) 
VALUES (
  gen_random_uuid(),
  'admin@example.com',
  'admin',
  'admin',
  'admin123', -- In production, use bcrypt hash
  now(),
  now()
) ON CONFLICT (email) DO NOTHING;

-- Insert sample gallery images first (for foreign key references)
INSERT INTO gallery_images (id, title, description, url, file_type, category, source, tags, created_at, updated_at) VALUES
(
  '550e8400-e29b-41d4-a716-446655440001',
  'E-Commerce Platform Screenshot',
  'Modern e-commerce platform interface',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  'jpeg',
  'projects',
  'url',
  ARRAY['ecommerce', 'web', 'react'],
  now(),
  now()
),
(
  '550e8400-e29b-41d4-a716-446655440002',
  'Music Streaming Interface',
  'Music streaming application design',
  'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=800',
  'jpeg',
  'blog',
  'url',
  ARRAY['music', 'streaming', 'ui'],
  now(),
  now()
),
(
  '550e8400-e29b-41d4-a716-446655440003',
  'Fitness Training Photo',
  'Person doing fitness training',
  'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
  'jpeg',
  'content',
  'url',
  ARRAY['fitness', 'training', 'sports'],
  now(),
  now()
),
(
  '550e8400-e29b-41d4-a716-446655440004',
  'Task Management Dashboard',
  'Modern task management interface',
  'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
  'jpeg',
  'projects',
  'url',
  ARRAY['productivity', 'dashboard', 'vue'],
  now(),
  now()
),
(
  '550e8400-e29b-41d4-a716-446655440005',
  'Analytics Dashboard',
  'Data analytics dashboard view',
  'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
  'jpeg',
  'projects',
  'url',
  ARRAY['analytics', 'dashboard', 'data'],
  now(),
  now()
),
(
  '550e8400-e29b-41d4-a716-446655440006',
  'Profile Picture',
  'Main profile picture for the site',
  '/WhatsApp Image 2025-03-29 at 19.42.16.jpeg',
  'jpeg',
  'general',
  'url',
  ARRAY['profile', 'main'],
  now(),
  now()
),
(
  '550e8400-e29b-41d4-a716-446655440007',
  'About Gallery Image 1',
  'First image for about section gallery',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
  'jpeg',
  'general',
  'url',
  ARRAY['about', 'gallery'],
  now(),
  now()
),
(
  '550e8400-e29b-41d4-a716-446655440008',
  'About Gallery Image 2',
  'Second image for about section gallery',
  'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=600',
  'jpeg',
  'general',
  'url',
  ARRAY['about', 'gallery'],
  now(),
  now()
)
ON CONFLICT (id) DO NOTHING;

-- Insert sample projects with proper conflict handling
DO $$
BEGIN
  -- Only insert if no projects exist yet
  IF NOT EXISTS (SELECT 1 FROM projects LIMIT 1) THEN
    INSERT INTO projects (id, title, description, long_description, image_url, tags, category, github_url, live_url, featured, status, views, likes, gallery_image_id, created_at, updated_at) VALUES
    (
      gen_random_uuid(),
      'E-Commerce Platform',
      'Full-stack e-commerce solution with modern UI and robust backend',
      'A comprehensive e-commerce platform built with React, Node.js, and PostgreSQL. Features include user authentication, product catalog, shopping cart, payment processing, and admin dashboard. The platform is designed for scalability and includes advanced features like real-time inventory management and analytics.',
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      ARRAY['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redux'],
      'web',
      'https://github.com/yourusername/ecommerce-platform',
      'https://ecommerce-demo.vercel.app',
      true,
      'published',
      1250,
      89,
      '550e8400-e29b-41d4-a716-446655440001',
      now(),
      now()
    ),
    (
      gen_random_uuid(),
      'Task Management App',
      'Collaborative task management tool with real-time updates',
      'A modern task management application that helps teams collaborate effectively. Built with Vue.js and Firebase, it features real-time synchronization, drag-and-drop interfaces, team collaboration tools, and detailed analytics. Perfect for agile teams and project management.',
      'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
      ARRAY['Vue.js', 'Firebase', 'Vuex', 'CSS3'],
      'web',
      'https://github.com/yourusername/task-manager',
      'https://taskmanager-demo.netlify.app',
      true,
      'published',
      890,
      67,
      '550e8400-e29b-41d4-a716-446655440004',
      now(),
      now()
    ),
    (
      gen_random_uuid(),
      'Analytics Dashboard',
      'Real-time data visualization and analytics platform',
      'A powerful analytics dashboard that provides real-time insights into business metrics. Built with React and D3.js, it features interactive charts, customizable widgets, and automated reporting. Integrates with multiple data sources and provides actionable insights for decision-making.',
      'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      ARRAY['React', 'D3.js', 'TypeScript', 'Node.js'],
      'web',
      'https://github.com/yourusername/analytics-dashboard',
      'https://analytics-demo.herokuapp.com',
      false,
      'published',
      654,
      45,
      '550e8400-e29b-41d4-a716-446655440005',
      now(),
      now()
    );
  END IF;
END $$;

-- Insert sample content items with proper conflict handling
DO $$
BEGIN
  -- Only insert if no content items exist yet
  IF NOT EXISTS (SELECT 1 FROM content_items LIMIT 1) THEN
    INSERT INTO content_items (id, title, description, category, type, image_url, status, views, likes, comments, gallery_image_id, created_at, updated_at) VALUES
    (
      gen_random_uuid(),
      'The Rise of Lo-Fi Hip Hop',
      'Exploring how lo-fi hip hop became the soundtrack of a generation, from YouTube study playlists to mainstream recognition.',
      'music',
      'article',
      'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=800',
      'published',
      12500,
      1200,
      89,
      '550e8400-e29b-41d4-a716-446655440002',
      now(),
      now()
    ),
    (
      gen_random_uuid(),
      'Training Smart: Recovery and Performance',
      'Understanding the science behind effective recovery and how it impacts athletic performance and daily training.',
      'sports',
      'article',
      'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
      'published',
      8900,
      567,
      45,
      '550e8400-e29b-41d4-a716-446655440003',
      now(),
      now()
    ),
    (
      gen_random_uuid(),
      'Building Better Habits as a Developer',
      'How I transformed my daily routines and the impact it had on both my personal and professional life.',
      'life',
      'article',
      'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800',
      'published',
      6750,
      423,
      67,
      null,
      now(),
      now()
    );
  END IF;
END $$;

-- Insert sample blog posts with proper conflict handling for unique slug constraint
DO $$
BEGIN
  -- Only insert if specific blog posts don't exist yet
  IF NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'evolution-music-streaming-whats-next') THEN
    INSERT INTO blog_posts (id, title, slug, excerpt, content, category, author, image_url, featured, status, read_time, likes, comments, views, published_at, gallery_image_id, created_at, updated_at) VALUES
    (
      gen_random_uuid(),
      'The Evolution of Music Streaming: What''s Next?',
      'evolution-music-streaming-whats-next',
      'Exploring how music streaming has transformed the industry and what innovations we might see in the coming years.',
      '<p>Music streaming has fundamentally transformed how we discover, consume, and share music. What started as a revolutionary concept has now become the dominant force in the music industry, reshaping everything from how artists release music to how record labels operate.</p>

<h2>The Rise of Streaming Platforms</h2>
<p>The journey began with platforms like Napster, which, despite its legal controversies, demonstrated the massive appetite for digital music consumption. This paved the way for legitimate services like Spotify, Apple Music, and others that found the sweet spot between accessibility and fair compensation for artists.</p>

<p>Today, streaming accounts for over 80% of music industry revenue in many markets, a dramatic shift from the CD-dominated landscape of just two decades ago. This transformation has democratized music discovery, allowing independent artists to reach global audiences without traditional gatekeepers.</p>

<h2>The Technology Behind the Magic</h2>
<p>Modern streaming platforms leverage sophisticated algorithms that analyze listening patterns, user behavior, and even audio characteristics to create personalized experiences. Machine learning models process vast amounts of data to understand musical preferences and create those "Discover Weekly" playlists that feel almost telepathic.</p>

<h2>What''s on the Horizon?</h2>
<p>Looking ahead, several trends are shaping the future of music streaming: spatial audio, AI-generated music, interactive features, and blockchain integration. The challenge will be maintaining the human element while leveraging technology to create even better experiences.</p>',
      'music',
      'Your Name',
      'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=1200',
      true,
      'published',
      '8 min read',
      142,
      23,
      1250,
      now(),
      '550e8400-e29b-41d4-a716-446655440002',
      now(),
      now()
    );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'training-smart-science-effective-workouts') THEN
    INSERT INTO blog_posts (id, title, slug, excerpt, content, category, author, image_url, featured, status, read_time, likes, comments, views, published_at, gallery_image_id, created_at, updated_at) VALUES
    (
      gen_random_uuid(),
      'Training Smart: The Science Behind Effective Workouts',
      'training-smart-science-effective-workouts',
      'Understanding the principles of effective training and how to optimize your workouts for better results.',
      '<p>Effective training isn''t just about working harder—it''s about working smarter. Understanding the science behind exercise physiology can help you optimize your workouts for better results while reducing the risk of injury.</p>

<h2>The Fundamentals of Training</h2>
<p>At its core, effective training is based on the principle of progressive overload. This means gradually increasing the demands on your body over time, whether through increased weight, more repetitions, longer duration, or higher intensity.</p>

<h2>Recovery and Adaptation</h2>
<p>The magic happens during recovery. When you exercise, you create microscopic damage to muscle fibers. During rest, your body repairs this damage, making the muscles stronger than before. Without adequate recovery, you risk overtraining and injury.</p>

<h2>Nutrition and Performance</h2>
<p>Proper nutrition fuels your workouts and supports recovery. Focus on whole foods, adequate protein intake, and proper hydration to maximize your training results.</p>',
      'sports',
      'Your Name',
      'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1200',
      true,
      'published',
      '12 min read',
      89,
      15,
      890,
      now(),
      '550e8400-e29b-41d4-a716-446655440003',
      now(),
      now()
    );
  END IF;
END $$;

-- Update site settings with profile picture, about gallery, and expanded social links
INSERT INTO site_settings (key, value, updated_at) VALUES
(
  'general',
  '{
    "siteName": "Your Name",
    "tagline": "Building Digital Dreams",
    "slogan": "Full-stack developer crafting exceptional digital experiences that blend cutting-edge technology with creative storytelling and human-centered design.",
    "logoUrl": "",
    "resumeUrl": "",
    "profileImage": "/WhatsApp Image 2025-03-29 at 19.42.16.jpeg",
    "profileImageGalleryId": "550e8400-e29b-41d4-a716-446655440006"
  }',
  now()
),
(
  'social_links',
  '{
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername",
    "twitter": "https://twitter.com/yourusername",
    "email": "hello@example.com",
    "website": "https://yourwebsite.com",
    "youtube": "",
    "medium": "",
    "tiktok": "",
    "instagram": ""
  }',
  now()
),
(
  'contact_info',
  '{
    "email": "hello@example.com",
    "phone": "+1 (555) 123-4567",
    "location": "San Francisco, CA"
  }',
  now()
),
(
  'about_data',
  '{
    "personalStory": "My journey in technology started with curiosity and has evolved into a passion for creating digital solutions that make a real impact. I specialize in full-stack development with a focus on user experience and scalable architecture.",
    "aboutGalleryImages": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440007",
        "url": "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
        "title": "About Gallery Image 1"
      },
      {
        "id": "550e8400-e29b-41d4-a716-446655440008",
        "url": "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=600",
        "title": "About Gallery Image 2"
      }
    ],
    "timeline": [
      {
        "id": 1,
        "year": "2024",
        "title": "Senior Full-Stack Developer",
        "company": "Tech Innovation Co.",
        "description": "Leading development of scalable web applications and mentoring junior developers.",
        "color": "from-blue-500 to-purple-500"
      },
      {
        "id": 2,
        "year": "2023",
        "title": "Content Creator & Developer",
        "company": "Freelance",
        "description": "Building digital products while creating educational content about technology and lifestyle.",
        "color": "from-purple-500 to-pink-500"
      },
      {
        "id": 3,
        "year": "2022",
        "title": "Frontend Developer",
        "company": "Digital Agency",
        "description": "Specialized in React development and user experience optimization.",
        "color": "from-emerald-500 to-teal-500"
      }
    ],
    "coreValues": [
      {
        "id": 1,
        "title": "Innovation",
        "description": "Pushing boundaries with creative solutions",
        "icon": "Zap",
        "color": "from-yellow-400 to-orange-500"
      },
      {
        "id": 2,
        "title": "Purpose",
        "description": "Building things that matter and make impact",
        "icon": "Target",
        "color": "from-blue-500 to-cyan-500"
      },
      {
        "id": 3,
        "title": "Curiosity",
        "description": "Always asking \"what if?\" and \"why not?\"",
        "icon": "Lightbulb",
        "color": "from-purple-500 to-pink-500"
      },
      {
        "id": 4,
        "title": "Growth",
        "description": "Constantly evolving and improving",
        "icon": "Rocket",
        "color": "from-emerald-500 to-teal-500"
      }
    ]
  }',
  now()
) 
ON CONFLICT (key) DO UPDATE SET 
  value = EXCLUDED.value,
  updated_at = EXCLUDED.updated_at;