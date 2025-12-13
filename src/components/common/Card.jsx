import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '',
  onClick,
  hover = false,
  ...props 
}) => {
  const baseClasses = 'bg-card-bg rounded-2xl p-4 shadow-lg';
  
  const Component = onClick || hover ? motion.div : 'div';
  const motionProps = onClick || hover ? {
    whileHover: { scale: 1.02 },
    whileTap: onClick ? { scale: 0.98 } : {},
  } : {};

  return (
    <Component
      className={`${baseClasses} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Card;
