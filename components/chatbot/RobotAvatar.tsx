import React from 'react';

interface RobotAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RobotAvatar: React.FC<RobotAvatarProps> = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className={`${sizes[size]} ${className} bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full p-2">
        {/* Modern Chat Icon */}
        <circle cx="50" cy="50" r="35" fill="white" opacity="0.95" />
        
        {/* Chat Bubble Shape */}
        <path d="M 30 35 Q 30 25 40 25 L 60 25 Q 70 25 70 35 L 70 55 Q 70 65 60 65 L 45 65 L 35 75 L 35 65 Q 30 65 30 55 Z" 
              fill="white" stroke="none" />
        
        {/* Friendly Dots (typing indicator style) */}
        <circle cx="42" cy="45" r="3" fill="#3b82f6">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="50" cy="45" r="3" fill="#3b82f6">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" begin="0.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="58" cy="45" r="3" fill="#3b82f6">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" begin="0.4s" repeatCount="indefinite" />
        </circle>
        
        {/* Smile accent */}
        <path d="M 40 52 Q 50 58 60 52" stroke="#f97316" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
      </svg>
    </div>
  );
};
