// CSRF token utilities for Django integration

let csrfToken: string | null = null;

// Get CSRF token from cookie
export const getCSRFToken = (): string | null => {
  if (csrfToken) return csrfToken;
  
  const name = 'csrftoken';
  const cookies = document.cookie.split(';');
  
  for (let cookie of cookies) {
    const [cookieName, cookieValue] = cookie.trim().split('=');
    if (cookieName === name) {
      csrfToken = decodeURIComponent(cookieValue);
      return csrfToken;
    }
  }
  
  return null;
};

// Fetch CSRF token from Django
export const fetchCSRFToken = async (): Promise<string | null> => {
  try {
    const response = await fetch('/api/auth/csrf/', {
      credentials: 'include',
    });
    
    if (response.ok) {
      const data = await response.json();
      csrfToken = data.csrfToken;
      return csrfToken;
    }
  } catch (error) {
    console.error('Failed to fetch CSRF token:', error);
  }
  
  return null;
};

// Create headers with CSRF token
export const createAuthHeaders = (additionalHeaders: Record<string, string> = {}): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...additionalHeaders,
  };
  
  const token = getCSRFToken();
  if (token) {
    headers['X-CSRFToken'] = token;
  }
  
  return headers;
};

// Initialize CSRF token on app load
export const initializeCSRF = async (): Promise<void> => {
  // Try to get from cookie first
  const cookieToken = getCSRFToken();
  if (!cookieToken) {
    // Try to fetch from server if not in cookie, but don't fail if server isn't ready
    try {
      await fetchCSRFToken();
    } catch (error) {
      // Silently fail - CSRF will be handled when needed
      console.debug('CSRF token fetch failed, will retry when needed');
    }
  }
};