"use client";

import { useThemeStore } from "@/store/themeStore";
import { useAuthStore } from "@/store/authStore";
import Link from "next/link";

export default function SettingsPage() {
  const { theme, setTheme } = useThemeStore();
  const { user, isAuthenticated } = useAuthStore();

  const themes: { value: "light" | "dark" | "system"; label: string; icon: string; description: string }[] = [
    {
      value: "light",
      label: "Light",
      icon: "☀️",
      description: "Clean, bright interface for daytime use",
    },
    {
      value: "dark",
      label: "Dark",
      icon: "🌙",
      description: "Easy on the eyes, perfect for low-light",
    },
    {
      value: "system",
      label: "System",
      icon: "💻",
      description: "Automatically match your device settings",
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-text-primary dark:text-[#F9FAFB] tracking-tight mb-1">Settings</h1>
        <p className="text-text-secondary text-sm">Customize your PeerRent experience.</p>
      </div>

      {/* Theme Section */}
      <div className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] mb-6">
        <h2 className="text-base font-bold text-text-primary dark:text-[#F9FAFB] mb-1">Appearance</h2>
        <p className="text-text-secondary text-sm mb-5">Choose how PeerRent looks to you.</p>

        <div className="space-y-3">
          {themes.map((t) => (
            <button
              key={t.value}
              onClick={() => setTheme(t.value)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-left ${
                theme === t.value
                  ? "bg-primary-subtle dark:bg-primary-dark-subtle ring-2 ring-primary-base"
                  : "bg-bg-background dark:bg-[#121212] hover:bg-gray-100 dark:hover:bg-[#2a2a2a]"
              }`}
            >
              <span className="text-2xl">{t.icon}</span>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${
                  theme === t.value ? "text-primary-base" : "text-text-primary dark:text-[#F9FAFB]"
                }`}>
                  {t.label}
                </p>
                <p className="text-xs text-text-secondary mt-0.5">{t.description}</p>
              </div>
              {/* Radio indicator */}
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                theme === t.value
                  ? "border-primary-base"
                  : "border-gray-300 dark:border-gray-600"
              }`}>
                {theme === t.value && (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-base" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Account Section */}
      <div className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] mb-6">
        <h2 className="text-base font-bold text-text-primary dark:text-[#F9FAFB] mb-1">Account</h2>
        <p className="text-text-secondary text-sm mb-5">Your account details.</p>

        {isAuthenticated && user ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-bg-background dark:bg-[#121212] rounded-2xl">
              <div className="w-12 h-12 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
                {user.name[0]?.toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text-primary dark:text-[#F9FAFB] truncate">{user.name}</p>
                <p className="text-xs text-text-secondary truncate">{user.email}</p>
              </div>
            </div>
            {user.phone && (
              <div className="flex items-center gap-3 px-4 py-3 bg-bg-background dark:bg-[#121212] rounded-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm text-text-primary dark:text-[#F9FAFB]">{user.phone}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-text-secondary text-sm mb-4">Log in to view your account details.</p>
            <Link href="/login" className="inline-block px-6 py-2.5 bg-primary-base hover:bg-primary-hover text-white font-semibold rounded-full transition-all shadow-lg shadow-red-900/20 active:scale-95 text-sm">
              Login
            </Link>
          </div>
        )}
      </div>

      {/* About */}
      <div className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
        <h2 className="text-base font-bold text-text-primary dark:text-[#F9FAFB] mb-1">About</h2>
        <div className="mt-4 space-y-3">
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-text-secondary">Version</span>
            <span className="text-sm text-text-primary dark:text-[#F9FAFB] font-medium">1.0.0</span>
          </div>
          <div className="flex justify-between items-center py-2 border-t border-gray-100 dark:border-gray-800">
            <span className="text-sm text-text-secondary">Platform</span>
            <span className="text-sm text-text-primary dark:text-[#F9FAFB] font-medium">PeerRent Web</span>
          </div>
        </div>
      </div>
    </div>
  );
}
