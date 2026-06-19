import rateLimit from 'express-rate-limit';

/**
 * Rate limiter middleware for registration requests.
 * Restricts an IP to 10 submissions per 15-minute window.
 */
export const enquiryRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 submissions
  message: {
    success: false,
    errors: [
      {
        field: 'rate-limit',
        message: 'Too many registration requests from this IP. Please try again in 15 minutes.',
      },
    ],
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
