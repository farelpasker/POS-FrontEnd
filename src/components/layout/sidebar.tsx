"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";

type Role = "manager" | "keeper";

type User = {
  id: number;
  name: string;
  email: string;
  roles?: Role[];
};

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [openAccordions, setOpenAccordions] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [userRoles, setUserRoles] = useState<Role[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setUserRoles(parsedUser.roles || []);
      } catch (error) {
        console.error("Failed to parse user data:", error);
      }
    }
  }, []);

  const toggleAccordion = (label: string) => {
    setOpenAccordions((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("token_expiry");
    router.push("/");
  };

  const sidebarMenus = [
    {
      section: "Main Menu",
      items: [
        {
          label: "Overview",
          path: "/dashboard/overview",
          iconBlack: "/assets/images/icons/home-black.svg",
          iconBlue: "/assets/images/icons/home-blue-fill.svg",
          roles: ["manager", "keeper"],
        },
        {
          label: "Products",
          path: "/dashboard/products",
          iconBlack: "/assets/images/icons/bag-black.svg",
          iconBlue: "/assets/images/icons/bag-blue-fill.svg",
          roles: ["manager"],
        },
        {
          label: "Transactions",
          path: "/dashboard/transactions",
          iconBlack: "/assets/images/icons/card-black.svg",
          iconBlue: "/assets/images/icons/card-blue-fill.svg",
          roles: ["keeper"],
        },
        {
          label: "Categories",
          path: "/dashboard/categories",
          iconBlack: "/assets/images/icons/note-2-black.svg",
          iconBlue: "/assets/images/icons/note-2-blue-fill.svg",
          roles: ["manager"],
        },
        {
          label: "Warehouses",
          path: "/dashboard/warehouses",
          iconBlack: "/assets/images/icons/buildings-2-black.svg",
          iconBlue: "/assets/images/icons/buildings-2-blue-fill.svg",
          roles: ["manager"],
        },
        {
          label: "Merchants",
          path: "/dashboard/merchants",
          iconBlack: "/assets/images/icons/shop-black.svg",
          iconBlue: "/assets/images/icons/shop-blue-fill.svg",
          roles: ["manager"],
        },
        {
          label: "My Merchant",
          path: "/dashboard/my-merchant",
          iconBlack: "/assets/images/icons/shop-black.svg",
          iconBlue: "/assets/images/icons/shop-blue-fill.svg",
          roles: ["keeper"],
        },
      ],
    },
    {
      section: "Account Settings",
      items: [
        {
          label: "Roles",
          path: "/dashboard/roles",
          iconBlack: "/assets/images/icons/stickynote-black.svg",
          iconBlue: "/assets/images/icons/stickynote-blue-fill.svg",
          roles: ["manager"],
        },
        {
          label: "Manage Users",
          iconBlack: "/assets/images/icons/user-square-black.svg",
          iconBlue: "/assets/images/icons/user-square-blue.svg",
          roles: ["manager"],
          children: [
            {
              label: "Users List",
              path: "/dashboard/users",
              iconBlack: "/assets/images/icons/profile-2user-black.svg",
              iconBlue: "/assets/images/icons/profile-2user-blue-fill.svg",
              roles: ["manager"],
            },
            {
              label: "Assign Role",
              path: "/dashboard/users/assign-roles",
              iconBlack: "/assets/images/icons/profile-tick-black.svg",
              iconBlue: "/assets/images/icons/profile-tick-blue.svg",
              roles: ["manager"],
            },
          ],
        },
        {
          label: "Settings",
          path: "/dashboard/settings",
          iconBlack: "/assets/images/icons/setting-black.svg",
          iconBlue: "/assets/images/icons/setting-blue.svg",
          roles: ["manager", "keeper"],
        },
      ],
    },
  ];

  return (
    <aside className="relative flex h-auto w-[280px] shrink-0 bg-white border-r border-monday-border">
      <div className="flex flex-col fixed top-0 w-[280px] shrink-0 h-screen pt-[30px] px-4 gap-[30px]">
        <Link href="/dashboard/overview" className="flex items-center">
          <Image
            src="/assets/images/logos/logo.svg"
            alt="logo"
            width={203}
            height={60}
            priority
            className="h-8 w-fit"
          />
        </Link>
        <div className="flex flex-col gap-5 overflow-y-scroll hide-scrollbar h-full overscroll-contain pb-[100px]">
          {sidebarMenus.map((section) => {
            const visibleItems = section.items.filter((item) =>
              item.roles?.some((r) => userRoles.includes(r))
            );

            if (visibleItems.length === 0) return null;

            return (
              <nav key={section.section} className="flex flex-col gap-4">
                {/* Section Title */}
                <p className="font-medium text-monday-gray text-sm">
                  {section.section}
                </p>

                {/* Menu List */}
                <ul className="flex flex-col gap-2">
                  {visibleItems.map((item) => {
                    const isActive = pathname === item.path;
                    const isAccordion = !!item.children;

                    if (isAccordion) {
                      const isOpen = openAccordions.includes(item.label);

                      return (
                        <li key={item.label} className="group flex flex-col">
                          <button
                            type="button"
                            onClick={() => toggleAccordion(item.label)}
                            className="flex items-center w-full min-h-14 gap-2 rounded-2xl px-4 py-[10px] hover:bg-monday-light-gray transition-300"
                          >
                            {/* Icon */}
                            <div className="relative flex size-6 shrink-0">
                              <Image
                                src={item.iconBlack}
                                alt={item.label}
                                width={24}
                                height={24}
                                className={`size-6 absolute transition-300 ${
                                  isOpen ? "opacity-0" : "opacity-100"
                                }`}
                              />
                              <Image
                                src={item.iconBlue}
                                alt={item.label}
                                width={24}
                                height={24}
                                className={`size-6 absolute transition-300 ${
                                  isOpen ? "opacity-100" : "opacity-0"
                                }`}
                              />
                            </div>

                            {/* Label */}
                            <p className="font-medium w-full text-left text-sm">
                              {item.label}
                            </p>

                            {/* Arrow Icon */}
                            <Image
                              src="/assets/images/icons/arrow-circle-up.svg"
                              alt="toggle"
                              width={24}
                              height={24}
                              className={`size-6 transition-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {/* Accordion Content */}
                          {isOpen && (
                            <div className="flex">
                              {/* Branch Line */}
                              <div className="flex w-[56px] shrink-0 justify-end items-start">
                                <Image
                                  src="/assets/images/icons/accordion-branch.svg"
                                  alt="branch"
                                  width={28}
                                  height={24}
                                  className="w-[28px]"
                                />
                              </div>

                              {/* Child Items */}
                              <ul className="flex flex-col gap-1 w-full pb-2">
                                {item.children?.map((child) => {
                                  const isChildActive = pathname === child.path;

                                  return (
                                    <li key={child.label} className="group">
                                      <Link
                                        href={child.path || "#"}
                                        className="flex items-center w-full min-h-14 gap-2 rounded-2xl px-4 py-[10px] hover:bg-monday-light-gray transition-300"
                                      >
                                        {/* Icon with toggle */}
                                        <div className="relative flex size-6 shrink-0">
                                          <Image
                                            src={child.iconBlack}
                                            alt={child.label}
                                            width={24}
                                            height={24}
                                            className={`size-6 absolute transition-300 ${
                                              isChildActive
                                                ? "opacity-0"
                                                : "opacity-100"
                                            }`}
                                          />
                                          <Image
                                            src={child.iconBlue}
                                            alt={child.label}
                                            width={24}
                                            height={24}
                                            className={`size-6 absolute transition-300 ${
                                              isChildActive
                                                ? "opacity-100"
                                                : "opacity-0"
                                            }`}
                                          />
                                        </div>

                                        {/* Label */}
                                        <p
                                          className={`font-medium transition-300 w-full text-sm ${
                                            isChildActive
                                              ? "text-monday-blue"
                                              : ""
                                          }`}
                                        >
                                          {child.label}
                                        </p>

                                        {/* Active Indicator */}
                                        <div
                                          className={`w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden transition-300 ${
                                            isChildActive ? "flex" : ""
                                          }`}
                                        />
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          )}
                        </li>
                      );
                    }

                    // Regular Menu Item
                    return (
                      <li key={item.label} className="group">
                        <Link
                          href={item.path || "#"}
                          className="flex items-center w-full min-h-14 gap-2 rounded-2xl px-4 py-[10px] hover:bg-monday-light-gray transition-300"
                        >
                          {/* Icon with toggle */}
                          <div className="relative flex size-6 shrink-0">
                            <Image
                              src={item.iconBlack}
                              alt={item.label}
                              width={24}
                              height={24}
                              className={`size-6 absolute transition-300 ${
                                isActive ? "opacity-0" : "opacity-100"
                              }`}
                            />
                            <Image
                              src={item.iconBlue}
                              alt={item.label}
                              width={24}
                              height={24}
                              className={`size-6 absolute transition-300 ${
                                isActive ? "opacity-100" : "opacity-0"
                              }`}
                            />
                          </div>

                          {/* Label */}
                          <p
                            className={`font-medium transition-300 w-full text-sm ${
                              isActive ? "text-monday-blue" : ""
                            }`}
                          >
                            {item.label}
                          </p>

                          {/* Active Indicator */}
                          <div
                            className={`w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden transition-300 ${
                              isActive ? "flex" : ""
                            }`}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            );
          })}
        </div>

        {/* Logout Button - Fixed Position */}
        <div className="fixed bottom-0 left-0 w-[280px] px-4 py-4 bg-white border-t border-monday-border">
          <div className="flex flex-col gap-3">
            {/* User Info */}
            {user && (
              <div className="px-2 py-2 rounded-2xl bg-monday-light-gray">
                <p className="font-semibold text-sm truncate">{user.name}</p>
                <p className="text-xs text-monday-gray truncate">{user.email}</p>
              </div>
            )}

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 w-full min-h-12 rounded-2xl bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition-colors"
            >
              <Image
                src="/assets/images/icons/logout-icon.svg"
                alt="logout"
                width={20}
                height={20}
                className="size-5"
              />
              Logout
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

