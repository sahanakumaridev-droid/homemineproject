import React from 'react';

interface RobotAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  /** When true, the mouth animates (lip-sync) to match spoken replies. */
  speaking?: boolean;
}

export const RobotAvatar: React.FC<RobotAvatarProps> = ({ size = 'md', className = '', speaking = false }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div
      className={`${sizes[size]} ${className} bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center`}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full p-1.5">
        {/* Face */}
        <circle cx="50" cy="53" r="30" fill="white" />

        {/* Headset band */}
        <path d="M20 52a30 30 0 0 1 60 0" stroke="#f97316" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* Ear pads */}
        <rect x="14" y="47" width="11" height="19" rx="5.5" fill="#f97316" />
        <rect x="75" y="47" width="11" height="19" rx="5.5" fill="#f97316" />
        {/* Mic boom */}
        <path d="M80 58q5 9-9 13" stroke="#f97316" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="60" cy="73" r="3" fill="#f97316" />

        {/* Eyes (with subtle blink) */}
        <ellipse cx="40" cy="50" rx="4" ry="4" fill="#1f2937">
          <animate attributeName="ry" values="4;4;0.6;4;4" keyTimes="0;0.9;0.94;0.98;1" dur="4.5s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="60" cy="50" rx="4" ry="4" fill="#1f2937">
          <animate attributeName="ry" values="4;4;0.6;4;4" keyTimes="0;0.9;0.94;0.98;1" dur="4.5s" repeatCount="indefinite" />
        </ellipse>

        {/* Mouth — talks while speaking, smiles when idle */}
        {speaking ? (
          <ellipse cx="50" cy="64" rx="9" ry="5" fill="#1f2937">
            <animate
              attributeName="ry"
              values="2;7;3;8;2.5;6;2"
              dur="0.6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="rx"
              values="9;7;9;6.5;9"
              dur="0.6s"
              repeatCount="indefinite"
            />
          </ellipse>
        ) : (
          <path d="M41 61q9 7 18 0" stroke="#1f2937" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
};
