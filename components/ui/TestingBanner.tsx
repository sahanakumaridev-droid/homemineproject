import React from 'react';

export const TestingBanner: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 right-0 bg-yellow-50 border-b border-yellow-200 py-2 px-4 z-50 shadow-sm">
      <p className="text-center text-xs md:text-sm text-yellow-800 font-medium">
        ⚠️ The website is currently in testing mode and not yet functional. We're awaiting approval from EXP Broker.
      </p>
    </div>
  );
};
