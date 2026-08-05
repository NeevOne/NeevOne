import { Router } from 'express';
import { getProperties, createProperty } from '../controllers/properties.controller';
const router = Router();
router.get('/', getProperties);
router.post('/', createProperty);
export default router;
