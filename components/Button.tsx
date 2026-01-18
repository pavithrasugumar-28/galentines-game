import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-6 py-3 rounded-xl font-bold border-2 border-black sticker-shadow transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none text-lg md:text-xl uppercase tracking-wider";
  
  const variants = {
    primary: "bg-candy-pink text-white",
    secondary: "bg-candy-mint text-black",
    danger: "bg-white text-black",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, rotate: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};