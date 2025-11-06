import React from 'react';

interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  id: string;
  options: SelectOption[];
  error?: string;
}

const Select: React.FC<SelectProps> = ({ label, id, options, error, className, ...props }) => {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-2 transition-colors duration-200">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`block w-full px-4 py-3 border-2 ${error ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'} bg-white rounded-xl shadow-sm focus:outline-none focus:ring-4 focus:ring-emerald-200 focus:border-emerald-500 transition-all duration-300 hover:border-gray-400 text-gray-900 appearance-none ${className}`}
        {...props}
      >
        {options.map(option => (
          <option key={option.value} value={option.value} className="py-2">
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>}
    </div>
  );
};

export default Select;
