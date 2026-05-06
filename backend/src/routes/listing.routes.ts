import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware';
import upload from '../middlewares/upload.middleware';
import { create, getAll, getOne } from '../controllers/listing.controller';

const router = Router();

// Public - browse all active listings
router.get('/', getAll);

// Public - get single listing details
router.get('/:id', getOne);

// Protected - only logged-in users can create listings (with image upload)
router.post('/', authenticate, upload.array('images', 5), create);


export default router;
