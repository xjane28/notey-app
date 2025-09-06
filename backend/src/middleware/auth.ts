import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../env.js';

export interface JwtUser {
  uid: string;
  email: string;
}

export function authRequired(
  req: Request & { user?: JwtUser },
  res: Response,
  next: NextFunction
) {
  const token = req.cookies.auth_token;
  if (!token) return res.status(401).json({ error: 'Neautoriziran' });

  try {
    req.user = jwt.verify(token, env.JWT_SECRET) as JwtUser;
    next();
  } catch {
    res.status(401).json({ error: 'Neautoriziran' });
  }
}
