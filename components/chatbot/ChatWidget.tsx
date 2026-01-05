'use client';

import React, { useState, useEffect } from 'react';
import { RobotAvatar } from './RobotAvatar';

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
      {/* Chat Button with Avatar */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Open chat"
      >
        {isOpen ? (
          <div className="w-16 h-16 bg-neutral-800 hover:bg-neutral-900 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-105">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        ) : (
          <div className="relative">
            {/* Robot Avatar Circle */}
            <div className="w-16 h-16 rounded-full shadow-2xl transition-all hover:scale-105 border-4 border-white overflow-hidden">
              <RobotAvatar size="lg" />
            </div>
            {/* Online Status Indicator */}
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-3 border-white animate-pulse"></div>
            {/* Notification Badge */}
            {showPrompt && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-bounce">
                1
              </div>
            )}
          </div>
        )}
      </button>

      {/* Prompt Bubble with Avatar */}
      {showPrompt && !isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-2xl shadow-2xl p-4 max-w-sm animate-fade-in border border-neutral-200">
          <button
            onClick={() => setShowPrompt(false)}
            className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-600 w-6 h-6 flex items-center justify-center rounded-full hover:bg-neutral-100"
          >
            ×
          </button>
          <div className="flex gap-3">
            {/* Small Robot Avatar */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <RobotAvatar size="sm" />
              </div>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-neutral-900 text-sm mb-1"><span className="font-inter font-bold">HomeMine</span> Support</p>
              <p className="text-sm text-neutral-700">
                👋 Hi! Need help finding your perfect home? I'm here to assist you!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Chat Window - USA Standard Design */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-2xl shadow-2xl w-80 md:w-96 h-[500px] flex flex-col animate-fade-in border border-neutral-200">
          {/* Header with Professional Info */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 rounded-t-2xl">
            <div className="flex items-center gap-3">
              {/* Robot Avatar */}
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-white/30">
                <RobotAvatar size="md" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg"><span className="font-inter font-bold">HomeMine</span> Support</h3>
                <div className="flex items-center gap-1 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-primary-100">Online • Typically replies instantly</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-neutral-50">
            {/* Professional Message with Robot Avatar */}
            <div className="flex gap-2 mb-4">
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <RobotAvatar size="sm" />
              </div>
              <div className="flex-1">
                <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm">
                  <p className="text-sm text-neutral-800">
                    👋 Hello! Welcome to <span className="font-inter font-semibold">HomeMine</span>. How can I help you find your perfect home today?
                  </p>
                </div>
                <p className="text-xs text-neutral-500 mt-1 ml-2">Just now</p>
              </div>
            </div>
            
            {/* Quick Reply Buttons */}
            <div className="space-y-2 ml-10">
              <button className="w-full text-left px-4 py-3 bg-white hover:bg-primary-50 border border-primary-200 rounded-xl text-sm font-medium text-primary-700 transition-all hover:shadow-md">
                🏠 I want to buy a home
              </button>
              <button className="w-full text-left px-4 py-3 bg-white hover:bg-primary-50 border border-primary-200 rounded-xl text-sm font-medium text-primary-700 transition-all hover:shadow-md">
                💰 I want to sell my property
              </button>
              <button className="w-full text-left px-4 py-3 bg-white hover:bg-primary-50 border border-primary-200 rounded-xl text-sm font-medium text-primary-700 transition-all hover:shadow-md">
                📞 Speak with a professional
              </button>
              <button className="w-full text-left px-4 py-3 bg-white hover:bg-primary-50 border border-primary-200 rounded-xl text-sm font-medium text-primary-700 transition-all hover:shadow-md">
                ❓ I have a question
              </button>
            </div>
          </div>
          
          {/* Input Area */}
          <div className="p-4 border-t bg-white rounded-b-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              />
              <button className="bg-primary-600 text-white p-3 rounded-xl hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-neutral-500 mt-2 text-center">
              Powered by <span className="font-inter font-semibold">HomeMine</span> • We respect your privacy
            </p>
          </div>
        </div>
      )}
    </>
  );
};
