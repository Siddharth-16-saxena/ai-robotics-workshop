import { useMutation } from '@tanstack/react-query';
import type { EnquiryFormData } from '../schemas/enquirySchema';

interface EnquiryResponse {
  success: boolean;
  message: string;
  errors?: Array<{ field: string; message: string }>;
}

export const useRegisterEnquiry = () => {
  return useMutation<EnquiryResponse, Error, EnquiryFormData>({
    mutationFn: async (data: EnquiryFormData) => {
      // Direct call to relative backend path (we'll configure proxy or baseurl)
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${baseUrl}/api/enquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result: EnquiryResponse = await response.json();

      if (!response.ok || !result.success) {
        // Collect errors from backend and throw them
        const errorMsg = result.errors?.[0]?.message || result.message || 'Registration failed.';
        const err = new Error(errorMsg);
        (err as any).errors = result.errors;
        throw err;
      }

      return result;
    },
  });
};
