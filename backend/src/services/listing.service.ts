import prisma from '../utils/prisma';

interface CreateListingData {
  categoryId: string;
  title: string;
  description: string;
  pricePerDay: number;
  ownerTerms: string;
  locationCity: string;
  imageUrls?: string[];
}

interface ListingFilters {
  categoryId?: string;
  locationCity?: string;
}

export const createListing = async (data: CreateListingData, ownerId: string) => {
  const { imageUrls, ...listingData } = data;

  const listing = await prisma.$transaction(async (tx) => {
    const newListing = await tx.listing.create({
      data: {
        owner_id: ownerId,
        category_id: listingData.categoryId,
        title: listingData.title,
        description: listingData.description,
        price_per_day: listingData.pricePerDay,
        owner_terms: listingData.ownerTerms,
        location_city: listingData.locationCity,
      },
    });

    if (imageUrls && imageUrls.length > 0) {
      await tx.listingImage.createMany({
        data: imageUrls.map((url) => ({
          listing_id: newListing.id,
          image_url: url,
        })),
      });
    }

    // Return the listing with its images
    return tx.listing.findUnique({
      where: { id: newListing.id },
      include: {
        images: true,
        category: true,
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });
  });

  return listing;
};

export const getAllListings = async (filters: ListingFilters) => {
  const where: any = { status: 'active' };

  if (filters.categoryId) {
    where.category_id = filters.categoryId;
  }

  if (filters.locationCity) {
    where.location_city = filters.locationCity;
  }

  const listings = await prisma.listing.findMany({
    where,
    include: {
      images: true,
      category: true,
      owner: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
        },
      },
    },
    orderBy: [
      { is_promoted: 'desc' },  // Promoted listings first
      { id: 'desc' },
    ],
  });

  return listings;
};

export const getListingById = async (id: string) => {
  return await prisma.listing.findUnique({
    where: { id },
    include: {
      images: true,
      category: true,
      owner: {
        select: {
          id: true,
          name: true,
          phone: true,
        },
      },
    },
  });
};

