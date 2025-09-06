import type { Request, Response, NextFunction } from 'express';

// Just some generic error handler for any unhandled cases, although unlikely
export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error('[unhandled error]', err);
  res.status(500).json({ error: 'Došlo je do greške' });
}
