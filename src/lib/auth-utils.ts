
const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user";
const TOKEN_EXPIRY_KEY = "token_expiry";

export function setAuthToken(token: string, expiresIn?: number) {
  try {
    localStorage.setItem(TOKEN_KEY, token);

    const expiryTime = expiresIn
      ? Date.now() + expiresIn * 1000
      : Date.now() + 24 * 60 * 60 * 1000;

    localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString());
  } catch (error) {
    console.error("Failed to store token:", error);
  }
}

export function getAuthToken(): string | null {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);

    if (!token || !expiry) return null;

    if (Date.now() > parseInt(expiry)) {
      clearAuthData();
      return null;
    }

    return token;
  } catch (error) {
    console.error("Failed to get token:", error);
    return null;
  }
}

/**
 * Store user data
 */
export function setUserData(user: any) {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error("Failed to store user data:", error);
  }
}

/**
 * Get stored user data
 */
export function getUserData() {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Failed to get user data:", error);
    return null;
  }
}

/**
 * Clear all auth data
 */
export function clearAuthData() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
  } catch (error) {
    console.error("Failed to clear auth data:", error);
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Password minimal 8 karakter");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Password harus mengandung huruf besar");
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Password harus mengandung huruf kecil");
  }

  if (!/[0-9]/.test(password)) {
    errors.push("Password harus mengandung angka");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
