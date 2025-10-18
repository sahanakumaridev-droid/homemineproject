export interface LeadFormData {
  // Step 0: Location
  zipCode: string;
  
  // Step 1: Basic Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  
  // Step 2: Property Interest
  propertyType: 'buy' | 'sell' | 'invest';
  propertyLocation: string;
  
  // Step 3: Timeline
  timeline: '0-3months' | '3-6months' | '6-12months' | '12+months';
  
  // Step 4: Budget
  budgetMin: number;
  budgetMax: number;
  
  // Step 5: Property Details
  bedrooms: number;
  bathrooms: number;
  squareFeet?: number;
  
  // Step 6: Financing
  financingStatus: 'pre-approved' | 'need-financing' | 'cash' | 'not-sure';
  
  // Step 7: Additional Requirements
  additionalRequirements: string[];
  specialRequests?: string;
  
  // Step 8: Contact Preferences
  preferredContactMethod: 'email' | 'phone' | 'text';
  preferredContactTime: string;
  agreeToTerms: boolean;
  
  // Metadata
  submittedAt?: Date;
  source?: string;
  utmParams?: Record<string, string>;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  company?: string;
  content: string;
  image?: string;
  rating?: number;
}

export interface TrustBadge {
  id: string;
  type: 'client' | 'certification' | 'award' | 'partner';
  name: string;
  image: string;
  url?: string;
}
