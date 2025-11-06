import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  color?: 'primary' | 'secondary' | 'danger' | 'warning' | 'default';
  variant?: 'solid' | 'outline' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  color = 'primary',
  variant = 'solid',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyle = 'font-bold rounded-xl focus:outline-none focus:ring-4 focus:ring-opacity-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl';

  let colorStyle = '';
  switch (variant) {
    case 'solid':
      if (color === 'primary') colorStyle = 'bg-gradient-to-r from-emerald-400 to-emerald-600 text-white hover:from-emerald-500 hover:to-emerald-700 focus:ring-emerald-300 border-2 border-emerald-300';
      else if (color === 'secondary') colorStyle = 'bg-gradient-to-r from-sky-400 to-sky-600 text-white hover:from-sky-500 hover:to-sky-700 focus:ring-sky-300 border-2 border-sky-300';
      else if (color === 'danger') colorStyle = 'bg-gradient-to-r from-red-400 to-red-600 text-white hover:from-red-500 hover:to-red-700 focus:ring-red-300 border-2 border-red-300';
      else if (color === 'warning') colorStyle = 'bg-gradient-to-r from-amber-400 to-amber-600 text-white hover:from-amber-500 hover:to-amber-700 focus:ring-amber-300 border-2 border-amber-300';
      else colorStyle = 'bg-gradient-to-r from-gray-300 to-gray-500 text-gray-800 hover:from-gray-400 hover:to-gray-600 focus:ring-gray-300 border-2 border-gray-300';
      break;
    case 'outline':
      if (color === 'primary') colorStyle = 'border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white focus:ring-emerald-300 bg-transparent';
      else if (color === 'secondary') colorStyle = 'border-2 border-sky-500 text-sky-600 hover:bg-sky-500 hover:text-white focus:ring-sky-300 bg-transparent';
      else if (color === 'danger') colorStyle = 'border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white focus:ring-red-300 bg-transparent';
      else if (color === 'warning') colorStyle = 'border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white focus:ring-amber-300 bg-transparent';
      else colorStyle = 'border-2 border-gray-400 text-gray-700 hover:bg-gray-400 hover:text-white focus:ring-gray-300 bg-transparent';
      break;
    case 'ghost':
      if (color === 'primary') colorStyle = 'text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 focus:ring-emerald-300 bg-transparent';
      else if (color === 'secondary') colorStyle = 'text-sky-600 hover:bg-sky-100 hover:text-sky-700 focus:ring-sky-300 bg-transparent';
      else if (color === 'danger') colorStyle = 'text-red-600 hover:bg-red-100 hover:text-red-700 focus:ring-red-300 bg-transparent';
      else if (color === 'warning') colorStyle = 'text-amber-600 hover:bg-amber-100 hover:text-amber-700 focus:ring-amber-300 bg-transparent';
      else colorStyle = 'text-gray-700 hover:bg-gray-100 hover:text-gray-800 focus:ring-gray-300 bg-transparent';
      break;
    case 'icon':
      colorStyle = 'p-3 rounded-full ' + (color === 'primary' ? 'text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 focus:ring-emerald-300 bg-transparent' : color === 'secondary' ? 'text-sky-600 hover:bg-sky-100 hover:text-sky-700 focus:ring-sky-300 bg-transparent' : color === 'danger' ? 'text-red-600 hover:bg-red-100 hover:text-red-700 focus:ring-red-300 bg-transparent' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-700 focus:ring-gray-300 bg-transparent');
      break;
  }

  let sizeStyle = '';
  if (variant !== 'icon') {
    if (size === 'sm') sizeStyle = 'px-4 py-2 text-sm';
    else if (size === 'lg') sizeStyle = 'px-8 py-4 text-lg';
    else sizeStyle = 'px-6 py-3 text-base'; // md
  } else {
     if (size === 'sm') sizeStyle = 'p-2';
     else if (size === 'lg') sizeStyle = 'p-4';
     else sizeStyle = 'p-3'; // md
  }

  const fullWidthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyle} ${colorStyle} ${sizeStyle} ${fullWidthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
