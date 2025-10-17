'use client';

import React, { useState, useEffect } from 'react';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Show prompt after 15 seconds
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-primary-600 text-white rounded-full p-4 shadow-lg hover:bg-primary-700 transition-all hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Prompt Bubble */}
      {showPrompt && !isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-lg shadow-xl p-4 max-w-xs animate-fade-in">
          <button
            onClick={() => setShowPrompt(false)}
            className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-600"
          >
            ×
          </button>
          <p className="text-sm text-neutral-700">
            👋 Need help? I'm here to assist you with any questions!
          </p>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-lg shadow-2xl w-80 md:w-96 h-96 flex flex-col animate-fade-in">
          <div className="bg-primary-600 text-white p-4 rounded-t-lg">
            <h3 className="font-semibold">Chat with Us</h3>
            <p className="text-sm text-primary-100">We're here to help!</p>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="bg-neutral-100 rounded-lg p-3 mb-3">
              <p className="text-sm text-neutral-700">
                Hello! How can I help you today?
              </p>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left p-3 bg-primary-50 hover:bg-primary-100 rounded-lg text-sm transition-colors">
                I need help with the form
              </button>
              <button className="w-full text-left p-3 bg-primary-50 hover:bg-primary-100 rounded-lg text-sm transition-colors">
                Tell me about your services
              </button>
              <button className="w-full text-left p-3 bg-primary-50 hover:bg-primary-100 rounded-lg text-sm transition-colors">
                I want to speak with an agent
              </button>
            </div>
          </div>
          
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
              <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
