# Customization Guide

## Quick Customization Checklist

### 1. Branding & Colors

**File**: `tailwind.config.ts`

```typescript
colors: {
  primary: {
    // Change these to your brand colors
    500: '#0ea5e9',  // Main brand color
    600: '#0284c7',
    700: '#0369a1',
  },
  accent: {
    500: '#f59e0b',  // CTA button color
    600: '#d97706',
  },
}
```

### 2. Company Information

**Files to update**:
- `components/layout/Header.tsx` - Company name and logo
- `components/layout/Footer.tsx` - Contact details, address
- `app/layout.tsx` - Meta title and description
- `components/sections/Hero.tsx` - Headline and stats

### 3. Form Questions

To modify form questions, edit files in `components/form/steps/`:
- `Step1.tsx` - Basic information fields
- `Step2.tsx` - Property type options
- `Step3.tsx` - Timeline options
- etc.

To change validation rules, edit `lib/validations/formSchemas.ts`

### 4. Content Sections

**Homepage sections** (`components/sections/`):
- `Hero.tsx` - Main headline, CTA, stats
- `Services.tsx` - Service offerings
- `WhyUs.tsx` - Benefits and reasons
- `Testimonials.tsx` - Client reviews

### 5. Images

Place images in `public/images/` and reference them:

```tsx
import Image from 'next/image';

<Image 
  src="/images/your-image.jpg" 
  alt="Description"
  width={800}
  height={600}
/>
```

### 6. Contact Information

Update in multiple places:
- `components/layout/Footer.tsx`
- `components/sections/Hero.tsx`
- `app/thank-you/page.tsx`

### 7. SEO & Metadata

**File**: `app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: 'Your Company Name',
  description: 'Your description',
  keywords: ['your', 'keywords'],
};
```

Also update:
- `app/sitemap.ts` - Change base URL
- `app/robots.ts` - Change sitemap URL

## Advanced Customization

### Adding New Form Steps

1. Create new step component in `components/form/steps/Step9.tsx`
2. Add validation schema in `lib/validations/formSchemas.ts`
3. Update `FormWizard.tsx` to include new step
4. Update `TOTAL_STEPS` constant
5. Add to `stepLabels` array

### Integrating Real Backend

**File**: `app/api/submit-lead/route.ts`

```typescript
export async function POST(request: NextRequest) {
  const body = await request.json();
  const validatedData = fullFormSchema.parse(body);
  
  // Add your backend integration here:
  // 1. Save to database
  await saveToDatabase(validatedData);
  
  // 2. Send to CRM
  await sendToCRM(validatedData);
  
  // 3. Send email notifications
  await sendEmail(validatedData);
  
  return NextResponse.json({ success: true });
}
```

### Adding Google Analytics

1. Get your GA4 Measurement ID
2. Create `lib/analytics.ts`:

```typescript
export const GA_TRACKING_ID = 'G-XXXXXXXXXX';

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  });
};

export const event = ({ action, category, label, value }: any) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
```

3. Add to `app/layout.tsx`:

```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_TRACKING_ID}');
  `}
</Script>
```

### Integrating Intercom Chat

1. Sign up at intercom.com
2. Get your App ID
3. Update `components/chatbot/ChatWidget.tsx`:

```tsx
useEffect(() => {
  window.Intercom('boot', {
    app_id: 'YOUR_APP_ID',
  });
}, []);
```

Or add to `app/layout.tsx`:

```tsx
<Script id="intercom">
  {`
    (function(){var w=window;var ic=w.Intercom;if(typeof ic==="function"){ic('reattach_activator');ic('update',w.intercomSettings);}else{var d=document;var i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};w.Intercom=i;var l=function(){var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/YOUR_APP_ID';var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);};if(document.readyState==='complete'){l();}else if(w.attachEvent){w.attachEvent('onload',l);}else{w.addEventListener('load',l,false);}}})();
  `}
</Script>
```

### Adding Database Integration

Example with Prisma:

1. Install Prisma:
```bash
npm install @prisma/client
npm install -D prisma
```

2. Initialize:
```bash
npx prisma init
```

3. Define schema in `prisma/schema.prisma`:
```prisma
model Lead {
  id        String   @id @default(cuid())
  firstName String
  lastName  String
  email     String
  phone     String
  // ... other fields
  createdAt DateTime @default(now())
}
```

4. Use in API route:
```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

await prisma.lead.create({
  data: validatedData,
});
```

### Email Notifications

Using SendGrid:

```typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: 'admin@cjrealestate.com',
  from: 'noreply@cjrealestate.com',
  subject: 'New Lead Submission',
  text: `New lead from ${validatedData.firstName} ${validatedData.lastName}`,
  html: `<strong>New lead details...</strong>`,
};

await sgMail.send(msg);
```

## Styling Customization

### Changing Fonts

1. Update `app/layout.tsx`:
```typescript
import { YourFont } from 'next/font/google';

const yourFont = YourFont({ subsets: ['latin'] });
```

2. Update `tailwind.config.ts`:
```typescript
fontFamily: {
  sans: ['YourFont', 'sans-serif'],
}
```

### Adding Animations

Create custom animations in `app/globals.css`:

```css
@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slideUp 0.5s ease-out;
}
```

## Testing Your Changes

1. Run dev server: `npm run dev`
2. Test all form steps
3. Test on mobile (Chrome DevTools)
4. Check console for errors
5. Test form submission
6. Verify responsive design

## Common Issues

### Form not submitting
- Check API route is working: `/api/submit-lead`
- Check browser console for errors
- Verify validation schemas match form fields

### Styles not applying
- Run `npm run dev` to restart
- Check Tailwind classes are correct
- Verify `globals.css` is imported

### Images not loading
- Ensure images are in `public/` directory
- Use correct path: `/images/your-image.jpg`
- Check Next.js Image component syntax

## Need Help?

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- React Hook Form: https://react-hook-form.com
- Zod Validation: https://zod.dev
