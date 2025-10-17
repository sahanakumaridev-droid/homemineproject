# Design Document

## Overview

The CJ Real Estate website redesign will be built as a modern, conversion-optimized lead generation platform using Next.js 14 with the App Router, React 18, TypeScript, and Tailwind CSS. The architecture prioritizes performance, accessibility, and user experience while maintaining all existing content and form logic from the current site.

The design follows a component-based architecture with clear separation of concerns: presentational components for UI, container components for logic, and dedicated services for API communication and state management.

## Architecture

### Technology Stack

- **Framework**: Next.js 14 (App Router) with React 18
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom design tokens
- **Form Management**: React Hook Form with Zod validation
- **State Management**: React Context API for form state, Zustand for global UI state
- **Chatbot**: Intercom or Tidio integration (configurable)
- **Analytics**: Google Analytics 4 and optional Hotjar
- **Deployment**: Vercel (recommended) or similar edge platform
- **API**: Next.js API routes for form submission and backend integration

### Application Structure

```
cj-real-estate/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── layout.tsx                # Root layout with providers
│   │   ├── page.tsx                  # Homepage
│   │   ├── about/
│   │   ├── services/
│   │   ├── contact/
│   │   ├── lead-form/
│   │   │   └── page.tsx              # Multi-step form page
│   │   └── api/
│   │       └── submit-lead/
│   │           └── route.ts          # Form submission endpoint
│   ├── components/
│   │   ├── ui/                       # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── ProgressBar.tsx
│   │   ├── layout/                   # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── sections/                 # Page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── TrustBadges.tsx
│   │   │   └── Services.tsx
│   │   ├── form/                     # Form-specific components
│   │   │   ├── FormWizard.tsx
│   │   │   ├── FormStep.tsx
│   │   │   ├── StepIndicator.tsx
│   │   │   └── steps/
│   │   │       ├── Step1.tsx
│   │   │       ├── Step2.tsx
│   │   │       └── ...
│   │   └── chatbot/
│   │       └── ChatWidget.tsx
│   ├── lib/
│   │   ├── validations/              # Zod schemas
│   │   ├── api/                      # API client functions
│   │   ├── hooks/                    # Custom React hooks
│   │   └── utils/                    # Utility functions
│   ├── context/
│   │   └── FormContext.tsx           # Form state management
│   ├── styles/
│   │   └── globals.css               # Global styles and Tailwind
│   └── types/
│       └── index.ts                  # TypeScript type definitions
├── public/
│   ├── images/                       # Migrated images from existing site
│   └── icons/
└── tailwind.config.ts
```

### Design System

#### Color Palette

```typescript
// Primary colors - Professional and trustworthy
primary: {
  50: '#f0f9ff',
  100: '#e0f2fe',
  500: '#0ea5e9',  // Main brand color
  600: '#0284c7',
  700: '#0369a1',
  900: '#0c4a6e',
}

// Neutral colors - Clean and modern
neutral: {
  50: '#fafafa',
  100: '#f5f5f5',
  200: '#e5e5e5',
  500: '#737373',
  700: '#404040',
  900: '#171717',
}

// Accent color - Call-to-action
accent: {
  500: '#f59e0b',  // Warm, inviting orange
  600: '#d97706',
}

// Semantic colors
success: '#10b981',
error: '#ef4444',
warning: '#f59e0b',
```

#### Typography

```typescript
// Font families
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  serif: ['Merriweather', 'Georgia', 'serif'],
  display: ['Poppins', 'sans-serif'],
}

// Type scale
fontSize: {
  xs: '0.75rem',      // 12px
  sm: '0.875rem',     // 14px
  base: '1rem',       // 16px
  lg: '1.125rem',     // 18px
  xl: '1.25rem',      // 20px
  '2xl': '1.5rem',    // 24px
  '3xl': '1.875rem',  // 30px
  '4xl': '2.25rem',   // 36px
  '5xl': '3rem',      // 48px
}
```

#### Spacing & Layout

- Base spacing unit: 4px (0.25rem)
- Container max-width: 1280px
- Content max-width: 768px (for forms and text-heavy sections)
- Grid: 12-column responsive grid
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)

