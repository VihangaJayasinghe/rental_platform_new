"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function BottomNav() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuthStore();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  const iconColor = (path: string) =>
    isActive(path) ? "text-primary-base" : "text-text-secondary dark:text-gray-400";

  const labelColor = (path: string) =>
    isActive(path) ? "text-primary-base font-semibold" : "text-text-secondary dark:text-gray-400";

  return (
    <nav className="md:hidden fixed bottom-4 left-4 right-4 bg-white/90 dark:bg-[#1E1E1E]/90 backdrop-blur-xl rounded-full shadow-2xl flex justify-around items-center py-3 z-50 border border-gray-100 dark:border-gray-800">
      {/* Home */}
      <Link href="/" className="flex flex-col items-center gap-0.5 px-3">
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${iconColor("/")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive("/") ? 2.5 : 1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span className={`text-[10px] ${labelColor("/")}`}>Home</span>
      </Link>

      {/* Search */}
      <Link href="/" className="flex flex-col items-center gap-0.5 px-3">
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${iconColor("/search")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className={`text-[10px] ${labelColor("/search")}`}>Search</span>
      </Link>

      {/* Post */}
      <Link href="/post-listing" className="flex flex-col items-center gap-0.5 px-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center -mt-4 shadow-lg ${isActive("/post-listing") ? "bg-primary-hover" : "bg-primary-base"} shadow-red-900/30`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <span className={`text-[10px] mt-0.5 ${labelColor("/post-listing")}`}>Post</span>
      </Link>

      {/* Profile / Login */}
      {isAuthenticated ? (
        <Link href="/dashboard" className="flex flex-col items-center gap-0.5 px-3">
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${iconColor("/dashboard")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive("/dashboard") ? 2.5 : 1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className={`text-[10px] ${labelColor("/dashboard")}`}>Profile</span>
        </Link>
      ) : (
        <Link href="/login" className="flex flex-col items-center gap-0.5 px-3">
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${iconColor("/login")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className={`text-[10px] ${labelColor("/login")}`}>Login</span>
        </Link>
      )}

      {/* Settings */}
      <Link href="/settings" className="flex flex-col items-center gap-0.5 px-3">
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${iconColor("/settings")}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={isActive("/settings") ? 2.5 : 1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className={`text-[10px] ${labelColor("/settings")}`}>Settings</span>
      </Link>
    </nav>
  );
}
