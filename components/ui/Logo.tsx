import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const heights = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  };

  return (
    <Link href="/" className={`flex items-center ${className}`}>
      <Image
        src="http://cjrealestae.zedev.website/wp-content/uploads/2023/09/Homeminelogo.png"
        alt="HomeMine Real Estate"
        width={200}
        height={40}
        className={`${heights[size]} w-auto`}
        priority
      />
    </Link>
  );
};
