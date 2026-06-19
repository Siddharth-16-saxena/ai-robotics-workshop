import { Request, Response, NextFunction } from 'express';
import { enquiryValidatorSchema } from '../validators/enquiryValidator';
import { EnquiryService } from '../services/enquiryService';

export class EnquiryController {
  /**
   * Handle the workshop enquiry registration submission.
   */
  public static async createEnquiry(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate the request payload
      const validationResult = enquiryValidatorSchema.safeParse(req.body);
      if (!validationResult.success) {
        const formattedErrors = validationResult.error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));
        return res.status(400).json({
          success: false,
          errors: formattedErrors,
        });
      }

      const { name, email, phone } = validationResult.data;

      // Check if email already registered
      const existing = await EnquiryService.checkExistingEnquiry(email);
      if (existing) {
        return res.status(400).json({
          success: false,
          errors: [
            {
              field: 'email',
              message: 'This email is already registered for the workshop.',
            },
          ],
        });
      }

      // Persist the enquiry
      await EnquiryService.createEnquiry({ name, email, phone });

      return res.status(201).json({
        success: true,
        message: 'Registration successful',
      });
    } catch (error) {
      // Forward to centralized error handler
      next(error);
    }
  }
}
