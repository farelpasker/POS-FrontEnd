import { api, fetchCsrfToken } from "@/lib/api";

type loginPayload = {
  email: string;
  password: string;
};

export async function login(payload: loginPayload) {
  // Step 1: Fetch CSRF token (GET /sanctum/csrf-cookie)
  // This must be done BEFORE login to get XSRF-TOKEN cookie
  // Axios will auto convert XSRF-TOKEN cookie to X-XSRF-TOKEN header
  try {
    await fetchCsrfToken();
    console.log("CSRF token fetched, proceeding with login");
  } catch (error) {
    console.error("Warning: Failed to fetch CSRF token, but continuing", error);
  }

  // Step 2: Login with session/cookie auth (POST /login)
  // Note: baseURL is already /api, so we use /login (not /api/login)
  // Browser will auto include session cookie in subsequent requests
  // Axios will also auto-convert XSRF-TOKEN cookie to X-XSRF-TOKEN header
  const response = await api.post("/login", payload);

  console.log("Login response:", response.data);

  // Laravel Sanctum session-based auth response
  // Response will contain user data, token is managed via session/cookie
  const user = response.data?.data?.user;

  if (!user) {
    console.error("Response structure:", response.data);
    throw new Error("User data not found in response");
  }

  // For session-based auth, token is stored in session cookie
  // We store user data for reference
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(user));
  }

  return { user };
}
