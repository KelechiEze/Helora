import React from 'react';

interface HeloraLogoProps {
  className?: string;
  size?: number;
  color?: string;
}

export default function HeloraLogo({ className = '', size = 32, color = 'currentColor' }: HeloraLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Central petal */}
      <path
        d="M50 25 C50 25, 42 45, 50 65 C58 45, 50 25, 50 25 Z"
        fill={color}
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Left upper petal */}
      <path
        d="M48 30 C30 35, 28 58, 46 68 C36 58, 38 42, 48 30 Z"
        fill={color}
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right upper petal */}
      <path
        d="M52 30 C70 35, 72 58, 54 68 C64 58, 62 42, 52 30 Z"
        fill={color}
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Left lower wing */}
      <path
        d="M45 70 C32 65, 24 78, 48 84 C38 80, 36 72, 45 70 Z"
        fill={color}
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right lower wing */}
      <path
        d="M55 70 C68 65, 76 78, 52 84 C62 80, 64 72, 55 70 Z"
        fill={color}
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
