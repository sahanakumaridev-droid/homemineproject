# Free Geocoding Setup Guide

We've integrated **free geocoding services** for address autocomplete and location lookups. No paid APIs required!

## How It Works

The system uses a two-tier approach:

1. **Geoapify** (Optional, Free Tier)
   - 3,000 requests/day free
   - Fast and reliable
   - Requires API key (optional)

2. **OpenStreetMap Nominatim** (Fallback)
   - Completely free
   - No API key needed
   - Works automatically if Geoapify is not configured

## Setup Options

### Option 1: Use OpenStreetMap Only (No Setup Required)

The system works out of the box with OpenStreetMap Nominatim. No configuration needed!

### Option 2: Add Geoapify for Better Performance (Recommended)

1. Go to [Geoapify](https://www.geoapify.com/)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add to your `.env.local`:
   ```
   NEXT_PUBLIC_GEOAPIFY_API_KEY=your_api_key_here
   ```

## Usage in Forms

### Basic Usage

```tsx
import { AddressAutocomplete } from '@/components/ui/AddressAutocomplete';

<AddressAutocomplete
  value={address}
  onChange={(value, details) => {
    setAddress(value);
    // details contains: city, state, zipCode, latitude, longitude
    if (details) {
      console.log('Selected:', details);
    }
  }}
  placeholder="Enter address or ZIP code"
  label="Property Address"
/>
```

### With React Hook Form

```tsx
import { AddressAutocomplete } from '@/components/ui/AddressAutocomplete';
import { Controller } from 'react-hook-form';

<Controller
  name="propertyAddress"
  control={control}
  render={({ field }) => (
    <AddressAutocomplete
      value={field.value}
      onChange={(value, details) => {
        field.onChange(value);
        // Optionally store additional details
        if (details) {
          setValue('city', details.city);
          setValue('state', details.state);
          setValue('zipCode', details.zipCode);
        }
      }}
      error={errors.propertyAddress?.message}
      label="Property Address"
    />
  )}
/>
```

## Features

- ✅ Real-time address suggestions as you type
- ✅ Keyboard navigation (arrow keys, enter, escape)
- ✅ ZIP code search support
- ✅ Returns detailed location data (city, state, ZIP, coordinates)
- ✅ Debounced API calls (500ms) to reduce requests
- ✅ Loading indicator
- ✅ Mobile-friendly
- ✅ Accessible

## API Limits

### Geoapify Free Tier
- 3,000 requests/day
- No credit card required
- Automatic rate limiting

### OpenStreetMap Nominatim
- 1 request per second (automatically handled)
- Unlimited daily requests
- Free forever

## Files Created

- `lib/geocoding.ts` - Core geocoding logic
- `components/ui/AddressAutocomplete.tsx` - Autocomplete component
- Updated `.env.local.example` with Geoapify key

## Next Steps

1. (Optional) Get a free Geoapify API key
2. Replace address input fields with `AddressAutocomplete` component
3. Test the autocomplete functionality

That's it! You now have free address autocomplete working in your app.
