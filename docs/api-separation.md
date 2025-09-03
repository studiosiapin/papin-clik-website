# API Separation Documentation

## Overview

The portfolio CMS now has **two separate API paths** for better security and separation of concerns:

- **Admin CMS API**: `/api` - Full CRUD operations for content management
- **Customer-Facing API**: `/cf` - Read-only public data for the website

## API Paths Comparison

### Admin CMS API (`/api`)
- **Purpose**: Content management system operations
- **Access**: Authenticated admin users only
- **Operations**: Full CRUD (Create, Read, Update, Delete)
- **Data**: All data including drafts, private settings, analytics

### Customer-Facing API (`/cf`)
- **Purpose**: Public website data consumption
- **Access**: Public (no authentication required)
- **Operations**: Read-only (GET requests only)
- **Data**: Published content only, filtered for public consumption

## Endpoint Mapping

| Resource | Admin CMS | Customer-Facing | Notes |
|----------|-----------|-----------------|-------|
| Health Check | `/api/health` | `/cf/health` | Different response metadata |
| Projects | `/api/projects` | `/cf/projects` | CF: Published only, no admin fields |
| Content | `/api/content` | `/cf/content` | CF: Published only, no admin fields |
| Site Settings | `/api/site-settings` | `/cf/site-settings` | CF: Public settings only |
| About | `/api/about` | `/cf/about` | CF: Public data only |
| Gallery | `/api/gallery` | ❌ Not exposed | Admin only for now |
| Dashboard | `/api/dashboard` | ❌ Not exposed | Admin only |
| Upload | `/api/upload` | ❌ Not exposed | Admin only |

## Data Filtering Examples

### Projects API Response Differences

**Admin API (`/api/projects`)**:
```json
{
  "id": "1",
  "title": "Project Title",
  "description": "Description",
  "status": "draft",           // ← Admin field
  "featured": true,
  "created_at": "2024-01-20",
  "updated_at": "2024-01-20"   // ← Admin field
}
```

**Customer-Facing API (`/cf/projects`)**:
```json
{
  "id": "1",
  "title": "Project Title", 
  "description": "Description",
  "featured": true,
  "created_at": "2024-01-20"
  // No status, updated_at, or other admin fields
}
```

### Site Settings API Response Differences

**Admin API (`/api/site-settings`)**:
```json
{
  "siteName": "Your Name",
  "resumeUrl": "https://...",     // ← Admin field
  "contactInfo": {
    "email": "hello@example.com",
    "phone": "+1 (555) 123-4567", // ← Admin field
    "location": "San Francisco"
  }
}
```

**Customer-Facing API (`/cf/site-settings`)**:
```json
{
  "siteName": "Your Name",
  "contactInfo": {
    "email": "hello@example.com",
    "location": "San Francisco"
    // No phone number for privacy
  }
  // No resumeUrl or other admin fields
}
```

## Security Benefits

### 1. **Data Isolation**
- CF API never exposes draft content or admin-only fields
- Sensitive information (phone numbers, internal URLs) filtered out
- Admin operations completely separated

### 2. **Access Control**
- CF API is public and read-only
- Admin API requires authentication
- Different rate limiting can be applied

### 3. **Attack Surface Reduction**
- CF API has no write operations
- Reduced risk of data manipulation through public endpoints
- Clear separation of public vs private functionality

## Implementation Status

### ✅ Completed
- [x] Separate API paths (`/api` vs `/cf`)
- [x] CF API read-only implementation
- [x] Data filtering for public consumption
- [x] Health check endpoints for both APIs
- [x] Error handling for unsupported methods

### 🔄 Next Steps (Not Yet Integrated)
- [ ] Update customer-facing components to use `/cf` API
- [ ] Add authentication middleware to `/api` routes
- [ ] Implement rate limiting per API type
- [ ] Add API versioning
- [ ] Add request logging and analytics

## Testing the APIs

### Test CF API (Public)
```bash
# Health check
curl http://localhost:5173/cf/health

# Get published projects
curl http://localhost:5173/cf/projects

# Get published content
curl http://localhost:5173/cf/content

# Get public site settings
curl http://localhost:5173/cf/site-settings

# Get public about data
curl http://localhost:5173/cf/about
```

### Test Admin API (CMS)
```bash
# Health check
curl http://localhost:5173/api/health

# Get all projects (including drafts)
curl http://localhost:5173/api/projects?includeUnpublished=true

# Get all content (including drafts)
curl http://localhost:5173/api/content?includeUnpublished=true
```

## Future Enhancements

### Authentication & Security
- JWT token validation for admin API
- API key authentication for CF API (optional)
- Rate limiting per endpoint type
- Request logging and monitoring

### Performance
- Caching for CF API responses
- CDN integration for static assets
- Response compression
- Pagination for large datasets

### Features
- API versioning (`/cf/v1`, `/api/v1`)
- GraphQL endpoints for complex queries
- Real-time updates via WebSockets
- Search functionality for CF API

## Migration Guide

When ready to integrate the CF API:

1. **Update API client** to use `/cf` for customer-facing data
2. **Keep admin components** using `/api` 
3. **Test both APIs** work independently
4. **Add authentication** to admin API
5. **Monitor performance** and adjust caching