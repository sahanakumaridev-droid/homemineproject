'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';

type FormData = {
  buyOrSell?: string;
  propertyType?: string;
  priceRange?: string;
  timeline?: string;
  searchStage?: string;
  preapproved?: string;
  mortgageProfessional?: string;
  zipCode?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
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
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    const digitsOnly = phone.replace(/\D/g, '');
    return digitsOnly.length >= 10;
  };

  const validateZipCode = (zip: string): boolean => {
    const zipRegex = /^\d{5}(-\d{4})?$/;
    return zipRegex.test(zip);
  };

  const validateFullName = (name: string): boolean => {
    return name.trim().split(' ').length >= 2 && name.trim().length >= 3;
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
      
      // Use PHP endpoint in production, Node.js API in development
      const isProduction = typeof window !== 'undefined' && !window.location.hostname.includes('localhost');
      const endpoint = isProduction ? '/sendmail.php' : '/api/submit-buyer-lead';
      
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
            onClick={() => updateData({ propertyType: option.value })}
            className={`group p-8 border-2 rounded-xl hover:shadow-xl transition-all duration-300 ${
              formData.propertyType === option.value
                ? 'bg-primary-50 border-primary-500'
                : 'bg-white border-gray-200 hover:border-primary-500'
            }`}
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

      <div className="flex justify-between gap-4 mt-16">
        <button
          onClick={prevStep}
          className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold text-lg rounded-xl transition-all shadow-lg"
        >
          ← Back
        </button>
        <button
          onClick={nextStep}
          disabled={!formData.propertyType}
          className="px-12 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-lg rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          Next →
        </button>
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
            onClick={() => updateData({ priceRange: option.value })}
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

      <div className="flex justify-between gap-4 mt-16">
        <button
          onClick={prevStep}
          className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white shadow-lg font-bold text-lg rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={nextStep}
          disabled={!formData.priceRange}
          className="px-12 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-lg rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          Next →
        </button>
      </div>
    </div>,

    // Step 4: Timeline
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
          { value: 'asap', label: 'ASAP' },
          { value: '1-3months', label: '1 to 3 Months' },
          { value: '3-6months', label: '3 to 6 Months' },
          { value: '6-12months', label: '6 to 12 Months' },
          { value: '12+months', label: 'More than 12 Months' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => updateData({ timeline: option.value })}
            className={`p-8 border-2 rounded-xl hover:shadow-xl transition-all duration-300 text-center ${
              formData.timeline === option.value
                ? 'bg-primary-50 border-primary-500'
                : 'bg-white border-gray-200 hover:border-primary-500'
            }`}
          >
            <div className="text-xl font-semibold text-gray-900">{option.label}</div>
          </button>
        ))}
      </div>

      <div className="flex justify-between gap-4 mt-16">
        <button
          onClick={prevStep}
          className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white shadow-lg font-bold text-lg rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={nextStep}
          disabled={!formData.timeline}
          className="px-12 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-lg rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          Next →
        </button>
      </div>
    </div>,

    // Step 5: Search Stage
    <div key="searchStage" className="animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {formData.buyOrSell === 'sell'
            ? 'Where are you in your selling process?'
            : 'Where are you in your home search?'}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {[
          { value: 'researching', label: 'Just researching options' },
          { value: 'looking', label: 'Looking at homes' },
          { value: 'making-offers', label: 'Making offers' },
          { value: 'under-contract', label: 'Under contract' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => updateData({ searchStage: option.value })}
            className={`p-8 border-2 rounded-xl hover:shadow-xl transition-all duration-300 text-center ${
              formData.searchStage === option.value
                ? 'bg-primary-50 border-primary-500'
                : 'bg-white border-gray-200 hover:border-primary-500'
            }`}
          >
            <div className="text-xl font-semibold text-gray-900">{option.label}</div>
          </button>
        ))}
      </div>

      <div className="flex justify-between gap-4 mt-16">
        <button
          onClick={prevStep}
          className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white shadow-lg font-bold text-lg rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={nextStep}
          disabled={!formData.searchStage}
          className="px-12 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-lg rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          Next →
        </button>
      </div>
    </div>,

    // Step 6: Preapproved
    <div key="preapproved" className="animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Are you already preapproved or prequalified for a mortgage?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {[
          { value: 'yes', label: 'Yes' },
          { value: 'not-yet', label: 'Not yet' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => updateData({ preapproved: option.value })}
            className={`p-12 border-2 rounded-xl hover:shadow-xl transition-all duration-300 text-center ${
              formData.preapproved === option.value
                ? 'bg-primary-50 border-primary-500'
                : 'bg-white border-gray-200 hover:border-primary-500'
            }`}
          >
            <div className="text-3xl font-bold text-gray-900">{option.label}</div>
          </button>
        ))}
      </div>

      <div className="flex justify-between gap-4 mt-16">
        <button
          onClick={prevStep}
          className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white shadow-lg font-bold text-lg rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={nextStep}
          disabled={!formData.preapproved}
          className="px-12 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-lg rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          Next →
        </button>
      </div>
    </div>,

    // Step 7: Mortgage Professional
    <div key="mortgageProfessional" className="animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Would you like to speak with a mortgage professional to discuss your options?
        </h2>
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 max-w-3xl mx-auto mt-8">
          <p className="text-lg text-gray-700">
            <strong>💡 Pro Tip:</strong> Different lenders offer different programs and solutions.
            Taking a couple calls to learn what's out there could save you tens of thousands over
            the life of your loan.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {[
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => updateData({ mortgageProfessional: option.value })}
            className={`p-12 border-2 rounded-xl hover:shadow-xl transition-all duration-300 text-center ${
              formData.mortgageProfessional === option.value
                ? 'bg-primary-50 border-primary-500'
                : 'bg-white border-gray-200 hover:border-primary-500'
            }`}
          >
            <div className="text-3xl font-bold text-gray-900">{option.label}</div>
          </button>
        ))}
      </div>

      <div className="flex justify-between gap-4 mt-16">
        <button
          onClick={prevStep}
          className="px-12 py-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white shadow-lg font-bold text-lg rounded-xl transition-all"
        >
          ← Back
        </button>
        <button
          onClick={nextStep}
          disabled={!formData.mortgageProfessional}
          className="px-12 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold text-lg rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          Next →
        </button>
      </div>
    </div>,

    // Step 8: Final - Contact Info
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
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Enter Your Zip Code *
          </label>
          <input
            type="text"
            value={formData.zipCode || ''}
            onChange={(e) => {
              const value = e.target.value;
              updateData({ zipCode: value });
              if (value && !validateZipCode(value)) {
                setErrors({ ...errors, zipCode: 'Please enter a valid 5-digit ZIP code' });
              } else {
                const newErrors = { ...errors };
                delete newErrors.zipCode;
                setErrors(newErrors);
              }
            }}
            placeholder="12345"
            className={`w-full px-6 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
              errors.zipCode ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100'
            }`}
            maxLength={5}
            required
          />
          {errors.zipCode && <p className="mt-2 text-sm text-red-600">{errors.zipCode}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            value={formData.fullName || ''}
            onChange={(e) => {
              // Only allow letters, spaces, hyphens, and apostrophes
              const value = e.target.value.replace(/[^a-zA-Z\s\-']/g, '').slice(0, 50);
              updateData({ fullName: value });
              if (value && !validateFullName(value)) {
                setErrors({ ...errors, fullName: 'Please enter your first and last name' });
              } else {
                const newErrors = { ...errors };
                delete newErrors.fullName;
                setErrors(newErrors);
              }
            }}
            placeholder="John Doe"
            maxLength={50}
            className={`w-full px-6 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
              errors.fullName ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : 'border-gray-300 focus:border-primary-500 focus:ring-primary-100'
            }`}
            required
          />
          {errors.fullName && <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Enter Your Email *
          </label>
          <input
            type="email"
            value={formData.email || ''}
            onChange={(e) => {
              const value = e.target.value.slice(0, 100); // Limit to 100 characters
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
              // Only allow numbers, spaces, dashes, and parentheses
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
            <input type="checkbox" className="mt-1 w-5 h-5 text-primary-600 rounded" />
            <label className="text-sm text-gray-700">
              I agree to receive calls, texts, and emails from HomeMine and partner agents. I
              understand I can opt out anytime.
            </label>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={prevStep}
            className="flex-1 px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all text-lg"
          >
            ← Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={
              !formData.zipCode ||
              !formData.fullName ||
              !formData.email ||
              !formData.phone ||
              Object.keys(errors).length > 0 ||
              !validateZipCode(formData.zipCode || '') ||
              !validateFullName(formData.fullName || '') ||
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
