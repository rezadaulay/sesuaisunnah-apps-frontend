import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'feature' | 'testimonial' | 'stats';
  className?: string;
  onClick?: () => void;
  href?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  onClick,
  href,
}) => {
  const baseClasses = 'bg-white rounded-3xl shadow-soft hover:shadow-medium transition-all duration-300';
  
  const variantClasses = {
    default: 'p-6',
    feature: 'p-6 hover:scale-105',
    testimonial: 'p-6',
    stats: 'p-4 text-center',
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;
  
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  
  if (onClick) {
    return (
      <button onClick={onClick} className={`${classes} w-full text-left`}>
        {children}
      </button>
    );
  }
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export default Card;
