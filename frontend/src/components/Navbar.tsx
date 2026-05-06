"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, isAuthenticated, clearAuth } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api("/auth/logout", { method: "POST" });
      clearAuth();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="hidden md:block sticky top-0 z-50 bg-bg-surface/80 dark:bg-[#1E1E1E]/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-primary-base rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-red-900/20 group-hover:scale-105 transition-transform">
              P
            </div>
            <span className="text-text-primary dark:text-[#F9FAFB] font-bold text-xl tracking-tight">
              PeerRent
            </span>
          </Link>

          {/* Center: Search (decorative on desktop nav, functional on homepage) */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="w-full relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search items to rent..."
                className="w-full bg-bg-background dark:bg-[#121212] rounded-full pl-12 pr-5 py-2.5 text-sm text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0"
                readOnly
                onClick={() => router.push("/")}
              />
            </div>
          </div>

          {/* Right: User Controls */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  href="/"
                  className="text-text-secondary hover:text-text-primary dark:hover:text-white px-3 py-2 text-sm font-medium transition-colors"
                >
                  Browse
                </Link>
                <Link
                  href="/post-listing"
                  className="bg-primary-base hover:bg-primary-hover text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-red-900/20 active:scale-95 transition-all"
                >
                  + Post Listing
                </Link>
                <div className="flex items-center gap-2 ml-2 pl-4 border-l border-gray-200 dark:border-gray-700">
                  <div className="w-8 h-8 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base rounded-full flex items-center justify-center text-sm font-bold">
                    {user?.name?.[0]?.toUpperCase() || "U"}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-text-secondary hover:text-red-500 text-sm font-medium transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-text-secondary hover:text-text-primary dark:hover:text-white px-3 py-2 text-sm font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-primary-base hover:bg-primary-hover text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-red-900/20 active:scale-95 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
