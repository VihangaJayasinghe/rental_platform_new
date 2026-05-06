"use client";

import { useAuthStore } from "@/store/authStore";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-text-primary dark:text-[#F9FAFB] tracking-tight mb-1">
          Welcome, {user?.name || "Owner"}
        </h1>
        <p className="text-text-secondary text-sm">Manage your listings and account from your dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* My Listings */}
        <div className="bg-bg-surface dark:bg-[#1E1E1E] p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.35)]">
          <div className="w-12 h-12 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base rounded-2xl flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-text-primary dark:text-[#F9FAFB] mb-1">My Listings</h3>
          <p className="text-text-secondary text-sm mb-4">View and edit the items you have listed for rent.</p>
          <Link href="/post-listing" className="text-primary-base hover:text-primary-hover text-sm font-semibold transition-colors">
            + Post a new item
          </Link>
        </div>

        {/* Browse */}
        <div className="bg-bg-surface dark:bg-[#1E1E1E] p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.35)]">
          <div className="w-12 h-12 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base rounded-2xl flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-text-primary dark:text-[#F9FAFB] mb-1">Browse Items</h3>
          <p className="text-text-secondary text-sm mb-4">Discover items available for rent near you.</p>
          <Link href="/" className="text-primary-base hover:text-primary-hover text-sm font-semibold transition-colors">
            Go to Marketplace →
          </Link>
        </div>

        {/* Messages (Coming Soon) */}
        <div className="bg-bg-surface dark:bg-[#1E1E1E] p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] opacity-50 cursor-not-allowed">
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 text-text-secondary rounded-2xl flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-text-primary dark:text-[#F9FAFB] mb-1">Messages</h3>
          <p className="text-text-secondary text-sm mb-4">Chat with renters or owners. (Coming Soon)</p>
        </div>
      </div>
    </div>
  );
}
