import React from 'react';

export const TestingBanner: React.FC = () => {
  return (
    <div className="bg-yellow-50 border-b border-yellow-200 py-2 px-4">
      <p className="text-center text-xs text-yellow-800">
        ⚠️ The website is currently in testing mode and not yet functional. We're awaiting approval from EXP Broker.
      </p>
    </div>
  );
};
