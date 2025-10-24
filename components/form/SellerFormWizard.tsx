'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

type FormData = {
  timeline?: string;
  address?: string;
  propertyType?: string;
  bedrooms?: string;
  bathrooms?: string;
  condition?: string;
  estimatedValue?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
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

  const nextStep = () => {
    setCurrentStep((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    // Prevent duplicate submissions
    if (isSubmitting) {
      console.log('Submission already in progress, ignoring duplicate');
      return;
    }
    
    setIsSubmitting(true);
    try {
      // Use Next.js API for local testing, PHP for production (GoDaddy)
      const isLocalhost = typeof window !== 'undefined' && 
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const endpoint = isLocalhost ? '/api/submit-lead' : '/sendmail.php';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, propertyType: 'sell', submittedAt: new Date() }),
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
    // Step 1: Timeline
    <div key="timeline" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          When are you planning to sell?
        </h1>
        <p className="text-xl text-gray-600">This helps us match you with the right professional</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mt-12">
        {[
          { value: 'asap', label: 'ASAP', icon: '🚀' },
          { value: '1-3months', label: '1-3 Months', icon: '📅' },
          { value: '3-6months', label: '3-6 Months', icon: '🗓️' },
          { value: '6+months', label: '6+ Months', icon: '⏰' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => {
              updateData({ timeline: option.value });
              nextStep();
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

    // Step 2: Property Type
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
            onClick={() => {
              updateData({ propertyType: option.value });
              nextStep();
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

      <div className="text-center mt-8">
        <button
          onClick={prevStep}
          className="text-primary-600 hover:text-primary-700 font-semibold text-lg"
        >
          ← Back
        </button>
      </div>
    </div>,

    // Step 3: Bedrooms
    <div key="bedrooms" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          How many bedrooms?
        </h1>
        <p className="text-xl text-gray-600">Select the number of bedrooms in your home</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12">
        {['1', '2', '3', '4', '5+'].map((num) => (
          <button
            key={num}
            onClick={() => {
              updateData({ bedrooms: num });
              nextStep();
            }}
            className="group p-8 bg-white border-3 border-gray-200 rounded-2xl hover:border-primary-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2 group-hover:scale-110 transition-transform">
                {num}
              </div>
              <div className="text-lg text-gray-600">Bed{num !== '1' ? 's' : ''}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={prevStep}
          className="text-primary-600 hover:text-primary-700 font-semibold text-lg"
        >
          ← Back
        </button>
      </div>
    </div>,

    // Step 4: Bathrooms
    <div key="bathrooms" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          How many bathrooms?
        </h1>
        <p className="text-xl text-gray-600">Select the number of bathrooms in your home</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12">
        {['1', '1.5', '2', '2.5', '3', '3.5', '4+'].map((num) => (
          <button
            key={num}
            onClick={() => {
              updateData({ bathrooms: num });
              nextStep();
            }}
            className="group p-8 bg-white border-3 border-gray-200 rounded-2xl hover:border-primary-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2 group-hover:scale-110 transition-transform">
                {num}
              </div>
              <div className="text-lg text-gray-600">Bath{num !== '1' ? 's' : ''}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={prevStep}
          className="text-primary-600 hover:text-primary-700 font-semibold text-lg"
        >
          ← Back
        </button>
      </div>
    </div>,

    // Step 5: Condition
    <div key="condition" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          What's the condition of your home?
        </h1>
        <p className="text-xl text-gray-600">Be honest - this helps us provide accurate estimates</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-12">
        {[
          { value: 'excellent', label: 'Excellent', desc: 'Move-in ready', icon: '⭐' },
          { value: 'good', label: 'Good', desc: 'Minor updates needed', icon: '👍' },
          { value: 'fair', label: 'Fair', desc: 'Some repairs needed', icon: '🔧' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => {
              updateData({ condition: option.value });
              nextStep();
            }}
            className="group p-8 bg-white border-3 border-gray-200 rounded-2xl hover:border-primary-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="text-center">
              <span className="text-6xl mb-4 block group-hover:scale-110 transition-transform">
                {option.icon}
              </span>
              <div className="text-2xl font-bold text-gray-900 mb-2">{option.label}</div>
              <div className="text-lg text-gray-600">{option.desc}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={prevStep}
          className="text-primary-600 hover:text-primary-700 font-semibold text-lg"
        >
          ← Back
        </button>
      </div>
    </div>,

    // Step 6: Estimated Value
    <div key="value" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          What's your estimated home value?
        </h1>
        <p className="text-xl text-gray-600">
          Don't worry, our agents will provide a professional valuation
        </p>
      </div>

      <div className="max-w-xl mx-auto mt-12">
        <div className="relative">
          <span className="absolute left-6 top-1/2 -translate-y-1/2 text-4xl text-gray-400 font-bold">
            $
          </span>
          <input
            type="text"
            value={formData.estimatedValue || ''}
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, '');
              updateData({ estimatedValue: value });
            }}
            placeholder="350,000"
            className="w-full pl-16 pr-6 py-8 text-3xl font-bold border-3 border-gray-200 rounded-2xl focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all"
          />
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={prevStep}
            className="flex-1 px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
          >
            ← Back
          </button>
          <button
            onClick={nextStep}
            disabled={!formData.estimatedValue}
            className="flex-1 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>,

    // Step 7: Contact Info
    <div key="contact" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Almost done! How can we reach you?
        </h1>
        <p className="text-xl text-gray-600">We'll connect you with top local agents</p>
      </div>

      <div className="max-w-xl mx-auto mt-12 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            value={formData.firstName || ''}
            onChange={(e) => updateData({ firstName: e.target.value })}
            placeholder="First Name"
            className="px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
          />
          <input
            type="text"
            value={formData.lastName || ''}
            onChange={(e) => updateData({ lastName: e.target.value })}
            placeholder="Last Name"
            className="px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
          />
        </div>

        <input
          type="email"
          value={formData.email || ''}
          onChange={(e) => updateData({ email: e.target.value })}
          placeholder="Email Address"
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
        />

        <input
          type="tel"
          value={formData.phone || ''}
          onChange={(e) => updateData({ phone: e.target.value })}
          placeholder="Phone Number"
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
        />

        <div className="flex gap-4 mt-8">
          <button
            onClick={prevStep}
            className="flex-1 px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
          >
            ← Back
          </button>
          <button
            onClick={nextStep}
            disabled={!formData.firstName || !formData.email || !formData.phone}
            className="flex-1 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>,

    // Step 8: Address
    <div key="address" className="space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          What's your property address?
        </h1>
        <p className="text-xl text-gray-600">This helps us find the best agents in your area</p>
      </div>

      <div className="max-w-xl mx-auto mt-12">
        <textarea
          value={formData.address || ''}
          onChange={(e) => updateData({ address: e.target.value })}
          placeholder="Enter your full address"
          rows={4}
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
        />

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
            className="flex-1 px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
          >
            ← Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={!formData.address || isSubmitting}
            className="flex-1 px-8 py-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xl rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {isSubmitting ? 'Submitting...' : 'Get Matched with Agents 🎉'}
          </button>
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">{steps[currentStep]}</div>
    </div>
  );
};
