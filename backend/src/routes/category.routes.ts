import { Router } from 'express';
import { getAll } from '../controllers/category.controller';

const router = Router();

router.get('/', getAll);

export default router;
