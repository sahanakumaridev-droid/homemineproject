'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/lib/store/authStore';
import { renderGoogleSignInButton } from '@/lib/googleAuth';

export const SignInModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const signIn = useAuthStore((s) => s.signIn);
  const buttonRef = useRef<HTMLDivElement>(null);

  // Close on Escape + lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  // Render Google's own sign-in button once the modal is open.
  useEffect(() => {
    if (!open || !buttonRef.current) return;
    renderGoogleSignInButton(buttonRef.current, (profile) => {
      signIn(profile);
      onClose();
    });
  }, [open, signIn, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto"
      onMouseDown={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 sm:p-8 my-8 animate-fade-in text-center"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Heading */}
        <h2 className="text-2xl font-extrabold text-gray-900">
          Welcome to{' '}
          <span className="font-inter">
            <span className="text-primary-500">Home</span>
            <span className="text-accent-500">Mine</span>
          </span>
        </h2>
        <p className="mt-2 text-sm text-gray-500">Sign in with your Google account to continue.</p>

        <div className="mt-7 flex justify-center" ref={buttonRef} />

        <p className="mt-7 text-center text-xs text-gray-400">
          By continuing you agree to HomeMine&apos;s{' '}
          <Link href="/terms" className="underline hover:text-gray-600">Terms</Link> &amp;{' '}
          <Link href="/privacy" className="underline hover:text-gray-600">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
};

export default SignInModal;