## Components and Interfaces

### 1. Multi-Step Form Wizard

The form wizard is the core conversion component. It manages 8 steps with state persistence, validation, and smooth transitions.

#### FormWizard Component

```typescript
interface FormWizardProps {
  initialData?: Partial<LeadFormData>;
  onComplete: (data: LeadFormData) => Promise<void>;
}

interface FormWizardState {
  currentStep: number;
  formData: Partial<LeadFormData>;
  errors: Record<string, string>;
  isSubmitting: boolean;
}
```

**Key Features:**
- Progress indicator showing "Step X of 8"
- Smooth fade/slide transitions between steps (300ms duration)
- Form state persisted in Context API
- Back/Next navigation with validation
- Review mode before final submission
- Auto-save to localStorage every 30 seconds

#### Step Components

Each step is a separate component following this interface:

```typescript
interface FormStepProps {
  data: Partial<LeadFormData>;
  errors: Record<string, string>;
  onChange: (field: string, value: any) => void;
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
}
```

**Validation Strategy:**
- Inline validation on blur (immediate feedback)
- Full step validation on "Next" click
- Zod schemas for type-safe validation
- Friendly error messages with suggestions

#### Progress Indicator

```typescript
interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepLabels?: string[];
}
```

Visual design:
- Horizontal progress bar with percentage fill
- Step numbers in circles (completed, current, upcoming states)
- Optional step labels below indicators
- Animated transitions when moving between steps

### 2. Chat Widget Integration

The chatbot provides contextual assistance and improves engagement.

#### ChatWidget Component

```typescript
interface ChatWidgetConfig {
  provider: 'intercom' | 'tidio' | 'custom';
  appId: string;
  triggers: ChatTrigger[];
  position: 'bottom-right' | 'bottom-left';
}

interface ChatTrigger {
  type: 'time' | 'scroll' | 'exit-intent' | 'form-hesitation';
  condition: any;
  message: string;
}
```

**Implementation:**
- Script injection in root layout
- Custom trigger system using Intersection Observer and timers
- Form hesitation detection: track time on each step, trigger at 15s
- Predefined conversation flows for common questions
- Visual styling matches site theme (custom CSS injection)

**Predefined Flows:**
1. Form assistance: "Need help with this question?"
2. General inquiry: "How can I help you today?"
3. Contact request: "Would you like to speak with an agent?"

### 3. Layout Components

#### Header Component

```typescript
interface HeaderProps {
  transparent?: boolean;
  sticky?: boolean;
}
```

Features:
- Sticky positioning with backdrop blur on scroll
- Logo on left, navigation center, CTA button right
- Mobile: hamburger menu with slide-out drawer
- Smooth scroll to sections
- Active link highlighting

#### Footer Component

Features:
- 4-column layout (desktop) / stacked (mobile)
- Company info, quick links, services, contact
- Social media icons
- Newsletter signup (optional)
- Copyright and legal links

### 4. Trust & Credibility Components

#### Testimonials Component

```typescript
interface Testimonial {
  id: string;
  name: string;
  role?: string;
  company?: string;
  content: string;
  image?: string;
  rating?: number;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
  layout: 'carousel' | 'grid';
}
```

Design:
- Card-based layout with subtle shadows
- Star ratings (if available)
- Client photos in circular frames
- Quote marks for visual emphasis
- Auto-rotating carousel option

#### TrustBadges Component

```typescript
interface TrustBadge {
  id: string;
  type: 'client' | 'certification' | 'award' | 'partner';
  name: string;
  image: string;
  url?: string;
}
```

Design:
- Grayscale logos with color on hover
- Grid layout with consistent sizing
- Tooltips showing badge details
- Responsive columns (6 → 4 → 3 → 2)

### 5. Hero Section

```typescript
interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
  showTrustIndicators?: boolean;
}
```

Design:
- Full-width background with overlay
- Centered content with max-width constraint
- Large, bold headline (text-5xl)
- Prominent CTA button with hover animation
- Optional trust indicators below CTA
- Parallax scroll effect (subtle)

## Data Models

### Lead Form Data

