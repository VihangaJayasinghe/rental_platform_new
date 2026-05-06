"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAuthStore, User } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api<User>("/auth/login", {
        method: "POST",
        body: formData,
      });
      setUser(response.data);
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-primary-base rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl mx-auto mb-4 shadow-lg shadow-red-900/20">
            P
          </div>
          <h1 className="text-2xl font-extrabold text-text-primary dark:text-[#F9FAFB] tracking-tight">Welcome back</h1>
          <p className="text-text-secondary mt-1 text-sm">
            Sign in to manage your listings
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)]">
          {error && (
            <div className="mb-5 p-3.5 bg-primary-subtle dark:bg-primary-dark-subtle rounded-2xl">
              <p className="text-primary-base text-sm text-center font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-secondary mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-5 py-3.5 bg-bg-background dark:bg-[#121212] rounded-2xl text-text-primary dark:text-[#F9FAFB] placeholder-text-secondary outline-none focus:ring-2 focus:ring-primary-base border-0 text-sm"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-primary-base hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-full transition-all shadow-lg shadow-red-900/20 active:scale-95 cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-text-secondary text-sm mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-primary-base hover:text-primary-hover font-semibold transition-colors">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
