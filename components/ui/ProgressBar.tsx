import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  stepLabels?: string[];
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  totalSteps,
  stepLabels,
}) => {
  const progress = (currentStep / totalSteps) * 100;
  
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-neutral-700">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-sm text-neutral-500">{Math.round(progress)}% Complete</span>
      </div>
      
      <div className="w-full bg-neutral-200 rounded-full h-2.5">
        <div
          className="bg-primary-600 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {stepLabels && (
        <div className="flex justify-between mt-4">
          {stepLabels.map((label, index) => (
            <div
              key={index}
              className={`flex flex-col items-center ${
                index + 1 <= currentStep ? 'text-primary-600' : 'text-neutral-400'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mb-1 ${
                  index + 1 < currentStep
                    ? 'bg-primary-600 text-white'
                    : index + 1 === currentStep
                    ? 'bg-primary-100 text-primary-600 border-2 border-primary-600'
                    : 'bg-neutral-200 text-neutral-500'
                }`}
              >
                {index + 1}
              </div>
              <span className="text-xs hidden sm:block">{label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
