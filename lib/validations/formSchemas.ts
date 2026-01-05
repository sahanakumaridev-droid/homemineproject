import { z } from 'zod';

export const step0Schema = z.object({
  zipCode: z.string()
    .min(3, 'Please enter at least 3 characters')
    .max(10, 'Postal code cannot exceed 10 characters')
    .regex(/^[A-Za-z0-9\s-]+$/, 'Please enter a valid postal/ZIP code'),
});

export const step1Schema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number'),
  address: z.string().min(5, 'Please enter a valid address'),
});

export const step2Schema = z.object({
  propertyType: z.enum(['buy', 'sell', 'invest'], {
    errorMap: () => ({ message: 'Please select a property type' }),
  }),
  propertyLocation: z.string().min(3, 'Please enter a location'),
});

export const step3Schema = z.object({
  timeline: z.enum(['0-3months', '3-6months', '6-12months', '12+months'], {
    errorMap: () => ({ message: 'Please select a timeline' }),
  }),
});

export const step4Schema = z.object({
  budgetMin: z.number().min(0, 'Minimum budget must be positive'),
  budgetMax: z.number().min(0, 'Maximum budget must be positive'),
}).refine((data) => data.budgetMax > data.budgetMin, {
  message: 'Maximum budget must be greater than minimum budget',
  path: ['budgetMax'],
});

export const step5Schema = z.object({
  bedrooms: z.number().min(0, 'Please enter number of bedrooms').max(20),
  bathrooms: z.number().min(0, 'Please enter number of bathrooms').max(20),
  squareFeet: z.number().min(0).optional(),
});

export const step6Schema = z.object({
  financingStatus: z.enum(['pre-approved', 'need-financing', 'cash', 'not-sure'], {
    errorMap: () => ({ message: 'Please select your financing status' }),
  }),
});

export const step7Schema = z.object({
  additionalRequirements: z.array(z.string()),
  specialRequests: z.string().optional(),
});

export const step8Schema = z.object({
  preferredContactMethod: z.enum(['email', 'phone', 'text'], {
    errorMap: () => ({ message: 'Please select a contact method' }),
  }),
  preferredContactTime: z.string().min(1, 'Please select a preferred contact time'),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
});

// Simple validation schema for streamlined forms
export const simpleLeadSchema = z.object({
  // Basic contact info
  firstName: z.string().min(2, 'First name must be at least 2 characters').optional(),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').optional(),
  fullName: z.string().min(3, 'Full name must be at least 3 characters').optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  
  // Property details
  address: z.string().min(5, 'Please enter a valid address').optional(),
  propertyType: z.string().optional(),
  priceRange: z.string().optional(),
  timeline: z.string().optional(),
  
  // Form type
  buyOrSell: z.string().optional(),
  
  // Agreement
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }).optional(),
}).refine((data) => {
  // Either fullName OR both firstName and lastName must be provided
  return data.fullName || (data.firstName && data.lastName);
}, {
  message: 'Please provide either full name or both first and last name',
  path: ['fullName'],
});

export const fullFormSchema = z.object({
  // Step 0
  zipCode: z.string()
    .min(3, 'Please enter at least 3 characters')
    .max(10, 'Postal code cannot exceed 10 characters')
    .regex(/^[A-Za-z0-9\s-]+$/, 'Please enter a valid postal/ZIP code'),
  
  // Step 1
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number'),
  address: z.string().min(5, 'Please enter a valid address'),
  
  // Step 2
  propertyType: z.enum(['buy', 'sell', 'invest']),
  propertyLocation: z.string().min(3, 'Please enter a location'),
  
  // Step 3
  timeline: z.enum(['0-3months', '3-6months', '6-12months', '12+months']),
  
  // Step 4
  budgetMin: z.number().min(0, 'Minimum budget must be positive'),
  budgetMax: z.number().min(0, 'Maximum budget must be positive'),
  
  // Step 5
  bedrooms: z.number().min(0, 'Please enter number of bedrooms').max(20),
  bathrooms: z.number().min(0, 'Please enter number of bathrooms').max(20),
  squareFeet: z.number().min(0).optional(),
  
  // Step 6
  financingStatus: z.enum(['pre-approved', 'need-financing', 'cash', 'not-sure']),
  
  // Step 7
  additionalRequirements: z.array(z.string()),
  specialRequests: z.string().optional(),
  
  // Step 8
  preferredContactMethod: z.enum(['email', 'phone', 'text']),
  preferredContactTime: z.string().min(1, 'Please select a preferred contact time'),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
}).refine((data) => data.budgetMax > data.budgetMin, {
  message: 'Maximum budget must be greater than minimum budget',
  path: ['budgetMax'],
});
