# Seller Form Setup Guide

## Overview
A streamlined 3-step form focused on capturing seller leads with Google Address autocomplete.

## New Seller Form Features

### 1. Dedicated Seller Page
- **URL**: `/sell`
- **Prominent placement**: "I Want to Sell" button is now first/left on the homepage Hero section
- **Focused messaging**: "Get Your Home's Value" headline

### 2. Simplified 3-Step Process

#### Step 1: Property Address
- Google Places API address autocomplete
- Auto-suggests as user types
- No ZIP code required - full address populates automatically
- No GPS/auto-location to prevent spam

#### Step 2: Contact Information
- First Name
- Last Name
- Email Address
- Phone Number
- **Removed**: "What are you looking for?" question (redundant)

#### Step 3: Home Value Estimate
- Single field: "What do you estimate your home to be worth?"
- One input line (no min/max range)
- Terms & conditions checkbox

### 3. Removed Fields
- ❌ Property details (bedrooms, bathrooms, square footage)
- ❌ Budget/pricing fields for buying
- ❌ Timeline questions
- ❌ Financing status
- ❌ Additional requirements
- ❌ All repetitive questions from steps #6-#9

## Setup Instructions

### 1. Get Google Maps API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
2. Create a new project or select existing
3. Enable "Places API"
4. Create API credentials
5. Copy your API key

### 2. Configure Environment Variable
Create `.env.local` file in project root:
```bash
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

### 3. Deploy
```bash
# Build and test locally
npm run build
npm start

# Deploy to Vercel
vercel --prod
```

## File Structure
```
app/
  sell/
    page.tsx                    # Seller landing page
components/
  form/
    SellerFormWizard.tsx       # Main seller form wizard
    seller-steps/
      SellerStep1.tsx          # Address input with autocomplete
      SellerStep2.tsx          # Contact information
      SellerStep3.tsx          # Home value estimate
```

## Key Changes from Original Form
- **Reduced from 9 steps to 3 steps**
- **Focus on sellers only** (listings priority)
- **Google Address API integration**
- **Removed all buyer-specific fields**
- **Streamlined for lead capture**

## Testing
1. Visit `/sell` page
2. Start typing an address (e.g., "123 Main")
3. Select from autocomplete suggestions
4. Fill in contact info
5. Enter estimated home value
6. Submit form

## Notes
- Form automatically sets `propertyType: 'sell'` in backend
- All submissions go to same `/api/submit-lead` endpoint
- Original buyer form still available at `/lead-form`
- Hero section now prioritizes "I Want to Sell" button (left/first position)
