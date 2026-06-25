'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AddressAutocompleteUS } from '@/components/ui/AddressAutocompleteUS';

type FormData = {
  address?: string;
  propertyType?: string;
  priceRange?: string;
  timeline?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  agreeToTerms?: boolean;
};

export const SellerFormWizard: React.FC = () => {
  const router = useRouter();
  
  // Read URL parameters for address
  const [initialData] = useState<FormData>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const address = params.get('address') || '';
      return { address };
    }
    return {};
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateData = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  // Auto-advance to next step
  const autoAdvance = (data: Partial<FormData>) => {
    updateData(data);
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300); // Small delay for better UX
  };

  const handleSubmit = async () => {
    if (!formData.agreeToTerms) {
      alert('Please agree to the terms to continue.');
      return;
    }

    if (isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      const isLocalhost = typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const useApiRoutes = isLocalhost || process.env.NEXT_PUBLIC_USE_API_ROUTES === 'true';
      const endpoint = useApiRoutes ? '/api/submit-lead' : '/sendmail.php';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...formData, 
          buyOrSell: 'sell',
          submittedAt: new Date().toISOString()
        }),
      });

      if (!response.ok) throw new Error('Submission failed');
      router.push('/thank-you');
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    // Step 1: Address (US Only with Google Places)
    <div key="address" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          What's your property address?
        </h1>
        <p className="text-xl text-gray-600">Enter the full US address of the property you want to sell</p>
      </div>

      <div className="max-w-xl mx-auto mt-12">
        <AddressAutocompleteUS
          value={formData.address || ''}
          onChange={(value) => updateData({ address: value })}
          onSelect={(address) => autoAdvance({ address: address.formatted })}
          placeholder="123 Main Street, City, State 12345"
          className="px-6 py-6 text-xl border-3 border-gray-200 rounded-2xl focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all"
          autoFocus
        />
        
        {formData.address?.trim() && (
          <button
            onClick={() => autoAdvance({ address: formData.address })}
            className="w-full mt-6 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-lg rounded-xl transition-all"
          >
            Continue
          </button>
        )}
      </div>
    </div>,

    // Step 2: Property Type (Auto-advance)
    <div key="propertyType" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          What type of property is it?
        </h1>
        <p className="text-xl text-gray-600">Select the option that best describes your home</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mt-12">
        {[
          { value: 'single-family', label: 'Single Family Home', icon: '🏠' },
          { value: 'condo', label: 'Condo', icon: '🏢' },
          { value: 'townhouse', label: 'Townhouse', icon: '🏘️' },
          { value: 'multi-family', label: 'Multi-Family', icon: '🏬' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => autoAdvance({ propertyType: option.value })}
            className="group p-8 bg-white border-3 border-gray-200 rounded-2xl hover:border-primary-500 hover:shadow-xl transition-all duration-300 text-left"
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl group-hover:scale-110 transition-transform">
                {option.icon}
              </span>
              <span className="text-2xl font-semibold text-gray-900">{option.label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>,

    // Step 3: Timeline (Auto-advance) - REMOVED "Where are you in selling process" step
    <div key="timeline" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          When do you want to sell?
        </h1>
        <p className="text-xl text-gray-600">This helps us prioritize your needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mt-12">
        {[
          { value: 'asap', label: 'ASAP', icon: '🚀' },
          { value: '1-3months', label: 'Within 3 Months', icon: '📅' },
          { value: '3-6months', label: '3-6 Months', icon: '🗓️' },
          { value: '6+months', label: '6+ Months', icon: '⏰' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => autoAdvance({ timeline: option.value })}
            className="group p-8 bg-white border-3 border-gray-200 rounded-2xl hover:border-primary-500 hover:shadow-xl transition-all duration-300 text-left"
          >
            <div className="flex items-center gap-4">
              <span className="text-5xl group-hover:scale-110 transition-transform">
                {option.icon}
              </span>
              <span className="text-2xl font-semibold text-gray-900">{option.label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>,

    // Step 4: Final Lead Capture (First Name, Last Name separate, No ZIP code)
    <div key="contact" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Perfect! We'll find agents in your area
        </h1>
        <p className="text-xl text-gray-600">Just a few details to connect you with the best agents</p>
      </div>

      <div className="max-w-xl mx-auto mt-12 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            value={formData.firstName || ''}
            onChange={(e) => updateData({ firstName: e.target.value })}
            placeholder="First Name"
            className="px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
            required
          />
          <input
            type="text"
            value={formData.lastName || ''}
            onChange={(e) => updateData({ lastName: e.target.value })}
            placeholder="Last Name"
            className="px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
            required
          />
        </div>

        <input
          type="email"
          value={formData.email || ''}
          onChange={(e) => updateData({ email: e.target.value })}
          placeholder="Email Address"
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
          required
        />

        <input
          type="tel"
          value={formData.phone || ''}
          onChange={(e) => updateData({ phone: e.target.value })}
          placeholder="Phone Number"
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
          required
        />

        <label className="flex items-start gap-3 mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
          <input
            type="checkbox"
            checked={formData.agreeToTerms || false}
            onChange={(e) => updateData({ agreeToTerms: e.target.checked })}
            className="mt-1 w-5 h-5 text-primary-600 rounded"
            required
          />
          <span className="text-sm text-gray-700">
            <strong>I Agree</strong> to receive calls, texts, and emails from HomeMine and partner agents about my property.
          </span>
        </label>

        <button
          onClick={handleSubmit}
          disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.agreeToTerms || isSubmitting}
          className="w-full px-8 py-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xl rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {isSubmitting ? 'Submitting...' : 'Get My Agent Matches 🎉'}
        </button>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">{steps[currentStep]}</div>
    </div>
  );
};