```typescript
interface LeadFormData {
  // Step 1: Basic Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Step 2: Property Interest
  propertyType: 'buy' | 'sell' | 'rent' | 'invest';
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
  submittedAt: Date;
  source: string;
  utmParams?: Record<string, string>;
}
```

### Validation Schemas

```typescript
// Zod schemas for each step
const step1Schema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number'),
});

// ... schemas for steps 2-8
```

## Error Handling

### Client-Side Error Handling

1. **Form Validation Errors**
   - Display inline below each field
   - Red border on invalid fields
   - Clear error on field change
   - Scroll to first error on submit

2. **Network Errors**
   - Toast notification for API failures
   - Retry mechanism (3 attempts with exponential backoff)
   - Preserve form data in localStorage
   - "Save and continue later" option

3. **Chatbot Errors**
   - Graceful degradation if script fails to load
   - Fallback to contact form link
   - Error boundary to prevent app crash

### Server-Side Error Handling

```typescript
// API route error handling
try {
  // Process form submission
  const result = await submitToBackend(formData);
  return NextResponse.json({ success: true, data: result });
} catch (error) {
  if (error instanceof ValidationError) {
    return NextResponse.json(
      { success: false, error: 'Invalid data', details: error.details },
      { status: 400 }
    );
  }
  
  if (error instanceof NetworkError) {
    // Log to monitoring service
    logger.error('Backend submission failed', error);
    return NextResponse.json(
      { success: false, error: 'Service temporarily unavailable' },
      { status: 503 }
    );
  }
  
  // Generic error
  return NextResponse.json(
    { success: false, error: 'An unexpected error occurred' },
    { status: 500 }
  );
}
```

## Testing Strategy

### Unit Testing

**Tools**: Jest + React Testing Library

**Coverage:**
- All form validation logic (Zod schemas)
- Utility functions (formatters, validators)
- Custom hooks (useFormWizard, useLocalStorage)
- Individual form step components

**Example Test:**
```typescript
describe('Step1 Component', () => {
  it('validates email format', () => {
    render(<Step1 {...mockProps} />);
    const emailInput = screen.getByLabelText('Email');
    
    fireEvent.change(emailInput, { target: { value: 'invalid' } });
    fireEvent.blur(emailInput);
    
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
  });
});
```

### Integration Testing

**Tools**: Playwright or Cypress

**Coverage:**
- Complete form flow (all 8 steps)
- Navigation between steps
- Form data persistence
- Submission success/failure scenarios
- Chatbot trigger conditions
- Responsive behavior

**Example Test:**
```typescript
test('completes full form submission', async ({ page }) => {
  await page.goto('/lead-form');
  
  // Step 1
  await page.fill('[name="firstName"]', 'John');
  await page.fill('[name="lastName"]', 'Doe');
  await page.fill('[name="email"]', 'john@example.com');
  await page.fill('[name="phone"]', '5551234567');
  await page.click('button:has-text("Next")');
  
  // ... continue through all steps
  
  await page.click('button:has-text("Submit")');
  await expect(page.locator('text=Thank you')).toBeVisible();
});
```

### Performance Testing

**Tools**: Lighthouse CI, WebPageTest

**Metrics:**
- Lighthouse score ≥ 90
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Time to Interactive < 3.5s
- Cumulative Layout Shift < 0.1

### Accessibility Testing

**Tools**: axe-core, WAVE, manual keyboard testing

**Coverage:**
- Keyboard navigation through entire form
- Screen reader compatibility
- Color contrast ratios (WCAG AA)
- Focus indicators
- ARIA labels and roles

## Performance Optimization

### Image Optimization

- Use Next.js Image component for automatic optimization
- Serve WebP format with fallbacks
- Lazy load images below the fold
- Responsive images with srcset
- Blur placeholder for loading states

### Code Splitting

- Route-based splitting (automatic with App Router)
- Dynamic imports for heavy components (chatbot, analytics)
- Separate bundles for form steps (load on demand)

### Caching Strategy

```typescript
// Static assets: 1 year
Cache-Control: public, max-age=31536000, immutable

// API responses: 5 minutes with revalidation
Cache-Control: public, max-age=300, stale-while-revalidate=60

// HTML pages: ISR with 1 hour revalidation
export const revalidate = 3600;
```

