import { Request, Response, NextFunction } from 'express';

/**
 * Centralized error handler middleware.
 */
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log internal error for developers
  console.error('Error encountered in request lifecycle:', err);

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';

  return res.status(statusCode).json({
    success: false,
    errors: [
      {
        field: 'server',
        message: process.env.NODE_ENV === 'production' ? 'An unexpected server error occurred.' : message,
      },
    ],
  });
};
