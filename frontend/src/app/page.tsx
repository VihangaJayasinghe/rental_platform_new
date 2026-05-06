"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ListingCard from "@/components/ListingCard";

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function Home() {
  const [listings, setListings] = useState<any[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [listingsRes, categoriesRes] = await Promise.all([
          api<any[]>("/listings"),
          api<Category[]>("/categories"),
        ]);
        setListings(listingsRes.data);
        setCategories(categoriesRes.data);
      } catch (err: any) {
        setError(err.message || "Failed to load listings");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter listings by active category and search
  const filtered = listings.filter((l) => {
    const matchesCategory = activeCategory === "all" || l.category_id === activeCategory;
    const matchesSearch =
      !searchQuery ||
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.location_city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">

        {/* Search Bar */}
        <div className="relative mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-5 top-1/2 -translate-y-1/2 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search items to rent..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-bg-surface dark:bg-[#1E1E1E] rounded-full pl-14 pr-6 py-4 text-sm text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary shadow-[0_2px_15px_rgb(0,0,0,0.04)] dark:shadow-[0_2px_15px_rgb(0,0,0,0.2)] outline-none focus:ring-2 focus:ring-primary-base border-0 transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-8 -mx-4 px-4">
          <button
            onClick={() => setActiveCategory("all")}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === "all"
                ? "bg-primary-base text-white shadow-lg shadow-red-900/20"
                : "bg-bg-surface dark:bg-[#1E1E1E] text-text-secondary border border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-500"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary-base text-white shadow-lg shadow-red-900/20"
                  : "bg-bg-surface dark:bg-[#1E1E1E] text-text-secondary border border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-500"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary-subtle dark:border-primary-dark-subtle border-t-primary-base rounded-full animate-spin mb-4"></div>
            <p className="text-text-secondary text-sm font-medium">Loading items...</p>
          </div>
        ) : error ? (
          <div className="bg-primary-subtle dark:bg-primary-dark-subtle rounded-3xl p-8 text-center">
            <p className="text-primary-base mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-primary-base text-white rounded-full hover:bg-primary-hover transition-all shadow-lg shadow-red-900/20 active:scale-95"
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-lg font-bold text-text-primary dark:text-[#F9FAFB] mb-2">No items found</h3>
            <p className="text-text-secondary text-sm max-w-sm mx-auto">
              {searchQuery ? "Try a different search term." : "Be the first to list something!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
