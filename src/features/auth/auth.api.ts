import axios from "axios";
import { setAuthToken, setUserData, validateEmail } from "@/lib/auth-utils";

type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  user: {
    id: number;
    name: string;
    email: string;
    [key: string]: any;
  };
  token: string;
};

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  if (!validateEmail(payload.email)) {
    throw new Error("Email format tidak valid");
  }

  if (!payload.password || payload.password.length < 1) {
    throw new Error("Password harus diisi");
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
  const rootUrl = baseUrl.replace("/api", "");

  try {
    await axios.get(`${rootUrl}/sanctum/csrf-cookie`, {
      withCredentials: true,
    });
  } catch (error) {
    console.warn("CSRF token fetch failed, continuing...");
  }

  const csrfToken = getCookie("XSRF-TOKEN");

  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  if (csrfToken) {
    headers["X-XSRF-TOKEN"] = decodeURIComponent(csrfToken);
  }

  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/login`,
      payload,
      {
        withCredentials: true,
        headers,
      },
    );

    const user = response.data?.data?.user;
    const token = response.data?.data?.token;

    if (!user || !token) {
      throw new Error("Respons server tidak valid");
    }

    // Store credentials using secure utility
    if (typeof window !== "undefined") {
      setUserData(user);
      setAuthToken(token); // Token expires in 24 hours by default
    }

    return { user, token };
  } catch (error: any) {
    // Generic error message for security (don't expose internal details)
    const status = error.response?.status;
    const backendMessage = error.response?.data?.message;

    // Map error messages
    if (status === 401) {
      throw new Error("Email atau password salah");
    } else if (status === 422) {
      throw new Error("Data yang dikirim tidak valid");
    } else if (status === 429) {
      throw new Error("Terlalu banyak percobaan login. Coba lagi nanti");
    } else if (status >= 500) {
      throw new Error("Server sedang mengalami gangguan. Coba lagi nanti");
    }

    // For known error messages from backend, show them
    if (backendMessage && status === 401) {
      throw new Error(backendMessage);
    }

    throw new Error("Login gagal. Periksa email dan password Anda");
  }
}

