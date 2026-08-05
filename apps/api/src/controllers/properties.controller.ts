import { Request, Response } from 'express';
export const getProperties = async (req: Request, res: Response) => { res.json({ data: [] }); };
export const createProperty = async (req: Request, res: Response) => { res.json({ message: 'Created' }); };
