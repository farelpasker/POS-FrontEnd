"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";

type Role = "manager" | "keeper";

type User = {
  id: number;
  name: string;
  email: string;
  roles?: Role[];
};

export default function UserProfile() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        setUser(parsed);
      } catch (error) {
        console.error("Failed to parse user data:", error);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("token_expiry");
    router.push("/");
  };

  if (!user) {
    return (
      <div className="flex items-center gap-3 h-[92px] bg-white rounded-3xl p-[18px] w-fit animate-pulse">
        <div className="flex rounded-full overflow-hidden size-14 bg-monday-light-gray" />
        <div className="flex flex-col gap-2 min-w-[120px]">
          <div className="h-4 bg-monday-light-gray rounded w-24" />
          <div className="h-3 bg-monday-light-gray rounded w-20" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 h-[92px] bg-white rounded-3xl p-[18px] w-fit shadow-sm border border-monday-border">
      {/* Avatar Placeholder */}
      <div className="flex rounded-full overflow-hidden size-14 bg-monday-blue/10 items-center justify-center shrink-0">
        <Image
          src="/assets/images/icons/user-thin-grey.svg"
          alt="avatar"
          width={24}
          height={24}
          className="size-6"
        />
      </div>

      {/* User Info */}
      <div className="flex flex-col gap-1 min-w-[120px] max-w-[160px] flex-1">
        <p className="font-semibold text-sm truncate">{user.name}</p>
        <div className="flex items-center gap-1 font-medium text-xs text-monday-gray">
          <Image
            src="/assets/images/icons/user-grey.svg"
            alt="role"
            width={14}
            height={14}
            className="size-3.5 shrink-0"
          />
          <span className="truncate">
            {user.roles?.length ? user.roles.join(", ") : "User"}
          </span>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="flex size-10 rounded-full items-center justify-center hover:bg-red-50 transition-colors shrink-0"
        title="Logout"
      >
        <Image
          src="/assets/images/icons/logout-icon.svg"
          alt="logout"
          width={20}
          height={20}
          className="size-5"
        />
      </button>
    </div>
  );
}
