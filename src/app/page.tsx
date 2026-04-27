"use client";

import { login } from "@/features/auth/auth.api";
import { validateEmail } from "@/lib/auth-utils";
import { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION = 15 * 60 * 1000;
const LOGIN_ATTEMPTS_KEY = "login_attempts";
const LOCKOUT_TIME_KEY = "lockout_time";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTime, setLockoutTime] = useState(0);
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    const storedLockoutTime = localStorage.getItem(LOCKOUT_TIME_KEY);
    if (storedLockoutTime) {
      const lockoutTimestamp = parseInt(storedLockoutTime);
      const now = Date.now();

      if (now < lockoutTimestamp) {
        setIsLocked(true);
        setLockoutTime(Math.ceil((lockoutTimestamp - now) / 1000));
      } else {
        localStorage.removeItem(LOGIN_ATTEMPTS_KEY);
        localStorage.removeItem(LOCKOUT_TIME_KEY);
      }
    }
  }, []);

  // Countdown timer for lockout
  useEffect(() => {
    if (!isLocked || lockoutTime <= 0) return;

    const timer = setInterval(() => {
      setLockoutTime((prev) => {
        if (prev <= 1) {
          setIsLocked(false);
          localStorage.removeItem(LOGIN_ATTEMPTS_KEY);
          localStorage.removeItem(LOCKOUT_TIME_KEY);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isLocked, lockoutTime]);

  function validateEmailInput(value: string) {
    setEmail(value);

    if (!value) {
      setEmailError("");
    } else if (!validateEmail(value)) {
      setEmailError("Format email tidak valid");
    } else {
      setEmailError("");
    }
  }

  function checkLoginAttempts(): boolean {
    const attempts = parseInt(localStorage.getItem(LOGIN_ATTEMPTS_KEY) || "0");

    if (attempts >= MAX_LOGIN_ATTEMPTS) {
      const lockoutTime = Date.now() + LOCKOUT_DURATION;
      localStorage.setItem(LOCKOUT_TIME_KEY, lockoutTime.toString());
      setIsLocked(true);
      setLockoutTime(Math.ceil(LOCKOUT_DURATION / 1000));
      setError(
        `Terlalu banyak percobaan login gagal. Akun dikunci selama 15 menit.`,
      );
      return false;
    }

    return true;
  }

  function incrementLoginAttempts() {
    const attempts = parseInt(localStorage.getItem(LOGIN_ATTEMPTS_KEY) || "0");
    localStorage.setItem(LOGIN_ATTEMPTS_KEY, (attempts + 1).toString());
  }

  function resetLoginAttempts() {
    localStorage.removeItem(LOGIN_ATTEMPTS_KEY);
  }

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Validate input on client
    if (!email || !validateEmail(email)) {
      setEmailError("Email tidak valid");
      return;
    }

    if (!password) {
      setError("Password harus diisi");
      return;
    }

    if (isLocked) {
      setError(`Akun terkunci. Coba lagi dalam ${lockoutTime} detik.`);
      return;
    }

    if (!checkLoginAttempts()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await login({ email, password });
      resetLoginAttempts();

      const roles = response.user?.roles || [];

      if (roles.includes("manager")) {
        router.push("/overviewmanager");
        return;
      } else {
        router.push("/overview");
        return;
      }
    } catch (error: any) {
      incrementLoginAttempts();
      const errorMessage = error.message || "Login gagal. Coba lagi.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex flex-1 h-screen items-center">
      <div className="flex flex-col h-screen overflow-hidden rounded-tr-[32px] pl-[30px] pt-[46px] w-[685px] shrink-0 blue-gradient">
        <p className="font-semibold text-lg text-monday-lime-green-char">
          — Manage Stock and Merchants
        </p>
        <p className="font-extrabold text-[42px] uppercase text-white mt-4 mb-[30px]">
          Optimized Inventory,
          <br />
          Effortless Workflow 🎯{" "}
        </p>
        <div className="flex flex-1 overflow-hidden rounded-tl-[20px] relative">
          <Image
            src="/assets/images/backgrounds/bg-image-1.png"
            className="object-cover object-top-left"
            alt="image"
            fill
          />
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="flex flex-col w-[435px] shrink-0 rounded-3xl gap-10 p-6 bg-white"
        >
          <Image
            src="/assets/images/logos/logo.svg"
            className="mx-auto"
            alt="logo"
            width={203}
            height={60}
          />
          <div className="flex flex-col gap-[30px]">
            <div className="flex flex-col gap-3 text-center">
              <p className="font-semibold text-2xl">Hey🙌🏻, Welcome Back!</p>
              <p className="font-medium text-monday-gray">
                Login to your account to continue!
              </p>
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-3">
                <div className="text-red-600 font-semibold text-lg mt-0.5">
                  !
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-semibold text-red-700">Login Failed</p>
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              </div>
            )}
            <div className="flex flex-col gap-4 w-full">
              <label className="group relative">
                <div className="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border ">
                  <Image
                    src="/assets/images/icons/sms-grey.svg"
                    className="flex shrink-0"
                    alt="icon"
                    width={24}
                    height={24}
                  />
                </div>
                <p className="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-placeholder-shown:top-[36px] group-focus-within:top-[25px] transition-300">
                  Your email address
                </p>
                <input
                  required
                  disabled={isLoading || isLocked}
                  onChange={(e) => validateEmailInput(e.target.value)}
                  type="email"
                  value={email}
                  className={`appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] pl-20 pr-6 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                    emailError
                      ? "border-red-500 focus:border-red-600"
                      : "border-monday-border"
                  }`}
                />
                {emailError && (
                  <p className="text-red-600 text-xs mt-1 ml-2">{emailError}</p>
                )}
              </label>
              <label className="group relative">
                <div className="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border ">
                  <Image
                    src="/assets/images/icons/lock-grey.svg"
                    className="flex shrink-0"
                    alt="icon"
                    width={24}
                    height={24}
                  />
                </div>
                <p className="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-placeholder-shown:top-[36px] group-focus-within:top-[25px] transition-300">
                  Your password
                </p>
                <input
                  id="passwordInput"
                  type="password"
                  required
                  disabled={isLoading || isLocked}
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] border-monday-border pl-20 pr-16 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300 tracking-[0.3em] disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder=""
                />
                <button
                  id="togglePassword"
                  type="button"
                  className="absolute transform -translate-y-1/2 top-1/2 right-6"
                >
                  <Image
                    src="/assets/images/icons/eye-grey.svg"
                    className="flex shrink-0"
                    alt="icon"
                    width={24}
                    height={24}
                  />
                </button>
              </label>
              <p className="font-medium text-sm text-monday-gray">
                Forget Password?{" "}
                <a
                  href="#"
                  className="font-semibold text-monday-blue hover:underline"
                >
                  Reset Password
                </a>
              </p>
            </div>
            <button
              type="submit"
              disabled={isLoading || isLocked}
              className="btn btn-primary w-full font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLocked
                ? `Locked ${lockoutTime}s`
                : isLoading
                  ? "Signing in..."
                  : "Sign In"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
