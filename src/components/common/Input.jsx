import { useState } from 'react';
import { motion } from 'framer-motion';

const Input = ({ 
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  error,
  icon,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value.length > 0;

  return (
    <div className={`relative ${className}`}>
      {/* Floating Label */}
      {label && (
        <motion.label
          animate={{
            top: isFocused || hasValue ? '0.5rem' : '1rem',
            fontSize: isFocused || hasValue ? '0.75rem' : '1rem',
            color: isFocused ? '#10B981' : '#94A3B8',
          }}
          className="absolute left-4 pointer-events-none transition-all duration-200 z-10"
        >
          {label}
        </motion.label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
            {icon}
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={!label ? placeholder : ''}
          className={`
            w-full px-4 py-4 bg-card-bg text-text-primary rounded-xl
            border-2 transition-all duration-200
            ${isFocused ? 'border-primary' : 'border-transparent'}
            ${error ? 'border-error' : ''}
            ${icon ? 'pl-12' : ''}
            ${label ? 'pt-6' : ''}
            focus:outline-none
          `}
          {...props}
        />
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-error text-sm mt-1 ml-4"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};

export default Input;
