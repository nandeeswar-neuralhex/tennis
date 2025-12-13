import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  icon,
  ...props 
}) => {
  const baseClasses = 'rounded-xl font-semibold transition-all duration-200 tap-highlight flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 active:scale-95',
    secondary: 'bg-card-bg text-text-primary border-2 border-primary/30 hover:border-primary active:scale-95',
    outline: 'bg-transparent text-primary border-2 border-primary hover:bg-primary/10 active:scale-95',
    ghost: 'bg-transparent text-text-primary hover:bg-card-bg active:scale-95',
    danger: 'bg-error text-white hover:bg-error/90 active:scale-95',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </motion.button>
  );
};

export default Button;
