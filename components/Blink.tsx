import React, { ReactNode } from 'react';

interface BlinkProps {
  children: ReactNode;
}

export const Blink: React.FC<BlinkProps> = ({ children }) => {
  return <span className="blink">{children}</span>;
};