import { Router } from 'express';
import { EnquiryController } from '../controllers/enquiryController';

const router = Router();

// Endpoint for submitting a workshop registration enquiry
router.post('/enquiry', EnquiryController.createEnquiry);

export default router;
