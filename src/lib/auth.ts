// Authentication utilities - Now uses secure POST endpoint
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  created_at: string;
}

export interface AuthToken {
  token: string;
  user: User;
  expires_at: string;
}

class AuthManager {
  private static instance: AuthManager;
  private currentUser: User | null = null;
  private token: string | null = null;

  static getInstance(): AuthManager {
    if (!AuthManager.instance) {
      AuthManager.instance = new AuthManager();
    }
    return AuthManager.instance;
  }

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    const token = localStorage.getItem('cms_auth_token');
    const userData = localStorage.getItem('cms_user_data');
    
    if (token && userData) {
      try {
        this.token = token;
        this.currentUser = JSON.parse(userData);
      } catch (error) {
        console.error('Failed to parse stored user data:', error);
        this.logout();
      }
    }
  }

  async login(email: string, password: string): Promise<AuthToken> {
    try {
      console.log('🔐 Attempting secure login via POST /api/auth/login...');
      
      // Send POST request to secure login endpoint
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Login failed');
      }

      const authData: AuthToken = await response.json();
      
      this.token = authData.token;
      this.currentUser = authData.user;
      
      localStorage.setItem('cms_auth_token', authData.token);
      localStorage.setItem('cms_user_data', JSON.stringify(authData.user));
      localStorage.setItem('cms_auth_expires', authData.expires_at);
      
      console.log('✅ Secure login successful:', authData.user.email);
      return authData;
    } catch (error) {
      console.error('❌ Secure login error:', error);
      throw error;
    }
  }

  logout() {
    this.token = null;
    this.currentUser = null;
    localStorage.removeItem('cms_auth_token');
    localStorage.removeItem('cms_user_data');
    localStorage.removeItem('cms_auth_expires');
    console.log('🔓 User logged out');
  }

  getToken(): string | null {
    return this.token;
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    if (!this.token || !this.currentUser) {
      return false;
    }

    // Check if token has expired
    const expiresAt = localStorage.getItem('cms_auth_expires');
    if (expiresAt && new Date(expiresAt) < new Date()) {
      console.log('🕐 Session expired, logging out...');
      this.logout();
      return false;
    }

    return true;
  }

  isAdmin(): boolean {
    return this.isAuthenticated() && this.currentUser?.role === 'admin';
  }

  getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  // Method to verify current session with server
  async verifySession(): Promise<boolean> {
    if (!this.token) return false;

    try {
      const response = await fetch('/api/auth/me', {
        headers: this.getAuthHeaders()
      });

      if (!response.ok) {
        console.log('❌ Session verification failed, logging out...');
        this.logout();
        return false;
      }

      const userData = await response.json();
      this.currentUser = userData;
      return true;
    } catch (error) {
      console.error('Session verification error:', error);
      this.logout();
      return false;
    }
  }
}

export const auth = AuthManager.getInstance();