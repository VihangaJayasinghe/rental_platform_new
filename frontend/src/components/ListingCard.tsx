import Link from 'next/link';

interface ListingCardProps {
  listing: {
    id: string;
    title: string;
    price_per_day: number;
    location_city: string;
    category: {
      name: string;
    };
    images: {
      image_url: string;
    }[];
    is_promoted: boolean;
  };
}

export default function ListingCard({ listing }: ListingCardProps) {
  const displayImage = listing.images.length > 0 
    ? listing.images[0].image_url 
    : 'https://via.placeholder.com/400x400?text=No+Image';

  return (
    <Link 
      href={`/listings/${listing.id}`}
      className="bg-bg-surface dark:bg-[#1E1E1E] rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.35)] transition-all duration-300 group block"
    >
      {/* Image */}
      <div className="relative aspect-square w-full overflow-hidden">
        <img
          src={displayImage}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {listing.is_promoted && (
          <div className="absolute top-3 left-3 bg-primary-base text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[11px] font-semibold text-text-secondary dark:text-gray-400 uppercase tracking-wider">
            {listing.category.name}
          </span>
          <span className="text-[11px] text-text-secondary dark:text-gray-500 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {listing.location_city}
          </span>
        </div>
        
        <h3 className="text-sm font-semibold text-text-primary dark:text-[#F9FAFB] mb-2 line-clamp-1 group-hover:text-primary-base transition-colors">
          {listing.title}
        </h3>

        <p className="text-primary-base font-bold text-lg">
          Rs. {listing.price_per_day.toLocaleString()}
          <span className="text-text-secondary text-xs font-normal ml-1">/ day</span>
        </p>
      </div>
    </Link>
  );
}
