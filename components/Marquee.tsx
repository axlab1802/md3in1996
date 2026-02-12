import React from 'react';

interface MarqueeProps {
  text: string;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ text, className = "" }) => {
  return (
    <div className={`marquee-container bg-black border-y-2 border-gray-600 ${className}`}>
      <div className="marquee-content py-1 font-mono text-yellow-300 font-bold">
        {text} &nbsp; +++ &nbsp; {text} &nbsp; +++ &nbsp; {text}
      </div>
    </div>
  );
};