import { Router } from 'express';
import { getBlogs } from '../controllers/blogs.controller';
const router = Router();
router.get('/', getBlogs);
export default router;
