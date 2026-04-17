import type { Request, Response, NextFunction } from 'express';
import { leadSchema } from '../validators/leads.validator.js';
import { processLead } from '../services/leads.service.js';

export async function createLead(req: Request, res: Response, next: NextFunction) {
  try {
    const payload = leadSchema.parse(req.body);
    const result = await processLead(payload);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}
