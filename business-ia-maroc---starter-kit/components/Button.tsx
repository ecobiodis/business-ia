import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "font-black tracking-widest uppercase py-6 px-8 text-xl md:text-2xl transition-all duration-150 transform active:scale-95 flex items-center justify-center gap-3 border-2";
  
  const variants = {
    primary: "bg-brand-orange text-black border-brand-orange hover:bg-white hover:border-white shadow-glow",
    secondary: "bg-transparent text-white border-white hover:bg-white hover:text-black"
  };

  const widthStyle = fullWidth ? "w-full" : "w-auto";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
      <ArrowRight className="w-8 h-8 md:w-10 md:h-10 stroke-[3px]" />
    </button>
  );
};