import React from 'react';

export interface ImageCardProps {
  image: string;
  alt: string;
  key?: React.Key;
}

export function ImageCard({ image, alt }: ImageCardProps) {
  return (
    <div className="w-[300px] md:w-[480px] h-[360px] md:h-[420px] rounded-[32px] md:rounded-[40px] overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] shrink-0 relative group">
      <img
        referrerPolicy="no-referrer"
        src={image}
        alt={alt}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-emerald-950/5 pointer-events-none group-hover:bg-transparent transition-colors duration-500" />
    </div>
  );
}

export default ImageCard;
