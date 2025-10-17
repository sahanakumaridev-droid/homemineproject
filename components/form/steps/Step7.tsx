'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step7Schema } from '@/lib/validations/formSchemas';
import { Button } from '@/components/ui/Button';
import { z } from 'zod';

type Step7Data = z.infer<typeof step7Schema>;

interface Step7Props {
  data: Partial<Step7Data>;
  onNext: (data: Step7Data) => void;
  onBack: () => void;
}

export const Step7: React.FC<Step7Props> = ({ data, onNext, onBack }) => {
  const [selectedRequirements, setSelectedRequirements] = useState<string[]>(
    data.additionalRequirements || []
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Step7Data>({
    resolver: zodResolver(step7Schema),
    defaultValues: data,
  });

  const requirements = [
    'Pool',
    'Garage',
    'Garden/Yard',
    'Fireplace',
    'Hardwood Floors',
    'Updated Kitchen',
    'Walk-in Closet',
    'Home Office',
  ];

  const toggleRequirement = (req: string) => {
    const updated = selectedRequirements.includes(req)
      ? selectedRequirements.filter((r) => r !== req)
      : [...selectedRequirements, req];
    setSelectedRequirements(updated);
    setValue('additionalRequirements', updated);
  };

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6 animation-fade-in">
      <div>
        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">
          Additional Requirements
        </h2>
        <p className="text-neutral-600">
          Select any features that are important to you.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-3">
          Desired Features (Select all that apply)
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {requirements.map((req) => (
            <button
              key={req}
              type="button"
              onClick={() => toggleRequirement(req)}
              className={`p-3 border-2 rounded-lg text-sm font-medium transition-all ${
                selectedRequirements.includes(req)
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-neutral-300 hover:border-primary-300'
              }`}
            >
              {req}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-1">
          Special Requests (Optional)
        </label>
        <textarea
          {...register('specialRequests')}
          rows={4}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="Any other specific requirements or preferences..."
        />
      </div>

      <div className="flex justify-between">
        <Button type="button" variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" variant="primary" size="lg">
          Next
        </Button>
      </div>
    </form>
  );
};
