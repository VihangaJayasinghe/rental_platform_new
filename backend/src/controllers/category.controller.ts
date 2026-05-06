import { Request, Response } from 'express';
import { getAllCategories } from '../services/category.service';

export const getAll = async (req: Request, res: Response) => {
  try {
    const categories = await getAllCategories();
    res.status(200).json({
      success: true,
      data: categories,
      error: null,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      data: null,
      error: error.message || 'Failed to fetch categories',
    });
  }
};
