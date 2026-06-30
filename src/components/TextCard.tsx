import React from 'react';

export interface TextCardProps {
  title: string;
  description: string;
  chips: string[];
  activeChipIdx: number;
  key?: React.Key;
}

export function TextCard({ title, description, chips, activeChipIdx }: TextCardProps) {
  return (
    <div className="w-[300px] md:w-[480px] h-[360px] md:h-[420px] bg-white border border-gray-100 rounded-[32px] md:rounded-[40px] p-6 md:p-10 flex flex-col justify-between shrink-0 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] relative group hover:shadow-[0_8px_30px_-6px_rgba(0,0,0,0.04)] transition-all duration-300">
      {/* Top Section */}
      <div className="text-left">
        <h3 className="font-display text-xl md:text-3xl font-semibold tracking-tight text-gray-950 mb-3 md:mb-5 leading-tight group-hover:text-emerald-800 transition-colors duration-300">
          {title}
        </h3>
        <p className="font-sans text-xs md:text-sm text-gray-600 leading-relaxed font-light">
          {description}
        </p>
      </div>

      {/* Bottom Row Chips */}
      <div className="flex flex-wrap gap-2.5 mt-4">
        {chips.map((chip, idx) => {
          const isActive = idx === activeChipIdx;
          return (
            <span
              key={idx}
              className={`font-sans text-[10px] md:text-xs font-medium tracking-wide px-4 md:px-5 py-2 md:py-2.5 rounded-full border transition-all duration-300 ${
                isActive
                  ? 'bg-white text-gray-900 border-gray-950 shadow-[0_2px_8px_rgba(0,0,0,0.05)]'
                  : 'bg-transparent text-gray-400 border-gray-200'
              }`}
            >
              {chip}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default TextCard;
