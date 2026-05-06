"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function PostListingPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingCategories, setFetchingCategories] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    categoryId: "",
    description: "",
    pricePerDay: "",
    locationCity: "",
    ownerTerms: "",
  });

  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api<any[]>("/categories");
        setCategories(response.data);
        if (response.data.length > 0) {
          setFormData((prev) => ({ ...prev, categoryId: response.data[0].id }));
        }
      } catch (err: any) {
        console.error("Failed to fetch categories:", err);
      } finally {
        setFetchingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!formData.categoryId) throw new Error("Please select a category");
      if (!selectedFiles || selectedFiles.length === 0) throw new Error("Please upload at least one image");

      const data = new FormData();
      data.append("title", formData.title);
      data.append("categoryId", formData.categoryId);
      data.append("description", formData.description);
      data.append("pricePerDay", formData.pricePerDay);
      data.append("locationCity", formData.locationCity);
      data.append("ownerTerms", formData.ownerTerms);

      Array.from(selectedFiles).forEach((file) => {
        data.append("images", file);
      });

      await api("/listings", {
        method: "POST",
        body: data,
      });

      router.push("/");
    } catch (err: any) {
      setError(err.message || "Failed to create listing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-text-primary dark:text-[#F9FAFB] tracking-tight mb-1">Post a New Listing</h1>
          <p className="text-text-secondary text-sm">Share your item with the community and start earning.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-primary-subtle dark:bg-primary-dark-subtle rounded-2xl">
              <p className="text-primary-base text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Section 1: Basic Info */}
          <div className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
            <h2 className="text-base font-bold text-text-primary dark:text-[#F9FAFB] mb-5 flex items-center">
              <span className="w-7 h-7 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base rounded-full flex items-center justify-center mr-3 text-xs font-bold">1</span>
              Basic Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">Listing Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Professional DSLR Camera with Lens"
                  className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Category</label>
                <select
                  required
                  disabled={fetchingCategories}
                  className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm appearance-none"
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                >
                  {fetchingCategories ? (
                    <option>Loading...</option>
                  ) : (
                    categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Price Per Day (Rs.)</label>
                <input
                  type="number"
                  required
                  placeholder="0.00"
                  className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm"
                  value={formData.pricePerDay}
                  onChange={(e) => setFormData({ ...formData, pricePerDay: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-text-secondary mb-2">Location (City)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Colombo 07"
                  className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm"
                  value={formData.locationCity}
                  onChange={(e) => setFormData({ ...formData, locationCity: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Details & Images */}
          <div className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
            <h2 className="text-base font-bold text-text-primary dark:text-[#F9FAFB] mb-5 flex items-center">
              <span className="w-7 h-7 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base rounded-full flex items-center justify-center mr-3 text-xs font-bold">2</span>
              Details &amp; Photos
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Description</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your item, its condition, and what's included..."
                  className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Owner Terms</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Security deposit, ID requirements, etc."
                  className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm resize-none"
                  value={formData.ownerTerms}
                  onChange={(e) => setFormData({ ...formData, ownerTerms: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Photos (Min 1, Max 5)</label>
                <div className="relative group">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    required
                    onChange={(e) => setSelectedFiles(e.target.files)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 group-hover:border-primary-base/40 rounded-3xl p-8 text-center transition-all bg-bg-background dark:bg-[#121212]">
                    <div className="text-4xl mb-3">📸</div>
                    <p className="text-text-primary dark:text-[#F9FAFB] font-medium text-sm mb-1">
                      {selectedFiles ? `${selectedFiles.length} files selected` : "Click or drag images to upload"}
                    </p>
                    <p className="text-xs text-text-secondary">Supports JPG, PNG, WEBP (Max 10MB each)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 py-3.5 bg-bg-surface dark:bg-[#1E1E1E] text-text-primary dark:text-[#F9FAFB] font-semibold rounded-full transition-all shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-[0_4px_20px_rgb(0,0,0,0.1)] active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] py-3.5 bg-primary-base hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-full transition-all shadow-lg shadow-red-900/20 active:scale-[0.98]"
            >
              {loading ? "Creating Listing..." : "Publish Listing"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