### Bundle Size Optimization

- Tree-shaking unused code
- Minimize third-party dependencies
- Use lightweight alternatives (date-fns instead of moment)
- Analyze bundle with @next/bundle-analyzer

## SEO Implementation

### Meta Tags

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: 'CJ Real Estate - Your Trusted Real Estate Partner',
  description: 'Find your dream property with CJ Real Estate...',
  keywords: ['real estate', 'property', 'buy home', 'sell home'],
  openGraph: {
    title: 'CJ Real Estate',
    description: '...',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};
```

### Structured Data

```json
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "CJ Real Estate",
  "description": "...",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "...",
    "addressLocality": "...",
    "addressRegion": "...",
    "postalCode": "..."
  },
  "telephone": "...",
  "email": "..."
}
```

### Sitemap Generation

```typescript
// app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://cjrealestate.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://cjrealestate.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // ... other pages
  ];
}
```

## Migration Strategy

### Content Migration

1. **Scrape existing site** (http://cjrealestae.zedev.website/)
   - Extract all text content
   - Download all images
   - Document form field names and validation rules
   - Map URL structure

2. **Content mapping**
   - Create content JSON files for each page
   - Organize images in public/images/
   - Document any dynamic content sources

3. **Form logic preservation**
   - Reverse-engineer cjmail/index.php logic
   - Document conditional branching
   - Map field names to new schema
   - Preserve validation rules

### Deployment Strategy

1. **Development**: Feature branches → dev environment
2. **Staging**: Main branch → staging.cjrealestate.com
3. **Production**: Tagged releases → cjrealestate.com

### Rollback Plan

- Keep existing site running during migration
- Use feature flags for gradual rollout
- Monitor error rates and conversion metrics
- Quick rollback capability via Vercel deployments

## Analytics & Monitoring

### Analytics Implementation

```typescript
// Google Analytics 4
gtag('event', 'form_start', {
  form_name: 'lead_generation',
});

gtag('event', 'form_step_complete', {
  form_name: 'lead_generation',
  step_number: currentStep,
});

gtag('event', 'form_submit', {
  form_name: 'lead_generation',
  value: 1,
});
```

### Key Metrics to Track

- Form start rate
- Step completion rates (identify drop-off points)
- Form abandonment rate
- Time per step
- Chatbot engagement rate
- Conversion rate (form submissions / visitors)
- Page load times
- Error rates

### Error Monitoring

- Sentry for error tracking
- Custom error boundaries
- API error logging
- User session replay (optional, with Hotjar)

## Security Considerations

1. **Input Sanitization**: All user inputs sanitized before storage
2. **HTTPS Only**: Enforce SSL for all connections
3. **CSRF Protection**: Next.js built-in CSRF protection
4. **Rate Limiting**: Limit form submissions per IP (5 per hour)
5. **Data Privacy**: GDPR-compliant data handling
6. **Secure Headers**: CSP, X-Frame-Options, etc.

```typescript
// next.config.js
const securityHeaders = [
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin',
  },
];
```

## Design Decisions & Rationale

### Why Next.js App Router?

- Server Components reduce client-side JavaScript
- Built-in image optimization
- Excellent SEO capabilities
- Edge runtime for global performance
- Simplified data fetching

### Why React Hook Form + Zod?

- Minimal re-renders (better performance)
- Type-safe validation
- Easy integration with TypeScript
- Smaller bundle size than Formik

### Why Tailwind CSS?

- Rapid development with utility classes
- Consistent design system
- Excellent tree-shaking (small CSS bundle)
- Easy responsive design
- No CSS naming conflicts

### Why Context API for Form State?

- Built-in React solution (no extra dependency)
- Sufficient for form wizard state management
- Easy to test
- Predictable state updates

### Chatbot Provider Selection

**Recommended: Intercom**
- Professional appearance
- Robust API
- Good analytics
- Custom triggers support

**Alternative: Tidio**
- More affordable
- Good for small businesses
- Easier setup

**Custom Solution**
- Full control
- No recurring costs
- Requires more development time
