#!/bin/bash

# Auth Controller & Route
cat << 'INNER_EOF' > apps/api/src/controllers/auth.controller.ts
import { Request, Response } from 'express';
export const login = async (req: Request, res: Response) => { res.json({ message: 'Login' }); };
export const register = async (req: Request, res: Response) => { res.json({ message: 'Register' }); };
INNER_EOF

cat << 'INNER_EOF' > apps/api/src/routes/auth.routes.ts
import { Router } from 'express';
import { login, register } from '../controllers/auth.controller';
const router = Router();
router.post('/login', login);
router.post('/register', register);
export default router;
INNER_EOF

# Properties
cat << 'INNER_EOF' > apps/api/src/controllers/properties.controller.ts
import { Request, Response } from 'express';
export const getProperties = async (req: Request, res: Response) => { res.json({ data: [] }); };
export const createProperty = async (req: Request, res: Response) => { res.json({ message: 'Created' }); };
INNER_EOF

cat << 'INNER_EOF' > apps/api/src/routes/properties.routes.ts
import { Router } from 'express';
import { getProperties, createProperty } from '../controllers/properties.controller';
const router = Router();
router.get('/', getProperties);
router.post('/', createProperty);
export default router;
INNER_EOF

# Services
cat << 'INNER_EOF' > apps/api/src/controllers/services.controller.ts
import { Request, Response } from 'express';
export const getServices = async (req: Request, res: Response) => { res.json({ data: [] }); };
INNER_EOF
cat << 'INNER_EOF' > apps/api/src/routes/services.routes.ts
import { Router } from 'express';
import { getServices } from '../controllers/services.controller';
const router = Router();
router.get('/', getServices);
export default router;
INNER_EOF

# Users
cat << 'INNER_EOF' > apps/api/src/controllers/users.controller.ts
import { Request, Response } from 'express';
export const getUsers = async (req: Request, res: Response) => { res.json({ data: [] }); };
INNER_EOF
cat << 'INNER_EOF' > apps/api/src/routes/users.routes.ts
import { Router } from 'express';
import { getUsers } from '../controllers/users.controller';
const router = Router();
router.get('/', getUsers);
export default router;
INNER_EOF

# Blogs
cat << 'INNER_EOF' > apps/api/src/controllers/blogs.controller.ts
import { Request, Response } from 'express';
export const getBlogs = async (req: Request, res: Response) => { res.json({ data: [] }); };
INNER_EOF
cat << 'INNER_EOF' > apps/api/src/routes/blogs.routes.ts
import { Router } from 'express';
import { getBlogs } from '../controllers/blogs.controller';
const router = Router();
router.get('/', getBlogs);
export default router;
INNER_EOF

# Ads
cat << 'INNER_EOF' > apps/api/src/controllers/ads.controller.ts
import { Request, Response } from 'express';
export const getAds = async (req: Request, res: Response) => { res.json({ data: [] }); };
INNER_EOF
cat << 'INNER_EOF' > apps/api/src/routes/ads.routes.ts
import { Router } from 'express';
import { getAds } from '../controllers/ads.controller';
const router = Router();
router.get('/', getAds);
export default router;
INNER_EOF
