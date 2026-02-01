import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'text';
  onClick?: () => void;
  className?: string;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  href
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 transition-all duration-300 ease-out font-sans tracking-wide text-sm font-semibold uppercase";
  
  const variants = {
    primary: "bg-charcoal text-white hover:bg-accent hover:text-white shadow-lg hover:shadow-xl",
    outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-white",
    text: "text-charcoal hover:text-accent underline-offset-4 hover:underline padding-0"
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};

export default Button;