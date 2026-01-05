'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { AddressAutocompleteUS } from '@/components/ui/AddressAutocompleteUS';

type FormData = {
  buyOrSell?: string;
  propertyType?: string;
  priceRange?: string;
  timeline?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  agreeToTerms?: boolean;
};

interface BuyerFormWizardProps {
  initialBuyOrSell?: 'buy' | 'sell';
}

export const BuyerFormWizard: React.FC<BuyerFormWizardProps> = ({ initialBuyOrSell }) => {
  const router = useRouter();
  
  const [currentStep, setCurrentStep] = useState(initialBuyOrSell ? 1 : 0);
  const [formData, setFormData] = useState<FormData>({
    buyOrSell: initialBuyOrSell,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Read URL parameters and set initial data after mount
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const address = params.get('address') || '';
      const type = params.get('type') || initialBuyOrSell;
      
      console.log('URL params - address:', address, 'type:', type);
      
      setFormData(prev => ({
        ...prev,
        buyOrSell: type === 'both' ? 'buy' : type,
        address: address,
      }));
      
      if (type) {
        setCurrentStep(1);
      }
    }
  }, [initialBuyOrSell]);

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const digitsOnly = phone.replace(/\D/g, '');
    return digitsOnly.length >= 10;
  };

  const validateFirstName = (name: string): boolean => {
    return name.trim().length >= 2;
  };

  const validateLastName = (name: string): boolean => {
    return name.trim().length >= 2;
  };

  const updateData = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    let next = currentStep + 1;
    // Skip mortgage questions (steps 5 and 6) if selling
    if (formData.buyOrSell === 'sell' && next === 5) {
      next = 7; // Skip to contact info
    }
    setCurrentStep(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    let prev = currentStep - 1;
    // Skip mortgage questions (steps 5 and 6) if selling
    if (formData.buyOrSell === 'sell' && prev === 6) {
      prev = 4; // Go back to search stage
    }
    setCurrentStep(prev);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Prevent duplicate submissions
    if (isSubmitting) {
      console.log('Submission already in progress, ignoring duplicate');
      return;
    }

    try {
      // Re-read address from URL in case it was lost
      let addressFromUrl = '';
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        addressFromUrl = params.get('address') || '';
      }
      
      // Use address from formData, or fall back to URL
      const finalAddress = formData.address || addressFromUrl;
      
      const submitData = { 
        ...formData, 
        address: finalAddress, // Ensure address is included
        submittedAt: new Date() 
      };
      
      console.log('=== FORM SUBMISSION DEBUG ===');
      console.log('Address from formData:', formData.address);
      console.log('Address from URL:', addressFromUrl);
      console.log('Final address:', finalAddress);
      console.log('Submit data:', submitData);
      console.log('===========================');
      
      // Use Next.js API for local testing, PHP for production (GoDaddy)
      const isLocalhost = typeof window !== 'undefined' && 
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const endpoint = isLocalhost ? '/api/submit-buyer-lead' : '/sendmail.php';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Submission failed');
      }

      router.push('/thank-you');
    } catch (error) {
      console.error('Submission error:', error);
      alert('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    // Step 1: Buy or Sell
    <div key="buyOrSell" className="animate-fade-in">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Find Top Agents In Your Area, Save Thousands!
        </h1>
        <p className="text-xl text-gray-600 mb-4">
          Get personalized Professional Matches and special discounted rates. Answer a few questions to get
          started.
        </p>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Are you looking to buy or sell?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {[
          { value: 'buy', label: 'Buy', icon: '🏠' },
          { value: 'sell', label: 'Sell', icon: '🏡' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => {
              updateData({ buyOrSell: option.value });
              nextStep();
            }}
            className="group relative p-12 bg-white border-2 border-gray-200 rounded-2xl hover:border-primary-500 hover:shadow-2xl transition-all duration-300"
          >
            <div className="text-center">
              <div className="text-7xl mb-6 group-hover:scale-110 transition-transform">
                {option.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900">{option.label}</div>
            </div>
          </button>
        ))}
      </div>
    </div>,

    // Step 2: Property Type
    <div key="propertyType" className="animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {formData.buyOrSell === 'sell'
            ? 'What type of property are you looking to sell?'
            : 'What type of property are you looking to buy?'}
        </h2>
        <p className="text-lg text-gray-600">
          Get instant notifications of new property listings first.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {[
          { value: 'single-family', label: 'Single Family', icon: '🏠' },
          { value: 'multifamily', label: 'Multifamily', icon: '🏘️' },
          { value: 'commercial', label: 'Commercial', icon: '🏢' },
          { value: 'condominium', label: 'Condominium', icon: '🏬' },
          { value: 'townhouse', label: 'Town House', icon: '🏡' },
          { value: 'land', label: 'Land', icon: '🌳' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => {
              updateData({ propertyType: option.value });
              setTimeout(() => nextStep(), 300);
            }}
            className="group p-8 border-2 rounded-xl hover:shadow-xl transition-all duration-300 bg-white border-gray-200 hover:border-primary-500"
          >
            <div className="text-center">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {option.icon}
              </div>
              <div className="text-xl font-semibold text-gray-900">{option.label}</div>
            </div>
          </button>
        ))}
      </div>
    </div>,

    // Step 3: Price Range
    <div key="priceRange" className="animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {formData.buyOrSell === 'sell'
            ? 'What is your estimated property value?'
            : 'Approximately, how much are you looking to spend?'}
        </h2>
        <p className="text-lg text-gray-600">
          We'll match you with top-rated agents with experience in your price range!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {[
          { value: '150k-less', label: '$150K or less' },
          { value: '150k-350k', label: '$150K to $350K' },
          { value: '350k-500k', label: '$350K to $500K' },
          { value: '500k-750k', label: '$500K to $750K' },
          { value: '750k-1m', label: '$750K to $1M' },
          { value: '1m-more', label: '$1M or more' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => {
              updateData({ priceRange: option.value });
              setTimeout(() => nextStep(), 300);
            }}
            className={`p-8 border-2 rounded-xl hover:shadow-xl transition-all duration-300 text-center ${
              formData.priceRange === option.value
                ? 'bg-primary-50 border-primary-500'
                : 'bg-white border-gray-200 hover:border-primary-500'
            }`}
          >
            <div className="text-xl font-semibold text-gray-900">{option.label}</div>
          </button>
        ))}
      </div>


    </div>,

    // Step 4: Timeline (Auto-advance) - REMOVED "Where are you in search" step
    <div key="timeline" className="animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {formData.buyOrSell === 'sell'
            ? 'Approximately, how quickly do you want to sell?'
            : 'Approximately, how quickly do you want to buy?'}
        </h2>
        <p className="text-lg text-gray-600">
          We'll match you with top-rated agents with experience in your price range!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {[
          { value: 'asap', label: 'ASAP', icon: '🚀' },
          { value: '1-3months', label: '1 to 3 Months', icon: '📅' },
          { value: '3-6months', label: '3 to 6 Months', icon: '🗓️' },
          { value: '6-12months', label: '6 to 12 Months', icon: '⏰' },
          { value: '12+months', label: 'More than 12 Months', icon: '📆' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => {
              updateData({ timeline: option.value });
              setTimeout(() => nextStep(), 300);
            }}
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

    // Step 5: Final - Contact Info (First Name, Last Name separate, No ZIP code)
    <div key="contact" className="animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Perfect! We will find agents in your area. 🎉
        </h2>
        <p className="text-lg text-gray-600">
          Get the best professional matches sent straight to your inbox. Our service is 100% free. With no
          obligation to move forward.
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              First Name *
            </label>
            <input
              type="text"
              value={formData.firstName || ''}
              onChange={(e) => {
                const value = e.target.value.replace(/[^a-zA-Z\s\-']/g, '').slice(0, 25);
                updateData({ firstName: value });
                if (value && value.length < 2) {
                  setErrors({ ...errors, firstName: 'Please enter your first name' });
                } else {
                  const newErrors = { ...errors };
                  delete newErrors.firstName;
                  setErrors(newErrors);
                }
              }}
              placeholder="John"
              maxLength={25}
              className={`w-full px-6 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                errors.firstName ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100'
              }`}
              required
            />
            {errors.firstName && <p className="mt-2 text-sm text-red-600">{errors.firstName}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Last Name *
            </label>
            <input
              type="text"
              value={formData.lastName || ''}
              onChange={(e) => {
                const value = e.target.value.replace(/[^a-zA-Z\s\-']/g, '').slice(0, 25);
                updateData({ lastName: value });
                if (value && value.length < 2) {
                  setErrors({ ...errors, lastName: 'Please enter your last name' });
                } else {
                  const newErrors = { ...errors };
                  delete newErrors.lastName;
                  setErrors(newErrors);
                }
              }}
              placeholder="Doe"
              maxLength={25}
              className={`w-full px-6 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                errors.lastName ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100'
              }`}
              required
            />
            {errors.lastName && <p className="mt-2 text-sm text-red-600">{errors.lastName}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Enter Your Email *
          </label>
          <input
            type="email"
            value={formData.email || ''}
            onChange={(e) => {
              const value = e.target.value.slice(0, 100);
              updateData({ email: value });
              if (value && !validateEmail(value)) {
                setErrors({ ...errors, email: 'Please enter a valid email address' });
              } else {
                const newErrors = { ...errors };
                delete newErrors.email;
                setErrors(newErrors);
              }
            }}
            placeholder="john@example.com"
            maxLength={100}
            className={`w-full px-6 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
              errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100'
            }`}
            required
          />
          {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
          <input
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => {
              const value = e.target.value.replace(/[^\d\s\-\(\)]/g, '').slice(0, 20);
              updateData({ phone: value });
              if (value && !validatePhone(value)) {
                setErrors({ ...errors, phone: 'Please enter a valid phone number (10 digits)' });
              } else {
                const newErrors = { ...errors };
                delete newErrors.phone;
                setErrors(newErrors);
              }
            }}
            placeholder="(555) 123-4567"
            maxLength={20}
            className={`w-full px-6 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
              errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100'
            }`}
            required
          />
          {errors.phone && <p className="mt-2 text-sm text-red-600">{errors.phone}</p>}
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mt-6">
          <div className="flex items-start gap-3">
            <input 
              type="checkbox" 
              checked={formData.agreeToTerms || false}
              onChange={(e) => updateData({ agreeToTerms: e.target.checked })}
              className="mt-1 w-5 h-5 text-primary-600 rounded" 
              required
            />
            <label className="text-sm text-gray-700">
              <strong>I Agree</strong> to receive calls, texts, and emails from HomeMine and partner agents. I
              understand I can opt out anytime.
            </label>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={handleSubmit}
            disabled={
              !formData.firstName ||
              !formData.lastName ||
              !formData.email ||
              !formData.phone ||
              !formData.agreeToTerms ||
              Object.keys(errors).length > 0 ||
              !validateEmail(formData.email || '') ||
              !validatePhone(formData.phone || '') ||
              isSubmitting
            }
            className="flex-1 px-8 py-6 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-xl rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isSubmitting ? 'Submitting...' : 'Get Matched with Agents 🎉'}
          </button>
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="flex flex-col">
        {/* Header with Logo and Back to Home button */}
        <div className="p-6 flex items-center justify-between">
          <Logo size="lg" />
          <Link href="/">
            <button className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-lg border-2 border-gray-200 hover:border-primary-500 transition-all flex items-center gap-2 shadow-sm">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span>Back to Home</span>
            </button>
          </Link>
        </div>

        {/* Form Content - Centered */}
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-4xl">{steps[currentStep]}</div>
        </div>
      </div>
    </div>
  );
};
