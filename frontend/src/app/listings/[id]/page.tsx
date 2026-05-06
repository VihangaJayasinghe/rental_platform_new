"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import Link from "next/link";

interface Listing {
  id: string;
  title: string;
  description: string;
  price_per_day: number;
  owner_terms: string;
  location_city: string;
  category: { name: string };
  images: { image_url: string }[];
  owner: {
    id: string;
    name: string;
    phone: string;
  };
}

export default function ListingDetailPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revealPhone, setRevealPhone] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await api<Listing>(`/listings/${params.id}`);
        setListing(response.data);
      } catch (err: any) {
        setError(err.message || "Failed to load listing");
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-4 border-primary-subtle dark:border-primary-dark-subtle border-t-primary-base rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <p className="text-primary-base mb-4 font-medium">{error || "Listing not found"}</p>
        <button onClick={() => router.push("/")} className="px-6 py-2.5 bg-bg-surface dark:bg-[#1E1E1E] text-text-primary dark:text-[#F9FAFB] rounded-full shadow-md transition-all hover:shadow-lg">
          Back to Marketplace
        </button>
      </div>
    );
  }

  const whatsappLink = `https://wa.me/${listing.owner.phone.replace(/\s+/g, '')}?text=Hi ${listing.owner.name}, I'm interested in renting your ${listing.title} on PeerRent.`;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back Link (Desktop) */}
        <Link href="/" className="hidden md:inline-flex items-center text-text-secondary hover:text-primary-base mb-6 text-sm font-medium transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/3] md:aspect-[4/3] rounded-3xl overflow-hidden bg-bg-surface dark:bg-[#1E1E1E] shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)]">
              <img
                src={listing.images[activeImage]?.image_url || "https://via.placeholder.com/800x600?text=No+Image"}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>
            {listing.images.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {listing.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`aspect-square rounded-2xl overflow-hidden transition-all duration-300 ${
                      activeImage === idx ? "ring-2 ring-primary-base scale-95" : "opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img src={img.image_url} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base text-xs font-bold uppercase tracking-widest rounded-full">
                  {listing.category.name}
                </span>
                <span className="text-text-secondary text-sm flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {listing.location_city}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary dark:text-[#F9FAFB] mb-4 leading-tight tracking-tight">{listing.title}</h1>
              
              <div className="bg-bg-surface dark:bg-[#1E1E1E] p-5 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-bold text-primary-base">Rs. {listing.price_per_day.toLocaleString()}</span>
                <span className="text-text-secondary text-sm">per day</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-text-primary dark:text-[#F9FAFB]">Description</h3>
              <p className="text-text-secondary leading-relaxed text-sm whitespace-pre-wrap">{listing.description}</p>
            </div>

            {/* Owner Terms */}
            <div className="bg-primary-subtle dark:bg-primary-dark-subtle rounded-3xl p-6">
              <h3 className="text-base font-bold text-text-primary dark:text-[#F9FAFB] mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-primary-base" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Owner&apos;s Rental Terms
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed italic">&quot;{listing.owner_terms}&quot;</p>
            </div>

            {/* Contact Card (Desktop) */}
            <div className="hidden md:block bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.3)] space-y-5">
              <h3 className="text-base font-bold text-text-primary dark:text-[#F9FAFB]">Interested in renting?</h3>
              {!isAuthenticated ? (
                <div className="text-center space-y-4">
                  <p className="text-text-secondary text-sm">Log in to view the owner&apos;s contact information.</p>
                  <Link href="/login" className="block w-full py-3.5 bg-primary-base hover:bg-primary-hover text-white font-bold rounded-full transition-all shadow-lg shadow-red-900/20 active:scale-95 text-center">
                    Login to Contact
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-primary-subtle dark:bg-primary-dark-subtle text-primary-base rounded-full flex items-center justify-center text-lg font-bold">
                      {listing.owner.name[0]}
                    </div>
                    <div>
                      <p className="text-text-secondary text-xs">Listed by</p>
                      <p className="text-text-primary dark:text-[#F9FAFB] font-semibold">{listing.owner.name}</p>
                    </div>
                  </div>

                  {!revealPhone ? (
                    <button
                      onClick={() => setRevealPhone(true)}
                      className="w-full py-3.5 bg-primary-base hover:bg-primary-hover text-white font-bold rounded-full transition-all shadow-lg shadow-red-900/20 active:scale-95"
                    >
                      Reveal Phone Number
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-center py-3 bg-bg-background dark:bg-[#121212] rounded-2xl">
                        <p className="text-primary-base font-mono text-xl font-bold tracking-widest">{listing.owner.phone}</p>
                      </div>
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-full py-3.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-full transition-all shadow-lg shadow-green-500/20 active:scale-95"
                      >
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                        Chat on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>

            <p className="text-xs text-text-secondary">
              Note: PeerRent is a directory. Please verify the item and ID of the owner in person before making any payments.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-20 left-4 right-4 z-40">
        {!isAuthenticated ? (
          <Link href="/login" className="block w-full py-4 bg-primary-base text-white font-bold rounded-full text-center shadow-2xl shadow-red-900/30 active:scale-95 transition-all">
            Login to Contact Owner
          </Link>
        ) : !revealPhone ? (
          <button
            onClick={() => setRevealPhone(true)}
            className="w-full py-4 bg-primary-base hover:bg-primary-hover text-white font-bold rounded-full shadow-2xl shadow-red-900/30 active:scale-95 transition-all"
          >
            Reveal Phone Number
          </button>
        ) : (
          <div className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl p-4 shadow-2xl space-y-3">
            <p className="text-primary-base font-mono text-xl font-bold tracking-widest text-center">{listing.owner.phone}</p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full py-3.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-full transition-all active:scale-95"
            >
              Chat on WhatsApp
            </a>
          </div>
        )}
      </div>
    </>
  );
}
