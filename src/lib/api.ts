import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true, // For session/cookie auth
});

// Helper to get cookie value by name
function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
}

// Step 1: Fetch CSRF token from Laravel Sanctum
// Must be called BEFORE login to get XSRF-TOKEN cookie
export async function fetchCsrfToken() {
  try {
    // Try root level /sanctum/csrf-cookie (without /api prefix)
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
    const rootUrl = baseUrl.replace("/api", "");
    
    const response = await axios.get(`${rootUrl}/sanctum/csrf-cookie`, {
      withCredentials: true,
    });
    console.log("CSRF token fetched successfully from root", response.status);
    return true;
  } catch (error) {
    console.error("Failed to fetch CSRF token:", error);
    throw error;
  }
}

// Add Authorization header and XSRF-TOKEN header for authenticated requests
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    // Add Bearer token if available
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add XSRF-TOKEN from cookie to header
    // Axios doesn't auto-convert cookies to headers, must do manually
    const xsrfToken = getCookie("XSRF-TOKEN");
    if (xsrfToken) {
      config.headers["X-XSRF-TOKEN"] = decodeURIComponent(xsrfToken);
      console.log("XSRF-TOKEN header added to request");
    }
  }
  return config;
});

// Log error responses for debugging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 419) {
      console.error("CSRF Token mismatch - Backend response:", error.response?.data);
    }
    return Promise.reject(error);
  }
);
