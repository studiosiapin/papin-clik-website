# Personal Portfolio Website with Supabase CMS

A modern, responsive portfolio website built with React, TypeScript, Tailwind CSS, and Supabase for database and authentication.

## Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Performance**: Optimized for fast loading and smooth interactions
- **SEO Friendly**: Built with SEO best practices in mind
- **Supabase Integration**: Custom authentication and database management
- **CMS Admin Panel**: Full content management system for easy updates

## Sections

- **Hero**: Eye-catching introduction with call-to-action
- **About**: Personal story, timeline, and core values
- **Projects**: Showcase of featured work and projects
- **Content**: Blog-style content about music, sports, and life
- **Blog**: Full blog with posts and detailed articles
- **Footer**: Contact information and social links

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **React Router** for navigation
- **Supabase** for database and storage
- **Custom Authentication** using database tables

## Getting Started

### Prerequisites

1. **Node.js** (v18 or higher)
2. **Supabase Account** - Create a free account at [supabase.com](https://supabase.com)

### Setup Instructions

1. **Clone and Install Dependencies**
   ```bash
   git clone <your-repo>
   cd personal-portfolio
   npm install
   ```

2. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com) and create a new project
   - Wait for the project to be fully set up (this can take a few minutes)
   - Go to Project Settings → API to get your credentials

3. **Configure Environment Variables**
   - Copy the `.env` file and update with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Set Up Database Schema**
   - In your Supabase project, go to the SQL Editor
   - Copy and run the contents of `supabase/migrations/001_initial_schema.sql`
   - This will create all necessary tables with proper security policies

5. **Seed Initial Data**
   - In the SQL Editor, copy and run the contents of `supabase/seed.sql`
   - This will create a default admin user and sample content

6. **Configure Storage (Optional)**
   - Go to Storage in your Supabase dashboard
   - Create a new bucket called `portfolio-images`
   - Set it to public for image hosting
   - Configure upload policies as needed

7. **Start Development Server**
   ```bash
   npm run dev
   ```

8. **Access Admin Panel**
   - Navigate to `/login` in your browser
   - Use the default credentials:
     - Email: `admin@example.com`
     - Password: `admin123`

## Database Schema

The application uses the following main tables:

- **users**: Custom authentication and user management
- **projects**: Portfolio projects with categories and metadata
- **content_items**: Content pieces (music, sports, life articles)
- **blog_posts**: Full blog posts with rich content
- **gallery_images**: Image gallery with categorization
- **site_settings**: Site configuration stored as key-value pairs

## Authentication System

This project uses a **custom authentication system** that:

- Stores user credentials in the `users` table
- Generates session tokens for authenticated users
- Uses Row Level Security (RLS) for data protection
- Avoids Supabase's built-in auth for easier future migration

## Content Management

The admin panel provides full CRUD operations for:

- **Site Settings**: Logo, title, social links, contact info
- **About Page**: Personal story, timeline, core values
- **Projects**: Portfolio projects with images and metadata
- **Content**: Articles about music, sports, and life
- **Blog**: Full blog posts with rich text content
- **Gallery**: Image management with categorization

## API Architecture

The application uses two API layers:

- **Admin API** (`/api`): Full CRUD operations for authenticated users
- **Customer-Facing API** (`/cf`): Read-only public data with filtering

## Customization

### Personal Information
Update your information in the admin panel:
- Site Settings: Basic info, social links, contact details
- About Page: Personal story, career timeline, core values

### Content
- Projects: Add your portfolio projects with images and descriptions
- Blog: Write and publish blog posts
- Content: Share articles about your interests

### Styling
- Colors and themes can be customized in `tailwind.config.js`
- Component styles use Tailwind classes for easy modification

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add your environment variables in Vercel's dashboard
3. Deploy automatically on every push

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure environment variables in Netlify's dashboard

## Migration Strategy

Since this project uses custom authentication and avoids Supabase-specific features:

1. **Database**: Standard PostgreSQL - can be migrated to any PostgreSQL provider
2. **Authentication**: Custom implementation - easily portable
3. **Storage**: Uses Supabase Storage but can be replaced with any S3-compatible service
4. **API**: Standard REST API - no vendor lock-in

## Security Features

- Row Level Security (RLS) on all tables
- Custom authentication with session management
- Protected admin routes
- Input validation and sanitization
- CORS configuration for API endpoints

## Performance Features

- Optimized images with lazy loading
- Code splitting with React Router
- Efficient state management
- Minimal bundle size with tree shaking
- Fast development with Vite

## License

This project is open source and available under the MIT License.

## Support

For questions or issues:
1. Check the documentation in the `docs/` folder
2. Review the API documentation in `docs/api-complete.md`
3. Check Supabase documentation for database-related questions
```