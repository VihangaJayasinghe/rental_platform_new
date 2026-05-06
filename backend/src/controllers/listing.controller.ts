import { Request, Response } from 'express';
import streamifier from 'streamifier';
import cloudinary from '../config/cloudinary';
import { createListingSchema } from '../utils/validators';
import { createListing, getAllListings, getListingById } from '../services/listing.service';

/**
 * Uploads a file buffer to Cloudinary via stream and returns the secure URL.
 */
const uploadToCloudinary = (fileBuffer: Buffer): Promise<string> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: 'rental-listings' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result!.secure_url);
      }
    );
    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });
};

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    // Parse pricePerDay from string to number (form-data sends everything as strings)
    const bodyData = {
      ...req.body,
      pricePerDay: req.body.pricePerDay ? Number(req.body.pricePerDay) : undefined,
    };

    const parsed = createListingSchema.safeParse(bodyData);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        data: null,
        error: parsed.error.errors.map((e) => e.message).join(', '),
      });
      return;
    }

    // Upload images to Cloudinary if present
    let imageUrls: string[] = [];
    const files = req.files as Express.Multer.File[] | undefined;

    if (files && files.length > 0) {
      imageUrls = await Promise.all(
        files.map((file) => uploadToCloudinary(file.buffer))
      );
    }

    const ownerId = req.user!.userId;
    const listing = await createListing(
      { ...parsed.data, imageUrls },
      ownerId
    );

    res.status(201).json({
      success: true,
      data: listing,
      error: null,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      data: null,
      error: error.message || 'Failed to create listing',
    });
  }
};

export const getAll = async (req: Request, res: Response): Promise<void> => {
  try {
    const { categoryId, locationCity } = req.query;

    const listings = await getAllListings({
      categoryId: categoryId as string | undefined,
      locationCity: locationCity as string | undefined,
    });

    res.status(200).json({
      success: true,
      data: listings,
      error: null,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      data: null,
      error: error.message || 'Failed to fetch listings',
    });
  }
};

export const getOne = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const listing = await getListingById(id);

    if (!listing) {
      res.status(404).json({
        success: false,
        data: null,
        error: 'Listing not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: listing,
      error: null,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      data: null,
      error: error.message || 'Failed to fetch listing',
    });
  }
};

