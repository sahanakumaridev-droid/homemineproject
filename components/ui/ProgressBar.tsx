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
  const progress = ((currentStep + 1) / totalSteps) * 100;
  
  return (
    <div className="w-full mb-8">
      {/* Progress indicator */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="text-sm font-semibold text-neutral-900">
            Step {currentStep + 1} of {totalSteps}
          </span>
          {stepLabels && stepLabels[currentStep] && (
            <span className="text-sm text-neutral-500 ml-2">
              • {stepLabels[currentStep]}
            </span>
          )}
        </div>
        <span className="text-sm font-medium text-primary-600">
          {Math.round(progress)}% Complete
        </span>
      </div>
      
      {/* Horizontal stepper */}
      {stepLabels && (
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-neutral-200">
            <div
              className="h-full bg-primary-600 transition-all duration-500 ease-out"
              style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="relative flex justify-between">
            {stepLabels.map((label, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              const isUpcoming = index > currentStep;

              return (
                <div
                  key={index}
                  className="flex flex-col items-center"
                  style={{ width: `${100 / totalSteps}%` }}
                >
                  {/* Step circle */}
                  <div
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      isCompleted
                        ? 'bg-primary-600 text-white shadow-lg scale-100'
                        : isCurrent
                        ? 'bg-white text-primary-600 border-4 border-primary-600 shadow-lg scale-110'
                        : 'bg-white text-neutral-400 border-2 border-neutral-200'
                    }`}
                  >
                    {isCompleted ? (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>

                  {/* Step label */}
                  <span
                    className={`mt-2 text-xs font-medium text-center transition-colors duration-300 hidden sm:block ${
                      isCurrent
                        ? 'text-primary-600 font-semibold'
                        : isCompleted
                        ? 'text-neutral-700'
                        : 'text-neutral-400'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
