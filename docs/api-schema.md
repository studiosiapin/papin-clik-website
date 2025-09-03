# Portfolio CMS API Schema Documentation

## Base URL
```
/api
```

## Authentication
Currently using localStorage token-based authentication for admin routes.

---

## 1. Health Check

### GET /health
Check API status and available endpoints.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-20T10:30:00.000Z",
  "message": "API is running perfectly!",
  "endpoints": [
    "/api/health",
    "/api/gallery",
    "/api/projects",
    "/api/content",
    "/api/site-settings",
    "/api/about",
    "/api/dashboard",
    "/api/upload"
  ]
}
```

---

## 2. Gallery API

### GET /gallery
Retrieve gallery images with optional filtering.

**Query Parameters:**
- `category` (optional): Filter by category (`all`, `blog`, `projects`, `content`, `general`, `backgrounds`, `icons`)

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Image Title",
    "description": "Optional description",
    "url": "https://example.com/image.jpg",
    "storage_path": "/uploads/images/filename.jpg",
    "file_size": 250000,
    "file_type": "jpeg",
    "width": 800,
    "height": 600,
    "alt_text": "Alternative text for accessibility",
    "tags": ["tag1", "tag2"],
    "category": "projects",
    "source": "upload", // "upload" or "url"
    "created_at": "2024-01-20T10:30:00.000Z",
    "updated_at": "2024-01-20T10:30:00.000Z"
  }
]
```

### POST /gallery
Create a new gallery image.

**Request Body:**
```json
{
  "title": "Image Title",
  "description": "Optional description",
  "url": "https://example.com/image.jpg",
  "alt_text": "Alternative text",
  "tags": ["tag1", "tag2"],
  "category": "projects",
  "source": "url", // "upload" or "url"
  "file_type": "jpeg",
  "width": 800,
  "height": 600,
  "file_size": 250000
}
```

### PUT /gallery/:id
Update an existing gallery image.

### DELETE /gallery/:id
Delete a gallery image.

---

## 3. Projects API

### GET /projects
Retrieve projects with optional filtering.

**Query Parameters:**
- `includeUnpublished` (boolean): Include draft projects (admin only)

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Project Title",
    "description": "Short description for cards",
    "long_description": "Detailed description for hover/detail views",
    "image_url": "https://example.com/image.jpg",
    "gallery_image_id": "uuid", // Reference to gallery image
    "tags": ["React", "Node.js", "PostgreSQL"],
    "category": "web", // "web", "mobile", "ai"
    "github_url": "https://github.com/user/repo",
    "live_url": "https://project-demo.com",
    "featured": true,
    "status": "published", // "draft" or "published"
    "created_at": "2024-01-20T10:30:00.000Z",
    "updated_at": "2024-01-20T10:30:00.000Z"
  }
]
```

### POST /projects
Create a new project.

**Request Body:**
```json
{
  "title": "Project Title",
  "description": "Short description",
  "long_description": "Detailed description",
  "image_url": "https://example.com/image.jpg",
  "gallery_image_id": "uuid",
  "tags": ["React", "Node.js"],
  "category": "web",
  "github_url": "https://github.com/user/repo",
  "live_url": "https://demo.com",
  "featured": false,
  "status": "draft"
}
```

### PUT /projects/:id
Update an existing project.

### DELETE /projects/:id
Delete a project.

---

## 4. Content API

### GET /content
Retrieve content items (blog posts, articles, etc.).

**Query Parameters:**
- `includeUnpublished` (boolean): Include draft content (admin only)

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Content Title",
    "description": "Content description/excerpt",
    "category": "music", // "music", "sports", "life", "tech"
    "type": "article", // "article", "video", "podcast"
    "image_url": "https://example.com/image.jpg",
    "gallery_image_id": "uuid",
    "status": "published", // "draft" or "published"
    "views": 1250,
    "likes": 89,
    "comments": 23,
    "published_at": "2024-01-20T10:30:00.000Z",
    "created_at": "2024-01-20T10:30:00.000Z",
    "updated_at": "2024-01-20T10:30:00.000Z"
  }
]
```

### POST /content
Create new content.

**Request Body:**
```json
{
  "title": "Content Title",
  "description": "Content description",
  "category": "music",
  "type": "article",
  "image_url": "https://example.com/image.jpg",
  "gallery_image_id": "uuid",
  "status": "draft"
}
```

