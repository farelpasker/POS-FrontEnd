"use client";

import { login } from "@/features/auth/auth.api";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await login({ email, password });
      // Session-based auth: token is stored in session cookie, not localStorage
      // Just save user data for reference if needed
      if (response.user) {
        localStorage.setItem("user", JSON.stringify(response.user));
      }
      router.push("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed.");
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
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  value={email}
                  className="appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] border-monday-border pl-20 pr-6 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300"
                  placeholder="email address"
                />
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
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] border-monday-border pl-20 pr-16 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300 tracking-[0.3em]"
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
            <button type="submit" className="btn btn-primary w-full font-bold">
              Sign In
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
