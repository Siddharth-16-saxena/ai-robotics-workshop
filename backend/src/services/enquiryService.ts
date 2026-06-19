import { Enquiry, IEnquiry } from '../models/enquiry';
import { EnquiryInput } from '../validators/enquiryValidator';

export class EnquiryService {
  /**
   * Create and persist a new workshop enquiry in MongoDB.
   */
  public static async createEnquiry(data: EnquiryInput): Promise<IEnquiry> {
    const enquiry = new Enquiry(data);
    return await enquiry.save();
  }

  /**
   * Check if a duplicate registration exists for the same email.
   */
  public static async checkExistingEnquiry(email: string): Promise<IEnquiry | null> {
    return await Enquiry.findOne({ email });
  }
}
