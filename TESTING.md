# Testing Guide

## Manual Testing Checklist

### Homepage Testing
- [ ] Visit http://localhost:3000
- [ ] Verify hero section displays correctly
- [ ] Click "Get Started Today" button - should navigate to /lead-form
- [ ] Scroll down to see all sections (Services, Why Us, Testimonials)
- [ ] Test navigation menu links
- [ ] Test mobile menu (resize browser to mobile width)
- [ ] Verify footer links work

### Form Testing (All 8 Steps)

#### Step 1: Basic Information
- [ ] Leave fields empty and click Next - should show validation errors
- [ ] Enter invalid email - should show error
- [ ] Enter invalid phone (not 10 digits) - should show error
- [ ] Fill correctly and click Next - should proceed to Step 2

#### Step 2: Property Interest
- [ ] Try to proceed without selecting property type - should show error
- [ ] Select a property type
- [ ] Enter location
- [ ] Click Back - should return to Step 1 with data preserved
- [ ] Click Next - should proceed to Step 3

#### Step 3: Timeline
- [ ] Select a timeline option
- [ ] Test Back/Next navigation

#### Step 4: Budget
- [ ] Enter max budget less than min budget - should show error
- [ ] Enter valid budget range
- [ ] Test Back/Next navigation

#### Step 5: Property Details
- [ ] Enter number of bedrooms and bathrooms
- [ ] Square feet is optional - test with and without
- [ ] Test Back/Next navigation

#### Step 6: Financing
- [ ] Select financing status
- [ ] Test Back/Next navigation

#### Step 7: Additional Requirements
- [ ] Click multiple feature buttons - should toggle selection
- [ ] Add special requests in textarea (optional)
- [ ] Test Back/Next navigation

#### Step 8: Contact Preferences
- [ ] Select contact method
- [ ] Select contact time from dropdown
- [ ] Try to submit without agreeing to terms - should show error
- [ ] Check the terms checkbox
- [ ] Click Submit

#### After Submission
- [ ] Should redirect to /thank-you page
- [ ] Verify thank you message displays
- [ ] Check browser console for any errors
- [ ] Verify form data was cleared from localStorage

### Chat Widget Testing
- [ ] Verify chat button appears in bottom right
- [ ] Click chat button - should open chat window
- [ ] Wait 15 seconds on a page - should show prompt bubble
- [ ] Close prompt bubble - should disappear
- [ ] Test chat window interactions

### Responsive Testing

#### Mobile (375px width)
- [ ] Navigation menu becomes hamburger
- [ ] All sections stack vertically
- [ ] Form is easy to fill on mobile
- [ ] Buttons are touch-friendly
- [ ] Text is readable

#### Tablet (768px width)
- [ ] Layout adjusts appropriately
- [ ] Grid layouts show 2 columns where appropriate

#### Desktop (1280px+ width)
- [ ] Full navigation menu visible
- [ ] Grid layouts show full columns
- [ ] Content is centered with max-width

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Accessibility Testing
- [ ] Tab through entire form using keyboard only
- [ ] Verify focus indicators are visible
- [ ] Test with screen reader (if available)
- [ ] Check color contrast

### Performance Testing
- [ ] Run Lighthouse audit in Chrome DevTools
- [ ] Check Performance score (target: 90+)
- [ ] Check Accessibility score (target: 95+)
- [ ] Check Best Practices score (target: 95+)
- [ ] Check SEO score (target: 100)

## Automated Testing (Future)

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

## Common Issues & Solutions

### Issue: Form doesn't submit
**Solution**: Check browser console for errors. Verify API route is working.

### Issue: Validation not working
**Solution**: Check Zod schemas match form field names exactly.

### Issue: Data not persisting between steps
**Solution**: Check localStorage in browser DevTools. Verify FormContext is working.

### Issue: Styles not applying
**Solution**: Restart dev server. Check Tailwind classes are correct.

### Issue: Images not loading
**Solution**: Ensure images are in public/ directory with correct paths.

## Testing API Endpoint

You can test the API endpoint directly using curl:

```bash
curl -X POST http://localhost:3000/api/submit-lead \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "5551234567",
    "propertyType": "buy",
    "propertyLocation": "New York, NY",
    "timeline": "0-3months",
    "budgetMin": 200000,
    "budgetMax": 500000,
    "bedrooms": 3,
    "bathrooms": 2,
    "financingStatus": "pre-approved",
    "additionalRequirements": ["Pool", "Garage"],
    "preferredContactMethod": "email",
    "preferredContactTime": "Morning (8am - 12pm)",
    "agreeToTerms": true
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Lead submitted successfully",
  "data": { ... }
}
```

## Debugging Tips

1. **Check Browser Console**: Press F12 and look for errors
2. **Check Network Tab**: See API requests and responses
3. **Check React DevTools**: Inspect component state
4. **Check localStorage**: See persisted form data
5. **Check Server Logs**: Look at terminal running `npm run dev`

## Reporting Issues

When reporting issues, include:
- Browser and version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Console errors
