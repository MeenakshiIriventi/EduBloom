import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  const baseClasses = "bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-xl hover:shadow-2xl p-8 border border-gray-200/50 backdrop-blur-sm";
  const clickableClasses = onClick ? "cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 hover:border-gray-300/50" : "transition-all duration-300";

  return (
    <div className={`${baseClasses} ${clickableClasses} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
