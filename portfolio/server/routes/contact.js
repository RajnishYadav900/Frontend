import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import ContactMessage from '../models/ContactMessage.js';
import { sanitizeInput } from '../middleware/sanitizer.js';

const router = Router();

// Validation rules
const contactValidationRules = () => {
  return [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ min: 2 }).withMessage('Name must be at least 2 characters')
      .isLength({ max: 100 }).withMessage('Name must not exceed 100 characters'),
    
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Must be a valid email address')
      .normalizeEmail(),
    
    body('phone')
      .optional({ checkFalsy: true })
      .trim()
      .matches(/^[\d\s\-\+\(\)]+$/).withMessage('Invalid phone number format'),
    
    body('subject')
      .trim()
      .notEmpty().withMessage('Subject is required')
      .isLength({ min: 3 }).withMessage('Subject must be at least 3 characters')
      .isLength({ max: 200 }).withMessage('Subject must not exceed 200 characters'),
    
    body('message')
      .trim()
      .notEmpty().withMessage('Message is required')
      .isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
      .isLength({ max: 5000 }).withMessage('Message must not exceed 5000 characters')
  ];
};

// POST: Submit contact form
router.post('/', contactValidationRules(), async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, subject, message } = req.body;

    // Create new contact message
    const contactMessage = new ContactMessage({
      name: sanitizeInput(name),
      email: sanitizeInput(email),
      phone: phone ? sanitizeInput(phone) : null,
      subject: sanitizeInput(subject),
      message: sanitizeInput(message)
    });

    await contactMessage.save();

    // TODO: Send email notification if configured
    // await sendEmailNotification(contactMessage);

    res.status(201).json({
      success: true,
      message: 'Thank you for your message! I will get back to you soon.',
      data: {
        id: contactMessage._id,
        createdAt: contactMessage.createdAt
      }
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to submit contact form. Please try again later.'
    });
  }
});

export default router;
