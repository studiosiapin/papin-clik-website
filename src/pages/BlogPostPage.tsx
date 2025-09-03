import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Heart, MessageCircle, Share2, ArrowLeft, User, Sparkles, Eye } from 'lucide-react';
import { api } from '../lib/api';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState({
    author_name: '',
    author_email: '',
    content: ''
  });
  const [submittingComment, setSubmittingComment] = useState(false);
  const [relatedPosts, setRelatedPosts] = useState<any[]>([]);

  // Load blog post from CF API
  const fetchBlogPost = async () => {
    if (!slug) return;
    
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 Fetching blog post from CF API:', slug);
      const data = await api.cfGetBlogPost(slug);
      
      setPost(data);
      console.log('✅ Loaded blog post:', data);
      
      // Track view
      if (data && data.id) {
        await api.trackView('blog-post', data.id);
      }
      
      // Fetch related posts (same category)
      if (data && data.category) {
        try {
          const response = await api.cfGetBlogPosts({
            category: data.category,
            limit: 2
          });
          
          // Filter out current post
          const related = response.blogPosts?.filter((p: any) => p.slug !== slug) || [];
          setRelatedPosts(related);
        } catch (err) {
          console.error('Failed to fetch related posts:', err);
          // Fallback related posts
          setRelatedPosts([
            {
              id: 2,
              title: 'The Art of Playlist Curation in the Digital Age',
              slug: 'art-playlist-curation-digital-age',
              image: 'https://images.pexels.com/photos/3784424/pexels-photo-3784424.jpeg?auto=compress&cs=tinysrgb&w=400',
              category: data.category
            },
            {
              id: 3,
              title: 'How Social Media Changed Music Discovery',
              slug: 'social-media-changed-music-discovery',
              image: 'https://images.pexels.com/photos/3784465/pexels-photo-3784465.jpeg?auto=compress&cs=tinysrgb&w=400',
              category: data.category
            }
          ]);
        }
      }
    } catch (err) {
      console.error('❌ Failed to fetch blog post:', err);
      setError(err instanceof Error ? err.message : 'Failed to load blog post');
      
      // Fallback to mock data if API fails
      setPost({
        id: 1,
        title: 'The Evolution of Music Streaming: What\'s Next?',
        slug: 'evolution-music-streaming-whats-next',
        excerpt: 'Exploring how music streaming has transformed the industry and what innovations we might see in the coming years.',
        category: 'music',
        author: 'Your Name',
        publishedAt: '2024-01-20',
        readTime: '8 min read',
        image: 'https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg?auto=compress&cs=tinysrgb&w=1200',
        likes: 142,
        comments: 23,
        views: 1250,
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
        `
      });
      
      // Fallback related posts
      setRelatedPosts([
        {
          id: 2,
          title: 'The Art of Playlist Curation in the Digital Age',
          slug: 'art-playlist-curation-digital-age',
          image: 'https://images.pexels.com/photos/3784424/pexels-photo-3784424.jpeg?auto=compress&cs=tinysrgb&w=400',
          category: 'music'
        },
        {
          id: 3,
          title: 'How Social Media Changed Music Discovery',
          slug: 'social-media-changed-music-discovery',
          image: 'https://images.pexels.com/photos/3784465/pexels-photo-3784465.jpeg?auto=compress&cs=tinysrgb&w=400',
          category: 'music'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Load comments
  const fetchComments = async () => {
    if (!post?.id) return;
    
    try {
      const data = await api.cfGetComments('blog-post', post.id);
      setComments(data);
    } catch (err) {
      console.error('❌ Failed to fetch comments:', err);
    }
  };

  // Handle like/unlike
  const handleLike = async () => {
    if (!post?.id) return;
    
    try {
      await api.cfLikeBlogPost(post.id);
      setLiked(!liked);
      setPost((prev: any) => ({
        ...prev,
        likes: liked ? (prev.likes || 0) - 1 : (prev.likes || 0) + 1
      }));
    } catch (err) {
      console.error('❌ Failed to like post:', err);
    }
  };

  // Handle comment submission
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!post?.id || !newComment.author_name || !newComment.content) return;
    
    setSubmittingComment(true);
    try {
      const commentData = {
        content_type: 'blog-post',
        content_id: post.id,
        ...newComment
      };
      
      await api.cfCreateComment(commentData);
      setNewComment({ author_name: '', author_email: '', content: '' });
      
      // Refresh comments
      await fetchComments();
    } catch (err) {
      console.error('❌ Failed to submit comment:', err);
    } finally {
      setSubmittingComment(false);
    }
  };

  useEffect(() => {
    fetchBlogPost();
  }, [slug]);

  useEffect(() => {
    if (post?.id) {
      fetchComments();
    }
  }, [post?.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 pt-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
        <span className="ml-4 text-white/70">Loading blog post...</span>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 pt-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            {error ? 'Error Loading Post' : 'Post Not Found'}
          </h1>
          <p className="text-white/70 mb-6">{error || 'The blog post you\'re looking for doesn\'t exist.'}</p>
          <Link 
            to="/blog" 
            className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <section className="relative py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to Blog</span>
            </Link>
            
            <div className="mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-4 border border-white/20"
              >
                <Sparkles className="text-yellow-400" size={14} />
                <span className="text-white/90 font-medium capitalize">{post.category}</span>
              </motion.div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-white">
              {post.title}
            </h1>
            
            <div className="flex items-center space-x-6 text-white/70 mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={16} />
                <span>{new Date(post.published_at || post.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} />
                <span>{post.read_time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye size={16} />
                <span>{post.views || 0} views</span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative rounded-2xl overflow-hidden mb-12">
              <img
                src={post.image_url || post.image}
                alt={post.title}
                className="w-full h-64 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-16 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Article Content */}
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-3"
            >
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                {/* Custom styled content container */}
                <div className="blog-content">
                  <style jsx>{`
                    .blog-content h1,
                    .blog-content h2,
                    .blog-content h3,
                    .blog-content h4,
                    .blog-content h5,
                    .blog-content h6 {
                      color: white !important;
                      font-weight: bold !important;
                      margin-top: 2rem !important;
                      margin-bottom: 1rem !important;
                    }
                    
                    .blog-content h2 {
                      font-size: 1.5rem !important;
                      margin-top: 3rem !important;
                      margin-bottom: 1.5rem !important;
                    }
                    
                    .blog-content p {
                      color: rgba(255, 255, 255, 0.9) !important;
                      line-height: 1.7 !important;
                      margin-bottom: 1.5rem !important;
                    }
                    
                    .blog-content ul,
                    .blog-content ol {
                      color: rgba(255, 255, 255, 0.9) !important;
                      margin-bottom: 1.5rem !important;
                      padding-left: 1.5rem !important;
                    }
                    
                    .blog-content li {
                      color: rgba(255, 255, 255, 0.9) !important;
                      margin-bottom: 0.5rem !important;
                      line-height: 1.6 !important;
                    }
                    
                    .blog-content strong {
                      color: white !important;
                      font-weight: 600 !important;
                    }
                    
                    .blog-content a {
                      color: #60a5fa !important;
                      text-decoration: underline !important;
                    }
                    
                    .blog-content a:hover {
                      color: #93c5fd !important;
                    }
                    
                    .blog-content blockquote {
                      border-left: 4px solid #60a5fa !important;
                      background: rgba(255, 255, 255, 0.05) !important;
                      padding: 1rem !important;
                      margin: 1.5rem 0 !important;
                      border-radius: 0 0.5rem 0.5rem 0 !important;
                      color: rgba(255, 255, 255, 0.9) !important;
                    }
                    
                    .blog-content code {
                      color: #93c5fd !important;
                      background: rgba(255, 255, 255, 0.1) !important;
                      padding: 0.25rem 0.5rem !important;
                      border-radius: 0.25rem !important;
                      font-size: 0.875rem !important;
                    }
                  `}</style>
                  
                  <div dangerouslySetInnerHTML={{ __html: post.content }} />
                </div>
                
                {/* Social Actions */}
                <div className="mt-12 pt-8 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <button 
                        onClick={handleLike}
                        className={`flex items-center space-x-2 transition-colors ${
                          liked 
                            ? 'text-red-400 hover:text-red-300' 
                            : 'text-white/60 hover:text-red-400'
                        }`}
                      >
                        <Heart 
                          size={20} 
                          fill={liked ? 'currentColor' : 'none'}
                        />
                        <span>{post.likes}</span>
                      </button>
                      <div className="flex items-center space-x-2 text-white/60">
                        <MessageCircle size={20} />
                        <span>{comments.length}</span>
                      </div>
                    </div>
                    <button className="flex items-center space-x-2 text-white/60 hover:text-blue-400 transition-colors">
                      <Share2 size={20} />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Comments Section */}
              <div className="mt-12 bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-6">Comments ({comments.length})</h3>
                
                {/* Comment Form */}
                <form onSubmit={handleCommentSubmit} className="mb-8 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={newComment.author_name}
                      onChange={(e) => setNewComment(prev => ({ ...prev, author_name: e.target.value }))}
                      className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Your email (optional)"
                      value={newComment.author_email}
                      onChange={(e) => setNewComment(prev => ({ ...prev, author_email: e.target.value }))}
                      className="px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Write your comment..."
                    value={newComment.content}
                    onChange={(e) => setNewComment(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                    required
                  />
                  <button
                    type="submit"
                    disabled={submittingComment}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submittingComment ? 'Submitting...' : 'Post Comment'}
                  </button>
                </form>

                {/* Comments List */}
                <div className="space-y-6">
                  {comments.map((comment) => (
                    <div key={comment.id} className="bg-white/5 rounded-lg p-6 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-bold">
                              {comment.author_name && comment.author_name.length > 0 
                                ? comment.author_name.charAt(0).toUpperCase() 
                                : '?'}
                            </span>
                          </div>
                          <div>
                            <p className="text-white font-medium">{comment.author_name || 'Anonymous'}</p>
                            <p className="text-white/60 text-sm">
                              {new Date(comment.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        {comment.status === 'pending' && (
                          <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs">
                            Pending Approval
                          </span>
                        )}
                      </div>
                      <p className="text-white/90 leading-relaxed">{comment.content}</p>
                    </div>
                  ))}
                  
                  {comments.length === 0 && (
                    <div className="text-center py-8">
                      <MessageCircle className="mx-auto h-12 w-12 text-white/40 mb-4" />
                      <p className="text-white/60">No comments yet. Be the first to share your thoughts!</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-1 space-y-8"
            >
              {/* Author Info */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {post.author && post.author.length > 0 
                        ? post.author.charAt(0).toUpperCase() 
                        : '?'}
                    </span>
                  </div>
                  <h3 className="font-bold text-white mb-2">{post.author || 'Anonymous'}</h3>
                  <p className="text-white/70 text-sm">
                    Software engineer passionate about music, sports, and life. 
                    Sharing insights and experiences from the intersection of technology and creativity.
                  </p>
                </div>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <h3 className="font-bold text-white mb-4">Related Posts</h3>
                  <div className="space-y-4">
                    {relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        to={`/blog/${relatedPost.slug}`}
                        className="block group"
                      >
                        <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-200">
                          <img
                            src={relatedPost.image_url || relatedPost.image}
                            alt={relatedPost.title}
                            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                          <div className="p-4">
                            <span className="px-2 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-xs font-medium capitalize">
                              {relatedPost.category}
                            </span>
                            <h4 className="font-semibold text-white mt-2 group-hover:text-blue-400 transition-colors text-sm line-clamp-2">
                              {relatedPost.title}
                            </h4>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        </div>
      </section>

    </div>
  );
};