### PUT /content/:id
Update existing content.

### DELETE /content/:id
Delete content.

---

## 5. Site Settings API

### GET /site-settings
Retrieve site configuration.

**Response:**
```json
{
  "logoUrl": "https://example.com/logo.png",
  "logoGalleryId": "uuid",
  "siteName": "Your Name",
  "tagline": "Building Digital Dreams",
  "slogan": "Full-stack developer crafting exceptional digital experiences",
  "resumeUrl": "https://example.com/resume.pdf",
  "socialLinks": {
    "github": "https://github.com/username",
    "linkedin": "https://linkedin.com/in/username",
    "twitter": "https://twitter.com/username",
    "email": "hello@example.com",
    "website": "https://yourwebsite.com"
  },
  "contactInfo": {
    "email": "hello@example.com",
    "phone": "+1 (555) 123-4567",
    "location": "San Francisco, CA"
  }
}
```

### PUT /site-settings
Update site configuration.

**Request Body:** Same structure as GET response.

---

## 6. About API

### GET /about
Retrieve about page data.

**Response:**
```json
{
  "personalStory": "My journey in technology...",
  "profileImage": "https://example.com/profile.jpg",
  "profileImageGalleryId": "uuid",
  "timeline": [
    {
      "id": 1,
      "year": "2024",
      "title": "Senior Full-Stack Developer",
      "company": "Tech Innovation Co.",
      "description": "Leading development of scalable web applications...",
      "color": "from-blue-500 to-purple-500"
    }
  ],
  "coreValues": [
    {
      "id": 1,
      "title": "Innovation",
      "description": "Pushing boundaries with creative solutions",
      "icon": "Zap",
      "color": "from-yellow-400 to-orange-500"
    }
  ]
}
```

### PUT /about
Update about page data.

**Request Body:** Same structure as GET response.

---

## 7. Dashboard API

### GET /dashboard
Retrieve dashboard statistics.

**Response:**
```json
{
  "totalViews": "45.2K",
  "blogPosts": 24,
  "projects": 12,
  "engagement": "3.2K",
  "projectsCount": 12,
  "contentCount": 24,
  "galleryCount": 156,
  "lastUpdated": "2024-01-20T10:30:00.000Z"
}
```

---

## 8. File Upload API

### POST /upload
Upload files to the server.

**Request:** Multipart form data
- `file`: File to upload
- `folder`: Target folder (optional, defaults to 'general')

**Response:**
```json
{
  "url": "https://example.com/uploads/filename.jpg",
  "filename": "filename.jpg",
  "size": 250000,
  "type": "image/jpeg"
}
```

---

## Error Responses

All endpoints return consistent error responses:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-20T10:30:00.000Z"
}
```

**Common HTTP Status Codes:**
- `200`: Success
- `201`: Created
- `204`: No Content (for DELETE operations)
- `400`: Bad Request
- `401`: Unauthorized
- `404`: Not Found
- `500`: Internal Server Error

---

## Data Relationships

### Gallery ↔ Projects
- Projects can reference gallery images via `gallery_image_id`
- Fallback to `image_url` if no gallery image is set

### Gallery ↔ Content
- Content items can reference gallery images via `gallery_image_id`
- Fallback to `image_url` if no gallery image is set

### Gallery ↔ Site Settings
- Logo can reference gallery image via `logoGalleryId`
- Profile image can reference gallery image via `profileImageGalleryId`

---

## Future Enhancements

### Planned Features:
1. **Blog Posts API**: Full blog system with rich content
2. **Comments API**: User comments on content
3. **Analytics API**: Detailed view/engagement tracking
4. **Tags API**: Centralized tag management
5. **Categories API**: Dynamic category management
6. **User Management**: Multi-user support
7. **File Management**: Advanced file organization
8. **SEO API**: Meta tags and SEO optimization
9. **Newsletter API**: Email subscription management
10. **Contact Form API**: Contact form submissions

### Authentication Enhancements:
- JWT token-based authentication
- Role-based access control
- API rate limiting
- Session management

### Performance Optimizations:
- Pagination for large datasets
- Image optimization and CDN integration
- Caching strategies
- Search functionality