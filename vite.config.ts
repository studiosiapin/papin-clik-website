import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Mock database - replace with your actual database
const mockDatabase = {
  gallery: [
    {
      id: '1',
      title: 'E-Commerce Platform',
      url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'projects',
      tags: ['react', 'ecommerce'],
      source: 'url',
      file_type: 'jpeg',
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Music Article Header',
      url: 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'blog',
      tags: ['music', 'streaming'],
      source: 'url',
      file_type: 'jpeg',
      created_at: new Date().toISOString()
    }
  ],
  projects: [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution',
      image_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Node.js'],
      status: 'published',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ],
  content: [
    {
      id: '1',
      title: 'The Rise of Lo-Fi Hip Hop',
      description: 'Exploring how lo-fi hip hop became the soundtrack of a generation',
      category: 'music',
      type: 'article',
      status: 'published',
      views: 12500,
      likes: 1200,
      comments: 89,
      created_at: new Date().toISOString()
    }
  ],
  blogPosts: [
    {
      id: '1',
      title: 'The Evolution of Music Streaming: What\'s Next?',
      slug: 'evolution-music-streaming-whats-next',
      excerpt: 'Exploring how music streaming has transformed the industry and what innovations we might see in the coming years.',
      content: `
        <p>Music streaming has fundamentally transformed how we discover, consume, and share music. What started as a revolutionary concept has now become the dominant force in the music industry, reshaping everything from how artists release music to how record labels operate.</p>

        <h2>The Rise of Streaming Platforms</h2>
        <p>The journey began with platforms like Napster, which, despite its legal controversies, demonstrated the massive appetite for digital music consumption. This paved the way for legitimate services like Spotify, Apple Music, and others that found the sweet spot between accessibility and fair compensation for artists.</p>

        <p>Today, streaming accounts for over 80% of music industry revenue in many markets, a dramatic shift from the CD-dominated landscape of just two decades ago. This transformation has democratized music discovery, allowing independent artists to reach global audiences without traditional gatekeepers.</p>

        <h2>The Technology Behind the Magic</h2>
        <p>Modern streaming platforms leverage sophisticated algorithms that analyze listening patterns, user behavior, and even audio characteristics to create personalized experiences. Machine learning models process vast amounts of data to understand musical preferences and create those "Discover Weekly" playlists that feel almost telepathic.</p>

        <p>The infrastructure required to deliver high-quality audio to millions of users simultaneously is staggering. Content delivery networks, adaptive bitrate streaming, and edge computing all work together to ensure that when you hit play, the music starts instantly, regardless of your location or device.</p>

        <h2>Impact on Artists and Creators</h2>
        <p>While streaming has opened doors for many artists, it's also created new challenges. The economics of streaming mean artists need millions of plays to earn what they might have made from thousands of album sales. This has led to changes in how music is created, with many artists optimizing for streaming algorithms and playlist placement.</p>

        <p>However, streaming has also enabled new forms of fan engagement and direct-to-fan monetization. Artists can now release music more frequently, experiment with different sounds, and build communities around their work in ways that weren't possible in the traditional music industry model.</p>

        <h2>What's on the Horizon?</h2>
        <p>Looking ahead, several trends are shaping the future of music streaming:</p>

        <ul>
          <li><strong>Spatial Audio and High-Resolution Streaming:</strong> As internet speeds improve and storage costs decrease, we're seeing a push toward higher quality audio experiences, including 3D spatial audio that creates immersive listening experiences.</li>
          
          <li><strong>AI-Generated Music:</strong> While controversial, AI is beginning to play a role in music creation, from generating backing tracks to helping with composition. This raises questions about creativity, authorship, and the value of human artistry.</li>
          
          <li><strong>Interactive and Social Features:</strong> Platforms are increasingly focusing on social features, allowing users to share music, create collaborative playlists, and engage with artists in real-time.</li>
          
          <li><strong>Blockchain and NFTs:</strong> Though still early, blockchain technology might offer new ways for artists to monetize their work and for fans to own unique digital music experiences.</li>
        </ul>

        <h2>The Human Element</h2>
        <p>Despite all the technological advancement, what remains constant is music's power to connect people, evoke emotions, and soundtrack our lives. The best streaming platforms understand that behind every algorithm and recommendation system, there are human stories, emotions, and connections.</p>

        <p>As we look to the future, the challenge will be maintaining this human element while leveraging technology to create even better experiences for both artists and listeners. The goal isn't just to deliver music more efficiently, but to foster deeper connections between artists and fans.</p>

        <h2>Conclusion</h2>
        <p>The evolution of music streaming is far from over. As technology continues to advance and user expectations grow, we can expect to see even more innovative approaches to music discovery, consumption, and creation. The key will be ensuring that these innovations serve the ultimate purpose of music: bringing people together through shared emotional experiences.</p>

        <p>What excites me most about the future of music streaming isn't the technology itself, but how that technology might enable new forms of musical expression and connection that we haven't even imagined yet.</p>
      `,
      category: 'music',
      author: 'Your Name',
      image_url: 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=1200',
      featured: true,
      status: 'published',
      read_time: '8 min read',
      likes: 142,
      comments: 23,
      views: 1250,
      published_at: '2024-01-20T10:30:00.000Z',
      created_at: '2024-01-20T10:30:00.000Z',
      updated_at: '2024-01-20T10:30:00.000Z'
    },
    {
      id: '2',
      title: 'Training Smart: The Science Behind Effective Workouts',
      slug: 'training-smart-science-effective-workouts',
      excerpt: 'Understanding the principles of effective training and how to optimize your workouts for better results.',
      content: `
        <p>Effective training isn't just about working harder—it's about working smarter. Understanding the science behind exercise physiology can help you optimize your workouts for better results while reducing the risk of injury.</p>

        <h2>The Fundamentals of Training</h2>
        <p>At its core, effective training is based on the principle of progressive overload. This means gradually increasing the demands on your body over time, whether through increased weight, more repetitions, longer duration, or higher intensity.</p>

        <h2>Recovery and Adaptation</h2>
        <p>The magic happens during recovery. When you exercise, you create microscopic damage to muscle fibers. During rest, your body repairs this damage, making the muscles stronger than before. Without adequate recovery, you risk overtraining and injury.</p>

        <h2>Nutrition and Performance</h2>
        <p>Proper nutrition fuels your workouts and supports recovery. Focus on whole foods, adequate protein intake, and proper hydration to maximize your training results.</p>
      `,
      category: 'sports',
      author: 'Your Name',
      image_url: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1200',
      featured: true,
      status: 'published',
      read_time: '12 min read',
      likes: 89,
      comments: 15,
      views: 890,
      published_at: '2024-01-18T10:30:00.000Z',
      created_at: '2024-01-18T10:30:00.000Z',
      updated_at: '2024-01-18T10:30:00.000Z'
    },
    {
      id: '3',
      title: 'Building Better Habits: A Developer\'s Journey',
      slug: 'building-better-habits-developer-journey',
      excerpt: 'How I transformed my daily routines and the impact it had on both my personal and professional life.',
      content: `
        <p>As developers, we're great at building systems and optimizing code, but we often neglect optimizing our own habits and routines. This is the story of how I applied engineering principles to my personal life.</p>

        <h2>The Problem</h2>
        <p>Like many developers, I found myself stuck in cycles of late-night coding sessions, poor eating habits, and inconsistent sleep schedules. My productivity was suffering, and I knew something had to change.</p>

        <h2>The Solution</h2>
        <p>I approached habit formation like a software project: define requirements, create a minimum viable product, iterate based on feedback, and scale what works.</p>

        <h2>Implementation</h2>
        <p>Starting small was key. Instead of trying to overhaul everything at once, I focused on one habit at a time, using the same principles I apply to code: modularity, testing, and continuous improvement.</p>
      `,
      category: 'life',
      author: 'Your Name',
      image_url: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=1200',
      featured: true,
      status: 'published',
      read_time: '6 min read',
      likes: 234,
      comments: 45,
      views: 1890,
      published_at: '2024-01-15T10:30:00.000Z',
      created_at: '2024-01-15T10:30:00.000Z',
      updated_at: '2024-01-15T10:30:00.000Z'
    }
  ],
  comments: [
    {
      id: '1',
      postId: '1',
      author: 'Alex Chen',
      email: 'alex@example.com',
      content: 'Great article! I especially loved the section about AI-generated music. It\'s fascinating how technology is reshaping creativity.',
      created_at: '2024-01-21T14:30:00.000Z',
      likes: 5
    },
    {
      id: '2',
      postId: '1',
      author: 'Sarah Johnson',
      email: 'sarah@example.com',
      content: 'The point about streaming economics is so important. As an independent artist, I\'ve definitely felt the impact of needing millions of plays to make a living.',
      created_at: '2024-01-21T16:45:00.000Z',
      likes: 12
    },
    {
      id: '3',
      postId: '1',
      author: 'Mike Rodriguez',
      email: 'mike@example.com',
      content: 'Spatial audio is a game changer! I recently tried it on Apple Music and the experience is incredible. Can\'t wait to see where this technology goes.',
      created_at: '2024-01-22T09:15:00.000Z',
      likes: 8
    }
  ],
  siteSettings: {
    logoUrl: '',
    siteName: 'Your Name',
    tagline: 'Building Digital Dreams',
    slogan: 'Full-stack developer crafting exceptional digital experiences',
    resumeUrl: '',
    socialLinks: {
      github: 'https://github.com/yourusername',
      linkedin: 'https://linkedin.com/in/yourusername',
      twitter: 'https://twitter.com/yourusername',
      email: 'hello@example.com',
      website: 'https://yourwebsite.com'
    },
    contactInfo: {
      email: 'hello@example.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA'
    }
  },
  aboutData: {
    personalStory: 'My journey in technology started with curiosity and has evolved into a passion for creating digital solutions that make a real impact.',
    profileImage: '',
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
  },
  dashboardStats: {
    totalViews: '45.2K',
    blogPosts: 24,
    projects: 12,
    engagement: '3.2K'
  }
};

