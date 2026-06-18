import React from 'react';

interface BadgeProps {
  text: string;
  color?: string;
  variant?: 'solid' | 'outline';
}

export const Badge: React.FC<BadgeProps> = ({ text, color = '#3b82f6', variant = 'solid' }) => {
  const baseClasses = 'px-3 py-1 rounded-full text-xs font-semibold';
  
  if (variant === 'solid') {
    return (
      <span
        className={`${baseClasses} text-white`}
        style={{ backgroundColor: color }}
      >
        {text}
      </span>
    );
  }

  return (
    <span
      className={`${baseClasses} border-2`}
      style={{
        borderColor: color,
        color: color,
      }}
    >
      {text}
    </span>
  );
};

export default Badge;