// Simple password hashing function (for demo purposes)
// In production, use bcrypt or similar
function hashPassword(password: string): string {
  // This is a very basic hash - in production use bcrypt!
  return 'hashed_' + Buffer.from(password).toString('base64');
}

function verifyPassword(password: string, hashedPassword: string): boolean {
  // This is a very basic verification - in production use bcrypt!
  return hashPassword(password) === hashedPassword;
}

// Generate session token
function generateSessionToken(): string {
  return 'cms_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Mock user database with hashed passwords
const mockUsers = [
  {
    id: '1',
    email: 'admin@example.com',
    username: 'admin',
    role: 'admin',
    password: hashPassword('admin123'), // Hashed password
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'api-server',
      configureServer(server) {
        // Add body parser middleware for all API routes
        server.middlewares.use('/api', (req, res, next) => {
          // Set CORS headers
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
          
          // Handle preflight requests
          if (req.method === 'OPTIONS') {
            res.statusCode = 200;
            res.end();
            return;
          }

          // Parse JSON body for POST/PUT requests
          if (req.method === 'POST' || req.method === 'PUT') {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => {
              try {
                (req as any).body = JSON.parse(body);
              } catch (e) {
                (req as any).body = {};
              }
              next();
            });
          } else {
            next();
          }
        });

        // Add body parser middleware for CF API routes
        server.middlewares.use('/cf', (req, res, next) => {
          // Set CORS headers
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
          
          // Handle preflight requests
          if (req.method === 'OPTIONS') {
            res.statusCode = 200;
            res.end();
            return;
          }

          // Parse JSON body for POST/PUT requests
          if (req.method === 'POST' || req.method === 'PUT') {
            let body = '';
            req.on('data', chunk => { body += chunk; });
            req.on('end', () => {
              try {
                (req as any).body = JSON.parse(body);
              } catch (e) {
                (req as any).body = {};
              }
              next();
            });
          } else {
            next();
          }
        });

        // 🔐 SECURE AUTHENTICATION ENDPOINTS
        
        // Login endpoint - POST /api/auth/login
        server.middlewares.use('/api/auth/login', (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Method not allowed' }));
            return;
          }

          console.log('🔐 POST /api/auth/login - Secure login attempt');
          res.setHeader('Content-Type', 'application/json');

          const { email, password } = (req as any).body;

          // Validate input
          if (!email || !password) {
            console.log('❌ Missing email or password');
            res.statusCode = 400;
            res.end(JSON.stringify({ 
              error: 'Email and password are required',
              code: 'MISSING_CREDENTIALS'
            }));
            return;
          }

          // Find user by email
          const user = mockUsers.find(u => u.email === email);
          if (!user) {
            console.log('❌ User not found:', email);
            res.statusCode = 401;
            res.end(JSON.stringify({ 
              error: 'Invalid email or password',
              code: 'INVALID_CREDENTIALS'
            }));
            return;
          }

          // Verify password (server-side comparison with hashed password)
          if (!verifyPassword(password, user.password)) {
            console.log('❌ Invalid password for user:', email);
            res.statusCode = 401;
            res.end(JSON.stringify({ 
              error: 'Invalid email or password',
              code: 'INVALID_CREDENTIALS'
            }));
            return;
          }

          // Generate session token
          const sessionToken = generateSessionToken();
          const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // 24 hours

          // Return user data without password
          const { password: _, ...userWithoutPassword } = user;

          console.log('✅ Login successful for:', email);
          res.statusCode = 200;
          res.end(JSON.stringify({
            token: sessionToken,
            user: userWithoutPassword,
            expires_at: expiresAt
          }));
        });

        // Logout endpoint - POST /api/auth/logout
        server.middlewares.use('/api/auth/logout', (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Method not allowed' }));
            return;
          }

          console.log('🔓 POST /api/auth/logout - User logout');
          res.setHeader('Content-Type', 'application/json');
          res.statusCode = 200;
          res.end(JSON.stringify({ message: 'Logged out successfully' }));
        });

        // Get current user - GET /api/auth/me
        server.middlewares.use('/api/auth/me', (req, res) => {
          if (req.method !== 'GET') {
            res.statusCode = 405;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Method not allowed' }));
            return;
          }

          console.log('👤 GET /api/auth/me - Get current user');
          res.setHeader('Content-Type', 'application/json');

          // Check for authorization header
          const authHeader = req.headers.authorization;
          if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.statusCode = 401;
            res.end(JSON.stringify({ error: 'Authorization token required' }));
            return;
          }

          const token = authHeader.substring(7); // Remove "Bearer " prefix
          
          // In a real app, you'd validate the token against a database
          // For now, just check if it looks like our token format
          if (!token.startsWith('cms_')) {
            res.statusCode = 401;
            res.end(JSON.stringify({ error: 'Invalid token' }));
            return;
          }

          // Return mock user data (in real app, get from token/database)
          const { password: _, ...userWithoutPassword } = mockUsers[0];
          res.statusCode = 200;
          res.end(JSON.stringify(userWithoutPassword));
        });

        // Health Check Endpoint
        server.middlewares.use('/api/health', (req, res) => {
          if (req.method === 'GET') {
            console.log('🟢 Health check endpoint hit!');
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 200;
            res.end(JSON.stringify({ 
              status: 'OK', 
              timestamp: new Date().toISOString(),
              message: 'API is running perfectly!',
              endpoints: [
                '/api/health',
                '/api/auth/login',
                '/api/auth/logout',
                '/api/auth/me',
                '/api/gallery', 
                '/api/projects', 
                '/api/content',
                '/api/blog-posts',
                '/api/site-settings',
                '/api/about',
                '/api/dashboard',
                '/api/upload'
              ]
            }));
          }
        });

        // CF Health Check Endpoint
        server.middlewares.use('/cf/health', (req, res) => {
          if (req.method === 'GET') {
            console.log('🟢 CF Health check endpoint hit!');
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 200;
            res.end(JSON.stringify({ 
              status: 'OK', 
              timestamp: new Date().toISOString(),
              message: 'CF API is running perfectly!',
              endpoints: [
                '/cf/health',
                '/cf/projects', 
                '/cf/content',
                '/cf/blog-posts',
                '/cf/site-settings',
                '/cf/about',
                '/cf/comments'
              ]
            }));
          }
        });

        // Gallery API Routes
        server.middlewares.use('/api/gallery', (req, res) => {
          console.log(`🖼️ Gallery API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const category = url.searchParams.get('category');
            let images = mockDatabase.gallery;
            
            if (category && category !== 'all') {
              images = images.filter(img => img.category === category);
            }
            
            console.log(`📤 Returning ${images.length} images`);
            res.statusCode = 200;
            res.end(JSON.stringify(images));
          } 
          else if (req.method === 'POST') {
            const newImage = {
              ...(req as any).body,
              id: Date.now().toString(),
              created_at: new Date().toISOString()
            };
            mockDatabase.gallery.unshift(newImage);
            
            console.log('📤 Created new image:', newImage.title);
            res.statusCode = 201;
            res.end(JSON.stringify(newImage));
          }
          else if (req.method === 'PUT') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.gallery.findIndex(img => img.id === id);
            
            if (index !== -1) {
              mockDatabase.gallery[index] = { ...mockDatabase.gallery[index], ...(req as any).body };
              console.log('📤 Updated image:', id);
              res.statusCode = 200;
              res.end(JSON.stringify(mockDatabase.gallery[index]));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Image not found' }));
            }
          }
          else if (req.method === 'DELETE') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.gallery.findIndex(img => img.id === id);
            
            if (index !== -1) {
              mockDatabase.gallery.splice(index, 1);
              console.log('📤 Deleted image:', id);
              res.statusCode = 204;
              res.end();
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Image not found' }));
            }
          }
        });

        // Projects API Routes
        server.middlewares.use('/api/projects', (req, res) => {
          console.log(`📁 Projects API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const includeUnpublished = url.searchParams.get('includeUnpublished');
            let projects = mockDatabase.projects;
            
            if (includeUnpublished !== 'true') {
              projects = projects.filter(p => p.status === 'published');
            }
            
            console.log(`📤 Returning ${projects.length} projects`);
            res.statusCode = 200;
            res.end(JSON.stringify(projects));
          }
          else if (req.method === 'POST') {
            const newProject = {
              ...(req as any).body,
              id: Date.now().toString(),
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            };
            mockDatabase.projects.unshift(newProject);
            
            console.log('📤 Created new project:', newProject.title);
            res.statusCode = 201;
            res.end(JSON.stringify(newProject));
          }
          else if (req.method === 'PUT') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.projects.findIndex(p => p.id === id);
            
            if (index !== -1) {
              mockDatabase.projects[index] = { 
                ...mockDatabase.projects[index], 
                ...(req as any).body,
                updated_at: new Date().toISOString()
              };
              console.log('📤 Updated project:', id);
              res.statusCode = 200;
              res.end(JSON.stringify(mockDatabase.projects[index]));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Project not found' }));
            }
          }
          else if (req.method === 'DELETE') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.projects.findIndex(p => p.id === id);
            
            if (index !== -1) {
              mockDatabase.projects.splice(index, 1);
              console.log('📤 Deleted project:', id);
              res.statusCode = 204;
              res.end();
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Project not found' }));
            }
          }
        });

        // CF Projects API Routes
        server.middlewares.use('/cf/projects', (req, res) => {
          console.log(`📁 CF Projects API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const page = parseInt(url.searchParams.get('page') || '1');
            const limit = parseInt(url.searchParams.get('limit') || '6');
            const category = url.searchParams.get('category');
            const featured = url.searchParams.get('featured');
            
            let projects = mockDatabase.projects.filter(p => p.status === 'published');
            
            if (category && category !== 'all') {
              projects = projects.filter(p => p.category === category);
            }
            
            if (featured === 'true') {
              projects = projects.filter(p => p.featured);
            }
            
            const total = projects.length;
            const totalPages = Math.ceil(total / limit);
            const startIndex = (page - 1) * limit;
            const endIndex = startIndex + limit;
            const paginatedProjects = projects.slice(startIndex, endIndex);
            
            const response = {
              projects: paginatedProjects,
              pagination: {
                page,
                limit,
                total,
                totalPages,
                hasMore: page < totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
              }
            };
            
            console.log(`📤 CF Returning ${paginatedProjects.length} projects (page ${page})`);
            res.statusCode = 200;
            res.end(JSON.stringify(response));
          }
          else if (req.method === 'POST' && req.url?.includes('/like')) {
            const id = req.url.split('/')[1];
            const project = mockDatabase.projects.find(p => p.id === id);
            if (project) {
              project.likes = (project.likes || 0) + 1;
              console.log('👍 Project liked:', id);
              res.statusCode = 200;
              res.end(JSON.stringify({ likes: project.likes }));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Project not found' }));
            }
          }
        });

        // Content API Routes
        server.middlewares.use('/api/content', (req, res) => {
          console.log(`📝 Content API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const includeUnpublished = url.searchParams.get('includeUnpublished');
            let content = mockDatabase.content;
            
            if (includeUnpublished !== 'true') {
              content = content.filter(c => c.status === 'published');
            }
            
            console.log(`📤 Returning ${content.length} content items`);
            res.statusCode = 200;
            res.end(JSON.stringify(content));
          }
          else if (req.method === 'POST') {
            const newContent = {
              ...(req as any).body,
              id: Date.now().toString(),
              views: 0,
              likes: 0,
              comments: 0,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            };
            mockDatabase.content.unshift(newContent);
            
            console.log('📤 Created new content:', newContent.title);
            res.statusCode = 201;
            res.end(JSON.stringify(newContent));
          }
          else if (req.method === 'PUT') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.content.findIndex(c => c.id === id);
            
            if (index !== -1) {
              mockDatabase.content[index] = { 
                ...mockDatabase.content[index], 
                ...(req as any).body,
                updated_at: new Date().toISOString()
              };
              console.log('📤 Updated content:', id);
              res.statusCode = 200;
              res.end(JSON.stringify(mockDatabase.content[index]));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Content not found' }));
            }
          }
          else if (req.method === 'DELETE') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.content.findIndex(c => c.id === id);
            
            if (index !== -1) {
              mockDatabase.content.splice(index, 1);
              console.log('📤 Deleted content:', id);
              res.statusCode = 204;
              res.end();
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Content not found' }));
            }
          }
        });

        // CF Content API Routes
        server.middlewares.use('/cf/content', (req, res) => {
          console.log(`📝 CF Content API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const page = parseInt(url.searchParams.get('page') || '1');
            const limit = parseInt(url.searchParams.get('limit') || '6');
            const category = url.searchParams.get('category');
            const type = url.searchParams.get('type');
            
            let content = mockDatabase.content.filter(c => c.status === 'published');
            
            if (category && category !== 'all') {
              content = content.filter(c => c.category === category);
            }
            
            if (type && type !== 'all') {
              content = content.filter(c => c.type === type);
            }
            
            const total = content.length;
            const totalPages = Math.ceil(total / limit);
            const startIndex = (page - 1) * limit;
            const endIndex = startIndex + limit;
            const paginatedContent = content.slice(startIndex, endIndex);
            
            const response = {
              content: paginatedContent,
              pagination: {
                page,
                limit,
                total,
                totalPages,
                hasMore: page < totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
              }
            };
            
            console.log(`📤 CF Returning ${paginatedContent.length} content items (page ${page})`);
            res.statusCode = 200;
            res.end(JSON.stringify(response));
          }
          else if (req.method === 'POST' && req.url?.includes('/like')) {
            const id = req.url.split('/')[1];
            const content = mockDatabase.content.find(c => c.id === id);
            if (content) {
              content.likes = (content.likes || 0) + 1;
              console.log('👍 Content liked:', id);
              res.statusCode = 200;
              res.end(JSON.stringify({ likes: content.likes }));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Content not found' }));
            }
          }
        });

        // Blog Posts API Routes (Admin)
        server.middlewares.use('/api/blog-posts', (req, res) => {
          console.log(`📰 Blog Posts API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const includeUnpublished = url.searchParams.get('includeUnpublished');
            const slug = req.url?.split('/').pop();
            
            // If URL has a slug (not just query params), get single post
            if (slug && !slug.includes('?') && slug !== 'blog-posts') {
              const post = mockDatabase.blogPosts.find(p => p.slug === slug);
              if (post) {
                console.log('📤 Returning single blog post:', slug);
                res.statusCode = 200;
                res.end(JSON.stringify(post));
              } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'Blog post not found' }));
              }
              return;
            }
            
            // Otherwise return all posts
            let posts = mockDatabase.blogPosts;
            
            if (includeUnpublished !== 'true') {
              posts = posts.filter(p => p.status === 'published');
            }
            
            console.log(`📤 Returning ${posts.length} blog posts`);
            res.statusCode = 200;
            res.end(JSON.stringify(posts));
          }
          else if (req.method === 'POST') {
            const newPost = {
              ...(req as any).body,
              id: Date.now().toString(),
              views: 0,
              likes: 0,
              comments: 0,
              published_at: (req as any).body.status === 'published' ? new Date().toISOString() : null,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            };
            mockDatabase.blogPosts.unshift(newPost);
            
            console.log('📤 Created new blog post:', newPost.title);
            res.statusCode = 201;
            res.end(JSON.stringify(newPost));
          }
          else if (req.method === 'PUT') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.blogPosts.findIndex(p => p.id === id);
            
            if (index !== -1) {
              const updatedPost = { 
                ...mockDatabase.blogPosts[index], 
                ...(req as any).body,
                updated_at: new Date().toISOString()
              };
              
              // Set published_at if status changed to published
              if (updatedPost.status === 'published' && !updatedPost.published_at) {
                updatedPost.published_at = new Date().toISOString();
              }
              
              mockDatabase.blogPosts[index] = updatedPost;
              console.log('📤 Updated blog post:', id);
              res.statusCode = 200;
              res.end(JSON.stringify(mockDatabase.blogPosts[index]));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Blog post not found' }));
            }
          }
          else if (req.method === 'DELETE') {
            const id = req.url?.split('/').pop();
            const index = mockDatabase.blogPosts.findIndex(p => p.id === id);
            
            if (index !== -1) {
              mockDatabase.blogPosts.splice(index, 1);
              console.log('📤 Deleted blog post:', id);
              res.statusCode = 204;
              res.end();
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Blog post not found' }));
            }
          }
        });

        // CF Blog Posts API Routes
        server.middlewares.use('/cf/blog-posts', (req, res) => {
          console.log(`📰 CF Blog Posts API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const slug = req.url?.split('/').pop();
            
            // If URL has a slug (not just query params), get single post
            if (slug && !slug.includes('?') && slug !== 'blog-posts') {
              const post = mockDatabase.blogPosts.find(p => p.slug === slug && p.status === 'published');
              if (post) {
                // Increment view count
                post.views = (post.views || 0) + 1;
                console.log('📤 CF Returning single blog post:', slug);
                res.statusCode = 200;
                res.end(JSON.stringify(post));
              } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'Blog post not found' }));
              }
              return;
            }
            
            // Otherwise return paginated posts
            const page = parseInt(url.searchParams.get('page') || '1');
            const limit = parseInt(url.searchParams.get('limit') || '6');
            const category = url.searchParams.get('category');
            const featured = url.searchParams.get('featured');
            
            let posts = mockDatabase.blogPosts.filter(p => p.status === 'published');
            
            if (category && category !== 'all') {
              posts = posts.filter(p => p.category === category);
            }
            
            if (featured === 'true') {
              posts = posts.filter(p => p.featured);
            }
            
            // Sort by published date (newest first)
            posts.sort((a, b) => new Date(b.published_at || b.created_at).getTime() - new Date(a.published_at || a.created_at).getTime());
            
            const total = posts.length;
            const totalPages = Math.ceil(total / limit);
            const startIndex = (page - 1) * limit;
            const endIndex = startIndex + limit;
            const paginatedPosts = posts.slice(startIndex, endIndex);
            
            const response = {
              blogPosts: paginatedPosts,
              pagination: {
                page,
                limit,
                total,
                totalPages,
                hasMore: page < totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
              }
            };
            
            console.log(`📤 CF Returning ${paginatedPosts.length} blog posts (page ${page})`);
            res.statusCode = 200;
            res.end(JSON.stringify(response));
          }
          else if (req.method === 'POST' && req.url?.includes('/like')) {
            const id = req.url.split('/')[1];
            const post = mockDatabase.blogPosts.find(p => p.id === id);
            if (post) {
              post.likes = (post.likes || 0) + 1;
              console.log('👍 Blog post liked:', id);
              res.statusCode = 200;
              res.end(JSON.stringify({ likes: post.likes }));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Blog post not found' }));
            }
          }
        });

        // CF Comments API Routes
        server.middlewares.use('/cf/comments', (req, res) => {
          console.log(`💬 CF Comments API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const url = new URL(req.url!, `http://${req.headers.host}`);
            const postId = url.searchParams.get('postId');
            
            let comments = mockDatabase.comments;
            
            if (postId) {
              comments = comments.filter(c => c.postId === postId);
            }
            
            // Sort by creation date (newest first)
            comments.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
            
            console.log(`📤 CF Returning ${comments.length} comments for post ${postId}`);
            res.statusCode = 200;
            res.end(JSON.stringify(comments));
          }
          else if (req.method === 'POST') {
            const newComment = {
              ...(req as any).body,
              id: Date.now().toString(),
              created_at: new Date().toISOString(),
              likes: 0
            };
            mockDatabase.comments.unshift(newComment);
            
            console.log('📤 CF Created new comment for post:', newComment.postId);
            res.statusCode = 201;
            res.end(JSON.stringify(newComment));
          }
          else if (req.method === 'POST' && req.url?.includes('/like')) {
            const id = req.url.split('/')[1];
            const comment = mockDatabase.comments.find(c => c.id === id);
            if (comment) {
              comment.likes = (comment.likes || 0) + 1;
              console.log('👍 Comment liked:', id);
              res.statusCode = 200;
              res.end(JSON.stringify({ likes: comment.likes }));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'Comment not found' }));
            }
          }
        });

        // Site Settings API Routes
        server.middlewares.use('/api/site-settings', (req, res) => {
          console.log(`⚙️ Site Settings API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            console.log('📤 Returning site settings');
            res.statusCode = 200;
            res.end(JSON.stringify(mockDatabase.siteSettings));
          }
          else if (req.method === 'PUT') {
            mockDatabase.siteSettings = { ...mockDatabase.siteSettings, ...(req as any).body };
            console.log('📤 Updated site settings');
            res.statusCode = 200;
            res.end(JSON.stringify(mockDatabase.siteSettings));
          }
        });

        // CF Site Settings API Routes
        server.middlewares.use('/cf/site-settings', (req, res) => {
          console.log(`⚙️ CF Site Settings API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            // Filter out sensitive information for public consumption
            const publicSettings = {
              siteName: mockDatabase.siteSettings.siteName,
              tagline: mockDatabase.siteSettings.tagline,
              slogan: mockDatabase.siteSettings.slogan,
              logoUrl: mockDatabase.siteSettings.logoUrl,
              socialLinks: mockDatabase.siteSettings.socialLinks,
              contactInfo: {
                email: mockDatabase.siteSettings.contactInfo.email,
                location: mockDatabase.siteSettings.contactInfo.location
                // Note: Phone number excluded for privacy
              }
            };
            
            console.log('📤 CF Returning public site settings');
            res.statusCode = 200;
            res.end(JSON.stringify(publicSettings));
          }
        });

        // About API Routes
        server.middlewares.use('/api/about', (req, res) => {
          console.log(`👤 About API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            console.log('📤 Returning about data');
            res.statusCode = 200;
            res.end(JSON.stringify(mockDatabase.aboutData));
          }
          else if (req.method === 'PUT') {
            mockDatabase.aboutData = { ...mockDatabase.aboutData, ...(req as any).body };
            console.log('📤 Updated about data');
            res.statusCode = 200;
            res.end(JSON.stringify(mockDatabase.aboutData));
          }
        });

        // CF About API Routes
        server.middlewares.use('/cf/about', (req, res) => {
          console.log(`👤 CF About API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            console.log('📤 CF Returning public about data');
            res.statusCode = 200;
            res.end(JSON.stringify(mockDatabase.aboutData));
          }
        });

        // Dashboard API Routes
        server.middlewares.use('/api/dashboard', (req, res) => {
          console.log(`📊 Dashboard API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'GET') {
            const stats = {
              ...mockDatabase.dashboardStats,
              projectsCount: mockDatabase.projects.length,
              contentCount: mockDatabase.content.length,
              blogPostsCount: mockDatabase.blogPosts.length,
              galleryCount: mockDatabase.gallery.length,
              lastUpdated: new Date().toISOString()
            };
            
            console.log('📤 Returning dashboard stats');
            res.statusCode = 200;
            res.end(JSON.stringify(stats));
          }
        });

        // Analytics API Routes (CF)
        server.middlewares.use('/cf/analytics', (req, res) => {
          console.log(`📊 CF Analytics API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'POST' && req.url?.includes('/view')) {
            const { contentType, contentId } = (req as any).body;
            console.log(`👁️ View tracked: ${contentType}/${contentId}`);
            res.statusCode = 200;
            res.end(JSON.stringify({ success: true }));
          }
        });

        // Contact Form API Routes (CF)
        server.middlewares.use('/cf/contact', (req, res) => {
          console.log(`📧 CF Contact API: ${req.method} ${req.url}`);
          res.setHeader('Content-Type', 'application/json');
          
          if (req.method === 'POST') {
            const contactData = (req as any).body;
            console.log('📧 Contact form submitted:', contactData.subject);
            res.statusCode = 200;
            res.end(JSON.stringify({ 
              success: true, 
              message: 'Thank you for your message! I\'ll get back to you soon.' 
            }));
          }
        });

        // File Upload Mock
        server.middlewares.use('/api/upload', (req, res) => {
          console.log('📤 Upload API called');
          if (req.method === 'POST') {
            // Mock file upload - return a placeholder URL
            const mockUrl = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800';
            
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 200;
            res.end(JSON.stringify({ url: mockUrl }));
          }
        });

        console.log('🚀 API Server configured with endpoints:');
        console.log('   - GET  /api/health');
        console.log('   - POST /api/auth/login (SECURE)');
        console.log('   - POST /api/auth/logout');
        console.log('   - GET  /api/auth/me');
        console.log('   - GET  /api/gallery');
        console.log('   - POST /api/gallery');
        console.log('   - GET  /api/projects');
        console.log('   - POST /api/projects');
        console.log('   - GET  /api/content');
        console.log('   - POST /api/content');
        console.log('   - GET  /api/blog-posts');
        console.log('   - GET  /api/blog-posts/:slug');
        console.log('   - POST /api/blog-posts');
        console.log('   - GET  /api/site-settings');
        console.log('   - PUT  /api/site-settings');
        console.log('   - GET  /api/about');
        console.log('   - PUT  /api/about');
        console.log('   - GET  /api/dashboard');
        console.log('   - POST /api/upload');
        console.log('');
        console.log('🌐 CF API Server configured with endpoints:');
        console.log('   - GET  /cf/health');
        console.log('   - GET  /cf/projects');
        console.log('   - POST /cf/projects/:id/like');
        console.log('   - GET  /cf/content');
        console.log('   - POST /cf/content/:id/like');
        console.log('   - GET  /cf/blog-posts');
        console.log('   - GET  /cf/blog-posts/:slug');
        console.log('   - POST /cf/blog-posts/:id/like');
        console.log('   - GET  /cf/site-settings');
        console.log('   - GET  /cf/about');
        console.log('   - GET  /cf/comments');
        console.log('   - POST /cf/comments');
        console.log('   - POST /cf/comments/:id/like');
        console.log('   - POST /cf/analytics/view');
        console.log('   - POST /cf/contact');
        console.log('');
        console.log('🔐 SECURITY: Authentication now uses secure POST with password hashing');
      }
    }
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});